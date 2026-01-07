import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { PanelLeft, ChevronDown, Sparkles, Send, Bot, User, ArrowLeft, Volume2, Zap, Shield, Cpu, Brain, Star, Rocket, MessageSquare, Code, Wand2, ChevronRight, Download, Trash2, FileText, Copy, Check } from 'lucide-react';
import ChatInput from './ChatInput';
import ChatSidebar from './ChatSidebar';
import LoadingRing from '@/shared/components/LoadingRing';
import ParticleBackground from '@/shared/components/ParticleBackground';
import { LLMModel, llmModels } from '@/shared/lib/models';
import { sendChatMessage, saveChatMessage, getChatHistory, deleteChat, updateChatTitle, ChatHistory } from '@/shared/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import { getThemeForProvider, Theme } from '@/shared/lib/themes';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import VoiceControls, { useSpeech } from '@/features/chat/VoiceControls';
import UserProfile from '@/features/auth/UserProfile';
import '@/styles/premium-chat.css';
import '@/styles/model-themes.css';

interface Message {
    role: 'user' | 'assistant';
    content: string;
    timestamp: Date;
}

interface ChatPageProps {
    model: LLMModel;
}

// Model Logo Component with fallback
const ModelLogo = ({ model, size = 'md', colors }: { model: LLMModel; size?: 'sm' | 'md' | 'lg'; colors: { primary: string; secondary: string } }) => {
    const [hasError, setHasError] = useState(false);
    const sizeClasses = { sm: 'w-6 h-6', md: 'w-full h-full', lg: 'w-full h-full' };

    if (hasError) {
        // Elegant fallback: First letter of model name in a styled circle
        return (
            <div
                className={`${sizeClasses[size]} flex items-center justify-center rounded-lg font-black text-white`}
                style={{ background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})` }}
            >
                {model.name.charAt(0).toUpperCase()}
            </div>
        );
    }

    return (
        <img
            src={model.image}
            alt={model.name}
            className={`${sizeClasses[size]} object-contain`}
            onError={() => setHasError(true)}
        />
    );
};

// Model-specific color schemes
const modelColors: Record<string, { primary: string; secondary: string; glow: string; gradient: string }> = {
    'gpt': { primary: '#10a37f', secondary: '#1a7f5a', glow: 'rgba(16, 163, 127, 0.4)', gradient: 'from-emerald-500 to-green-600' },
    'claude': { primary: '#d97757', secondary: '#c4623f', glow: 'rgba(217, 119, 87, 0.4)', gradient: 'from-orange-500 to-amber-600' },
    'gemini': { primary: '#4285f4', secondary: '#2a6dd9', glow: 'rgba(66, 133, 244, 0.4)', gradient: 'from-blue-500 to-cyan-600' },
    'llama': { primary: '#a855f7', secondary: '#8b3fd6', glow: 'rgba(168, 85, 247, 0.4)', gradient: 'from-purple-500 to-violet-600' },
    'deepseek': { primary: '#06b6d4', secondary: '#0891b2', glow: 'rgba(6, 182, 212, 0.4)', gradient: 'from-cyan-500 to-teal-600' },
    'grok': { primary: '#6b7280', secondary: '#4b5563', glow: 'rgba(107, 114, 128, 0.4)', gradient: 'from-gray-500 to-slate-600' },
    'mistral': { primary: '#f59e0b', secondary: '#d97706', glow: 'rgba(245, 158, 11, 0.4)', gradient: 'from-amber-500 to-orange-600' },
    'qwen': { primary: '#ec4899', secondary: '#db2777', glow: 'rgba(236, 72, 153, 0.4)', gradient: 'from-pink-500 to-rose-600' },
    'yi': { primary: '#6366f1', secondary: '#4f46e5', glow: 'rgba(99, 102, 241, 0.4)', gradient: 'from-indigo-500 to-purple-600' },
    'minimax': { primary: '#14b8a6', secondary: '#0d9488', glow: 'rgba(20, 184, 166, 0.4)', gradient: 'from-teal-500 to-emerald-600' },
};

// Typing indicator component
const TypingIndicator = ({ modelColor }: { modelColor: string }) => (
    <div className="flex items-center gap-3 p-4">
        <div className="flex gap-1.5">
            {[0, 1, 2].map((i) => (
                <div
                    key={i}
                    className="w-2.5 h-2.5 rounded-full animate-bounce"
                    style={{
                        backgroundColor: modelColor,
                        animationDelay: `${i * 0.15}s`,
                        boxShadow: `0 0 10px ${modelColor}`,
                    }}
                />
            ))}
        </div>
        <span className="text-xs font-mono text-gray-500 uppercase tracking-wider animate-pulse">
            Neural processing...
        </span>
    </div>
);

export default function ChatPage({ model: initialModel }: ChatPageProps) {
    const navigate = useNavigate();
    const { user, updateProfile } = useAuth();
    const { speak } = useSpeech();

    const [model, setModel] = useState(initialModel);
    const [messages, setMessages] = useState<Message[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [currentChatId, setCurrentChatId] = useState<string | null>(null);
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [selectedVariant, setSelectedVariant] = useState(initialModel.apiModel);
    const [history, setHistory] = useState<ChatHistory[]>([]);

    // Theme (Derived from current model)
    const [theme, setTheme] = useState<Theme>(getThemeForProvider(initialModel.provider));
    const colors = modelColors[model.id.toLowerCase()] || modelColors['gpt'];

    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        setModel(initialModel);
        setSelectedVariant(initialModel.apiModel);
        setTheme(getThemeForProvider(initialModel.provider));
    }, [initialModel]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    useEffect(() => {
        if (user) loadHistory();
    }, [user, model.id]);

    const loadHistory = async () => {
        try {
            const chats = await getChatHistory(model.id);
            const savedCommon = localStorage.getItem('hiddenChatIds');
            const hiddenCommon = savedCommon ? JSON.parse(savedCommon) : [];
            setHistory(chats.filter(c => !hiddenCommon.includes(c.id)));
        } catch (error) {
            console.error('Error loading history:', error);
        }
    };

    const loadChat = (chat: ChatHistory) => {
        setCurrentChatId(chat.id);
        setMessages(chat.app_845ce27aff_messages.map(msg => ({
            role: msg.role as 'user' | 'assistant',
            content: msg.content,
            timestamp: new Date(msg.created_at),
        })));
    };

    const handleSelectChat = (chatId: string) => {
        const chat = history.find(c => c.id === chatId);
        if (chat) loadChat(chat);
    };

    const handleDeleteChat = async (chatId: string) => {
        if (!confirm('Are you sure you want to delete this chat trace?')) return;
        try {
            await deleteChat(chatId);
            toast.success('Chat deleted');
            setHistory(prev => prev.filter(c => c.id !== chatId));
            if (currentChatId === chatId) handleNewChat();
        } catch (error: any) {
            if (error.message.includes('Database refused') || error.message.includes('0 rows')) {
                const saved = localStorage.getItem('hiddenChatIds');
                const hiddenChatIds = saved ? JSON.parse(saved) : [];
                localStorage.setItem('hiddenChatIds', JSON.stringify([...hiddenChatIds, chatId]));
                setHistory(prev => prev.filter(c => c.id !== chatId));
                toast.success('Chat removed (Local force-hide)'); // Changed from warning to success for better UX
                if (currentChatId === chatId) handleNewChat();
            } else {
                toast.error(`Delete failed: ${error.message}`);
            }
        }
    };

    const handleRenameChat = async (chatId: string, newTitle: string) => {
        try {
            await updateChatTitle(chatId, newTitle);
            setHistory(prev => prev.map(c => c.id === chatId ? { ...c, title: newTitle } : c));
            toast.success('Chat updated');
        } catch (error) {
            toast.error('Failed to rename chat');
        }
    };

    const handleNewChat = () => {
        setCurrentChatId(null);
        setMessages([]);
    };

    // Export chat as Markdown file
    const handleExportChat = () => {
        if (messages.length === 0) {
            toast.error('No messages to export');
            return;
        }

        const markdown = messages.map(msg => {
            const role = msg.role === 'user' ? '**You**' : `**${model.name}**`;
            const time = new Date(msg.timestamp).toLocaleString();
            return `### ${role} (${time})\n\n${msg.content}\n\n---`;
        }).join('\n\n');

        const header = `# Chat with ${model.name}\nExported: ${new Date().toLocaleString()}\nModel: ${model.provider} - ${selectedVariant}\n\n---\n\n`;
        const blob = new Blob([header + markdown], { type: 'text/markdown' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `chat-${model.id}-${Date.now()}.md`;
        a.click();
        URL.revokeObjectURL(url);
        toast.success('Chat exported!');
    };

    // Clear current conversation
    const handleClearConversation = () => {
        if (messages.length === 0) return;
        setMessages([]);
        toast.success('Conversation cleared');
    };

    // Copy all messages to clipboard
    const handleCopyAll = async () => {
        if (messages.length === 0) {
            toast.error('No messages to copy');
            return;
        }

        const text = messages.map(msg => {
            const role = msg.role === 'user' ? 'You' : model.name;
            return `${role}: ${msg.content}`;
        }).join('\n\n');

        await navigator.clipboard.writeText(text);
        toast.success('All messages copied!');
    };

    const handleSendMessage = async (inputContent: string) => {
        if (!inputContent.trim() || isLoading) return;
        if (!user) {
            toast.error('Please sign in to use chat');
            navigate('/login');
            return;
        }

        const userMessage: Message = { role: 'user', content: inputContent.trim(), timestamp: new Date() };
        setMessages(prev => [...prev, userMessage]);
        setIsLoading(true);

        try {
            const response = await sendChatMessage(selectedVariant, [{ role: 'user', content: userMessage.content }]);
            const assistantMessage: Message = { role: 'assistant', content: response, timestamp: new Date() };
            setMessages(prev => [...prev, assistantMessage]);
            const chatId = await saveChatMessage(currentChatId, model.id, userMessage.content, assistantMessage.content);
            if (!currentChatId) setCurrentChatId(chatId);
        } catch (error: any) {
            console.error('Error sending message:', error);
            if (error.message?.includes('API key') || error.message?.includes('Unauthorized')) {
                toast.error('Connection Failed: Invalid or missing API Key.');
                setMessages(prev => [...prev, {
                    role: 'assistant',
                    content: '⚠️ **NEURAL BRIDGE ERROR**\n\nThe AI connection was rejected. This usually indicates a server-side API key issue. Please contact the administrator.',
                    timestamp: new Date()
                }]);
            } else {
                toast.error(error.message || 'Failed to get response.');
                setMessages(prev => prev.slice(0, -1));
            }
        } finally {
            setIsLoading(false);
        }
    };

    // Quick actions for empty state
    const quickActions = [
        { icon: Code, label: 'Write Code', prompt: 'Help me write a function that...' },
        { icon: Wand2, label: 'Creative Writing', prompt: 'Write a creative story about...' },
        { icon: Brain, label: 'Explain Concept', prompt: 'Explain this concept to me:' },
        { icon: MessageSquare, label: 'Just Chat', prompt: "Let's have a conversation about..." },
    ];

    // --- Render Helpers ---
    const renderWelcomeScreen = () => (
        <div className="flex flex-col items-center justify-start min-h-full px-4 text-center pt-8 pb-32">
            {/* Hero area with model branding */}
            <div className="relative mb-12 group">
                {/* Orbital rings */}
                <div className="absolute inset-[-20px] border rounded-full opacity-20 orbital-ring" style={{ borderColor: colors.primary, animationDuration: '20s' }} />
                <div className="absolute inset-[-40px] border rounded-full opacity-10 orbital-ring" style={{ borderColor: colors.primary, animationDuration: '30s', animationDirection: 'reverse' }} />

                {/* Glow effect */}
                <div
                    className="absolute inset-0 blur-3xl rounded-full opacity-30 group-hover:opacity-60 transition-opacity duration-1000 animate-pulse"
                    style={{ background: colors.glow }}
                />

                {/* Model logo container */}
                <div
                    className="relative w-36 h-36 rounded-[2rem] p-6 backdrop-blur-xl shadow-2xl flex items-center justify-center group-hover:scale-110 transition-all duration-500 border-2"
                    style={{
                        background: `linear-gradient(135deg, ${colors.primary}20 0%, transparent 100%)`,
                        borderColor: `${colors.primary}40`,
                        boxShadow: `0 0 40px ${colors.glow}`,
                    }}
                >
                    <div className="absolute inset-0 holographic-overlay opacity-30 rounded-[2rem]" />
                    <ModelLogo model={model} size="lg" colors={colors} />
                </div>
            </div>

            {/* Title */}
            <h1 className="text-5xl md:text-7xl font-black mb-4 tracking-tight">
                <span className="text-white">{model.name}</span>
                <span
                    className="ml-3 bg-clip-text text-transparent animate-gradient-x"
                    style={{ backgroundImage: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary}, ${colors.primary})`, backgroundSize: '200% 200%' }}
                >
                    Online
                </span>
            </h1>

            <p className="text-xl text-gray-400 mb-4 max-w-xl">
                Powered by <span className="text-white font-semibold">{model.provider}</span>
            </p>

            {/* Status indicator */}
            <div
                className="flex items-center gap-3 px-5 py-2.5 rounded-full mb-12 border"
                style={{
                    background: `${colors.primary}10`,
                    borderColor: `${colors.primary}30`,
                }}
            >
                <div
                    className="w-2.5 h-2.5 rounded-full animate-pulse"
                    style={{ backgroundColor: colors.primary, boxShadow: `0 0 10px ${colors.primary}` }}
                />
                <span className="text-sm font-semibold uppercase tracking-wider" style={{ color: colors.primary }}>
                    Neural Link Active
                </span>
            </div>

            {/* Quick actions */}
            <div className="w-full max-w-2xl">
                <p className="text-sm text-gray-500 mb-4 uppercase tracking-wider">Quick Actions</p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {quickActions.map((action, idx) => (
                        <button
                            key={idx}
                            onClick={() => handleSendMessage(action.prompt)}
                            className="group flex flex-col items-center gap-3 p-5 rounded-2xl glass-ultra border border-white/5 hover:border-white/20 transition-all duration-300 hover:scale-105 hover:-translate-y-1"
                            style={{
                                '--hover-glow': colors.glow,
                            } as React.CSSProperties}
                        >
                            <div
                                className={`p-3 rounded-xl bg-gradient-to-br ${colors.gradient} group-hover:scale-110 transition-transform`}
                            >
                                <action.icon size={20} className="text-white" />
                            </div>
                            <span className="text-sm font-semibold text-gray-300 group-hover:text-white transition-colors">{action.label}</span>
                        </button>
                    ))}
                </div>
            </div>

            {/* Separator */}
            <div className="mt-12 flex items-center gap-4 w-full max-w-md">
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                <span className="text-xs text-gray-600 uppercase tracking-widest">or type below</span>
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
            </div>
        </div>
    );

    const renderMessage = (msg: Message, idx: number) => {
        const isUser = msg.role === 'user';
        return (
            <div key={idx} className={`w-full mb-6 flex gap-4 ${isUser ? 'flex-row-reverse' : ''} group`}>
                {/* Avatar */}
                <div className={isUser ? 'avatar-premium flex-shrink-0' : 'flex-shrink-0'}>
                    {isUser ? (
                        <UserProfile
                            user={user}
                            onProfileUpdate={(avatar_url, display_name) => updateProfile({ avatar_url, display_name })}
                        />
                    ) : (
                        <div
                            className="w-11 h-11 rounded-2xl p-2 flex items-center justify-center shadow-xl transition-transform group-hover:scale-110"
                            style={{
                                background: `linear-gradient(135deg, ${colors.primary}, ${colors.secondary})`,
                                boxShadow: `0 8px 20px ${colors.glow}`,
                            }}
                        >
                            <ModelLogo model={model} size="sm" colors={colors} />
                        </div>
                    )}
                </div>

                {/* Message bubble */}
                <div className={`flex flex-col gap-2 ${isUser ? 'items-end' : 'items-start'} flex-1`}>
                    <div className={isUser ? 'message-bubble-user' : 'message-bubble-ai'}>
                        <div className={isUser ? 'message-text message-text-user' : 'message-text message-text-ai markdown-premium'}>
                            {isUser ? (
                                <div className="whitespace-pre-wrap">{msg.content}</div>
                            ) : (
                                <ReactMarkdown
                                    remarkPlugins={[remarkGfm]}
                                    components={{
                                        code({ node, inline, className, children, ...props }: any) {
                                            const match = /language-(\w+)/.exec(className || '');
                                            return !inline && match ? (
                                                <div className="code-block-premium">
                                                    <div className="code-block-header">
                                                        <span className="text-xs font-mono text-gray-400">{match[1]}</span>
                                                        <button
                                                            onClick={() => navigator.clipboard.writeText(String(children).replace(/\n$/, ''))}
                                                            className="text-xs text-gray-500 hover:text-white transition-colors"
                                                        >
                                                            Copy
                                                        </button>
                                                    </div>
                                                    <pre className="p-4 overflow-x-auto">
                                                        <code className={className} {...props}>{children}</code>
                                                    </pre>
                                                </div>
                                            ) : (
                                                <code {...props}>{children}</code>
                                            );
                                        },
                                        h1: ({ node, ...props }) => <h1 className="text-2xl font-bold mt-6 mb-4" {...props} />,
                                        h2: ({ node, ...props }) => <h2 className="text-xl font-bold mt-5 mb-3" {...props} />,
                                        p: ({ node, ...props }) => <p {...props} />,
                                        ul: ({ node, ...props }) => <ul className="list-disc pl-6 mb-4 space-y-1" {...props} />,
                                        ol: ({ node, ...props }) => <ol className="list-decimal pl-6 mb-4 space-y-1" {...props} />,
                                        blockquote: ({ node, ...props }) => <blockquote className="border-l-4 border-purple-500/50 pl-4 py-1 my-4 bg-white/5 rounded-r italic" {...props} />,
                                        a: ({ node, ...props }) => <a className="text-blue-400 hover:underline" {...props} />,
                                    }}
                                >
                                    {msg.content}
                                </ReactMarkdown>
                            )}
                        </div>
                    </div>

                    {/* Timestamp & actions */}
                    <div className="flex items-center gap-3 px-2">
                        <span className="timestamp">{msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                        {!isUser && (
                            <button
                                onClick={() => speak(msg.content)}
                                className="p-1.5 rounded-lg hover:bg-white/10 text-gray-500 hover:text-white transition-all opacity-0 group-hover:opacity-100"
                                title="Listen"
                            >
                                <Volume2 size={14} />
                            </button>
                        )}
                    </div>
                </div>
            </div>
        );
    };

    return (
        <div className="flex h-screen overflow-hidden bg-[#030303] text-white font-sans selection:bg-neon-blue/30">
            <ParticleBackground />

            {/* EXTREME FUTURISTIC BACKGROUND LAYERS */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden z-[0]">
                {/* Cyber Grid Floor */}
                <div className="absolute inset-0 opacity-10" style={{
                    backgroundImage: `linear-gradient(90deg, ${colors.primary}0D 1px, transparent 1px), linear-gradient(${colors.primary}0D 1px, transparent 1px)`,
                    backgroundSize: '40px 40px',
                    transform: 'perspective(1000px) rotateX(60deg) translateY(100px)',
                    transformOrigin: 'center bottom'
                }} />

                {/* Scan Lines Overlay */}
                <div className="absolute inset-0 z-[100] opacity-5 pointer-events-none" style={{
                    backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, ${colors.primary}08 2px, ${colors.primary}08 4px)`,
                    animation: 'scan-down 8s linear infinite'
                }} />

                {/* Digital Noise Texture */}
                <div className="absolute inset-0 z-[99] opacity-5 mix-blend-overlay pointer-events-none" style={{
                    backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.8\' numOctaves=\'3\' /%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\' /%3E%3C/svg%3E")',
                }} />

                <div className="absolute inset-0 aurora-bg opacity-30" />

                {/* Dynamic background glow based on model */}
                <div
                    className="fixed top-0 right-0 w-[800px] h-[800px] rounded-full blur-[200px] opacity-20 pointer-events-none mix-blend-screen animate-pulse-slow"
                    style={{ background: colors.primary }}
                />
            </div>

            {/* Sidebar */}
            <ChatSidebar
                currentModelId={model.id}
                isOpen={sidebarOpen}
                onToggle={() => setSidebarOpen(!sidebarOpen)}
                theme={theme}
                history={history}
                currentChatId={currentChatId}
                onSelectChat={handleSelectChat}
                onDeleteChat={handleDeleteChat}
                onRenameChat={handleRenameChat}
                onNewChat={handleNewChat}
            />

            {/* Main Content */}
            <div className="flex-1 flex flex-col h-full relative z-10 transition-all duration-300">

                {/* Enhanced Header */}
                <div className="w-full flex items-center p-4 sticky top-0 z-20 bg-black/60 backdrop-blur-2xl border-b border-white/5 gap-4 shadow-2xl glass-premium" style={{ borderBottomColor: `${colors.primary}20` }}>
                    <div className="flex items-center gap-2">
                        {!sidebarOpen && (
                            <button
                                onClick={() => setSidebarOpen(true)}
                                className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                            >
                                <PanelLeft size={20} />
                            </button>
                        )}
                        <button
                            onClick={() => navigate('/dashboard')}
                            className="group p-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-gray-400 hover:text-white transition-all duration-300"
                            title="Back to Dashboard"
                        >
                            <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                        </button>
                    </div>

                    {/* Model Selector */}
                    <div className="flex items-center gap-3">
                        <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center border shadow-lg"
                            style={{
                                background: `linear-gradient(135deg, ${colors.primary}30, transparent)`,
                                borderColor: `${colors.primary}40`,
                            }}
                        >
                            <ModelLogo model={model} size="sm" colors={colors} />
                        </div>

                        <DropdownMenu>
                            <DropdownMenuTrigger className="flex flex-col items-start gap-0.5 hover:bg-white/5 px-4 py-2 rounded-xl transition-all duration-300 outline-none cursor-pointer group">
                                <div className="flex items-center gap-2">
                                    <span className="font-bold text-lg text-white">{model.name}</span>
                                    <ChevronDown size={14} className="opacity-50 group-hover:translate-y-0.5 transition-transform" />
                                </div>
                                <span className="text-xs text-gray-500">
                                    {selectedVariant.split('/').pop()} • <span style={{ color: colors.primary }}>ACTIVE</span>
                                </span>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="bg-[#0A0A0A] border border-white/10 text-white rounded-xl shadow-2xl backdrop-blur-2xl">
                                {model.variants?.map((variant) => (
                                    <DropdownMenuItem
                                        key={variant}
                                        onClick={() => setSelectedVariant(variant)}
                                        className="cursor-pointer hover:bg-white/10 focus:bg-white/10 py-3 px-4 text-sm"
                                    >
                                        {variant}
                                    </DropdownMenuItem>
                                ))}
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>

                    <div className="flex-1" />

                    {/* Status Indicators */}
                    <div className="hidden md:flex items-center gap-2">
                        {/* Action Buttons - only show when there are messages */}
                        {messages.length > 0 && (
                            <>
                                <button
                                    onClick={handleExportChat}
                                    className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 text-gray-400 hover:text-white transition-all"
                                    title="Export Chat (Markdown)"
                                >
                                    <Download size={16} />
                                </button>
                                <button
                                    onClick={handleCopyAll}
                                    className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 text-gray-400 hover:text-white transition-all"
                                    title="Copy All Messages"
                                >
                                    <Copy size={16} />
                                </button>
                                <button
                                    onClick={handleClearConversation}
                                    className="p-2 rounded-lg bg-white/5 border border-white/10 hover:bg-red-500/20 hover:border-red-500/30 text-gray-400 hover:text-red-400 transition-all"
                                    title="Clear Conversation"
                                >
                                    <Trash2 size={16} />
                                </button>
                                <div className="w-px h-6 bg-white/10 mx-1" />
                            </>
                        )}

                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                            <Shield size={12} className="text-green-500" />
                            <span className="text-[10px] text-gray-400 uppercase tracking-widest">Encrypted</span>
                        </div>
                        <div
                            className="flex items-center gap-2 px-3 py-1.5 rounded-full border"
                            style={{ background: `${colors.primary}10`, borderColor: `${colors.primary}30` }}
                        >
                            <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: colors.primary }} />
                            <span className="text-[10px] uppercase tracking-widest" style={{ color: colors.primary }}>Online</span>
                        </div>
                    </div>
                </div>

                {/* Messages Area */}
                <div className="flex-1 w-full overflow-y-auto scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent min-h-0">
                    {messages.length === 0 ? renderWelcomeScreen() : (
                        <div className="w-full py-8 px-4 max-w-5xl mx-auto">
                            {messages.map((msg, idx) => renderMessage(msg, idx))}
                            {isLoading && <TypingIndicator modelColor={colors.primary} />}
                            <div ref={messagesEndRef} className="h-4" />
                        </div>
                    )}
                </div>

                {/* Input Area */}
                <div className="w-full z-20 px-4 pb-6 pt-2 bg-gradient-to-t from-black via-black/90 to-transparent relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent pointer-events-none" />
                    <div className="max-w-4xl mx-auto relative group">
                        {/* Animated Gradient Border for Input */}
                        <div className="absolute -inset-1 rounded-2xl opacity-20 group-hover:opacity-40 blur-md transition duration-1000 group-focus-within:opacity-60 animate-gradient-xy pointer-events-none"
                            style={{ background: `linear-gradient(45deg, ${colors.primary}, ${colors.secondary}, ${colors.primary})`, backgroundSize: '200% 200%' }}
                        />
                        <ChatInput
                            onSend={handleSendMessage}
                            disabled={isLoading}
                            theme={theme}
                        />
                        <p className="text-center text-[10px] text-gray-600 mt-3 tracking-widest uppercase">
                            Powered by {model.provider} • Verify important information
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
