import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Sparkles, Send, Brain, Cpu, MessageSquare, Zap, Copy, Check, PanelLeft, AlertCircle, Volume2 } from 'lucide-react';
import ParticleBackground from '@/shared/components/ParticleBackground';
import Header from '../components/Header';
import JarvisSidebar from '@/features/jarvis/JarvisSidebar';
// LoadingRing removed in favor of custom text animation
import LoadingSpinner from '@/shared/components/LoadingSpinner'; // Keep for initial load only
import { llmModels } from '@/shared/lib/models';
import { sendJarvisMessage, getJarvisHistory, deleteJarvisRun, updateJarvisPrompt } from '@/shared/lib/api';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import VoiceControls, { useSpeech } from '@/features/chat/VoiceControls';
import UserProfile from '@/features/auth/UserProfile';

interface ModelResponse {
    model: string;
    content: string;
    success: boolean;
}

interface JarvisRun {
    id: string;
    user_id: string;
    prompt: string;
    model_responses: Record<string, string>;
    synthesis: string;
    created_at: string;
}

interface JarvisMessage {
    role: 'user' | 'jarvis';
    content: string;
    responses?: ModelResponse[];
    synthesis?: string;
    timestamp: Date;
}

export default function Jarvis() {
    const navigate = useNavigate();
    const { user, loading, updateProfile } = useAuth();
    const [messages, setMessages] = useState<JarvisMessage[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [historyLoading, setHistoryLoading] = useState(true);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const [copiedIndex, setCopiedIndex] = useState<{ msgIdx: number, respIdx: number } | null>(null);
    const { speak } = useSpeech();

    // Sidebar & History State
    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [history, setHistory] = useState<JarvisRun[]>([]);
    const [currentRunId, setCurrentRunId] = useState<string | null>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isLoading]); // Scroll on loading state change too



    useEffect(() => {
        if (user) loadHistory();
    }, [user]);

    // Auto-resize textarea
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)} px`;
        }
    }, [input]);

    const loadHistory = async () => {
        try {
            setHistoryLoading(true);
            const runs = await getJarvisHistory();
            const savedCommon = localStorage.getItem('hiddenRunIds');
            const hiddenCommon = savedCommon ? JSON.parse(savedCommon) : [];
            setHistory(runs.filter(r => !hiddenCommon.includes(r.id)));

            // Do NOT auto-load all runs. Start fresh or let user select.
            // setMessages([]); 
        } catch (error) {
            console.error('Error loading JARVIS history:', error);
        } finally {
            setHistoryLoading(false);
        }
    };

    const loadRun = (run: JarvisRun) => {
        setCurrentRunId(run.id);
        const loadedMessages: JarvisMessage[] = [];

        // User Prompt
        loadedMessages.push({
            role: 'user',
            content: run.prompt,
            timestamp: new Date(run.created_at),
        });

        // Jarvis Response
        const responses: ModelResponse[] = Object.entries(run.model_responses).map(([model, content]) => ({
            model,
            content: content as string,
            success: true,
        }));

        loadedMessages.push({
            role: 'jarvis',
            content: 'Query processed by all models',
            responses,
            synthesis: run.synthesis,
            timestamp: new Date(run.created_at),
        });

        setMessages(loadedMessages);
    };

    const handleNewChat = () => {
        setMessages([]);
        setCurrentRunId(null);
        setInput('');
    };

    const handleSendMessage = async () => {
        if (!input.trim() || isLoading) return;

        if (!user) {
            toast.error('Please sign in to use JARVIS');
            navigate('/login');
            return;
        }

        const userMessage: JarvisMessage = {
            role: 'user',
            content: input.trim(),
            timestamp: new Date(),
        };

        setMessages((prev) => [...prev, userMessage]); // Optimistic update
        setInput('');
        if (textareaRef.current) textareaRef.current.style.height = 'auto'; // Reset height
        setIsLoading(true);

        try {
            const allModels = llmModels.map((m) => m.apiModel);
            const result = await sendJarvisMessage(userMessage.content, allModels);

            const jarvisMessage: JarvisMessage = {
                role: 'jarvis',
                content: 'Query processed by all models',
                responses: result.responses,
                synthesis: result.synthesis,
                timestamp: new Date(),
            };

            setMessages((prev) => [...prev, jarvisMessage]);
            toast.success('JARVIS analysis complete!');

            // Refresh history to show the new run
            loadHistory();

        } catch (error) {
            console.error('Error sending JARVIS message:', error);
            toast.error('Failed to get JARVIS response. Please try again.');
            setMessages((prev) => prev.slice(0, -1)); // Revert optimistic update
        } finally {
            setIsLoading(false);
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    const handleCopy = (text: string, msgIdx: number, respIdx: number) => {
        navigator.clipboard.writeText(text);
        setCopiedIndex({ msgIdx, respIdx });
        toast.success('Response copied to clipboard');
        setTimeout(() => setCopiedIndex(null), 2000);
    };

    const getModelInfo = (apiModel: string) => {
        const model = llmModels.find((m) => m.apiModel === apiModel);
        return model || { name: apiModel, color: 'blue' as const };
    };

    // Load hidden runs from local storage
    const [hiddenRunIds, setHiddenRunIds] = useState<string[]>(() => {
        const saved = localStorage.getItem('hiddenRunIds');
        return saved ? JSON.parse(saved) : [];
    });

    const handleDeleteRun = async (runId: string) => {
        if (!confirm('Permanently delete this neural archive?')) return;
        try {
            await deleteJarvisRun(runId);
            toast.success('Archive deleted');
            setHistory(prev => prev.filter(r => r.id !== runId));
            if (currentRunId === runId) {
                handleNewChat();
            }
        } catch (error: any) {
            console.error('Delete failed:', error);
            // Fallback: Always hide locally on any error
            const newHidden = [...hiddenRunIds, runId];
            setHiddenRunIds(newHidden);
            localStorage.setItem('hiddenRunIds', JSON.stringify(newHidden));
            setHistory(prev => prev.filter(r => r.id !== runId)); // Optimistic UI update

            if (error.message.includes('Database refused') || error.message.includes('0 rows')) {
                toast.success('Archive removed (Local force-hide)');
            } else {
                toast.warning('Server sync failed. Item removed locally.');
            }

            if (currentRunId === runId) {
                handleNewChat();
            }
        }
    };

    // Filter history based on hidden IDs when rendering or loading
    useEffect(() => {
        if (history.length > 0) {
            const filtered = history.filter(h => !hiddenRunIds.includes(h.id));
            if (filtered.length !== history.length) {
                setHistory(filtered);
            }
        }
    }, [hiddenRunIds]); // This might cause a loop if not careful, better to filter in render or load

    const handleRenameRun = async (runId: string, newTitle: string) => {
        try {
            await updateJarvisPrompt(runId, newTitle);
            setHistory(prev => prev.map(r => r.id === runId ? { ...r, prompt: newTitle } : r));
            toast.success('Archive renamed');
        } catch (error) {
            toast.error('Failed to rename archive');
        }
    };

    if (loading) return <div className="min-h-screen bg-[#030303] flex items-center justify-center"><LoadingSpinner /></div>;


    return (
        <div className="flex h-screen overflow-hidden bg-[#030303] text-white font-sans selection:bg-neon-blue/30 perspective-deep">
            <ParticleBackground />

            {/* EXTREME FUTURISTIC BACKGROUND LAYERS */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden z-[0]">
                {/* Cyber Grid Floor */}
                <div className="absolute inset-0 opacity-10" style={{
                    backgroundImage: `linear-gradient(90deg, rgba(168, 85, 247, 0.05) 1px, transparent 1px), linear-gradient(rgba(168, 85, 247, 0.05) 1px, transparent 1px)`,
                    backgroundSize: '40px 40px',
                    transform: 'perspective(1000px) rotateX(60deg) translateY(100px)',
                    transformOrigin: 'center bottom'
                }} />

                {/* Scan Lines Overlay */}
                <div className="absolute inset-0 z-[100] opacity-5 pointer-events-none" style={{
                    backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(168, 85, 247, 0.03) 2px, rgba(168, 85, 247, 0.03) 4px)',
                    animation: 'scan-down 8s linear infinite'
                }} />

                {/* Digital Noise Texture */}
                <div className="absolute inset-0 z-[99] opacity-5 mix-blend-overlay pointer-events-none" style={{
                    backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.8\' numOctaves=\'3\' /%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\' /%3E%3C/svg%3E")',
                }} />

                <div className="absolute inset-0 aurora-bg opacity-30" />
            </div>

            {/* TACTICAL HUD OVERLAY */}
            <div className="fixed inset-0 pointer-events-none z-10 select-none">
                {/* Top Left Bracket */}
                <div className="absolute top-4 left-4 w-32 h-32 border-t-2 border-l-2 border-neon-purple/30 rounded-tl-xl" />
                <div className="absolute top-4 left-4 w-full h-px bg-gradient-to-r from-neon-purple/50 to-transparent w-[200px]" />
                <div className="absolute top-4 left-4 h-full w-px bg-gradient-to-b from-neon-purple/50 to-transparent h-[200px]" />

                {/* Top Right Bracket */}
                <div className="absolute top-4 right-4 w-32 h-32 border-t-2 border-r-2 border-neon-purple/30 rounded-tr-xl" />
                <div className="absolute top-4 right-4 w-full h-px bg-gradient-to-l from-neon-purple/50 to-transparent w-[200px]" />

                {/* Bottom Left Bracket */}
                <div className="absolute bottom-4 left-4 w-32 h-32 border-b-2 border-l-2 border-neon-purple/30 rounded-bl-xl" />

                {/* Bottom Right Bracket */}
                <div className="absolute bottom-4 right-4 w-32 h-32 border-b-2 border-r-2 border-neon-purple/30 rounded-br-xl" />

                {/* System Status Indicators */}
                <div className="absolute top-6 left-[120px] flex gap-8">
                    <div className="flex flex-col">
                        <span className="text-[10px] text-neon-purple/60 font-mono tracking-widest">ENCRYPTION</span>
                        <span className="text-xs text-neon-purple font-audiowide">AES-256-GCM</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[10px] text-neon-green/60 font-mono tracking-widest">UPLINK</span>
                        <span className="text-xs text-neon-green font-audiowide animate-pulse">SECURE</span>
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[10px] text-cyan-500/60 font-mono tracking-widest">LATENCY</span>
                        <span className="text-xs text-cyan-500 font-audiowide">12MS</span>
                    </div>
                </div>

                {/* Center Target Reticle */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] border border-white/5 rounded-[4rem] pointer-events-none opacity-20" />
            </div>

            {/* Sidebar */}
            <JarvisSidebar
                isOpen={sidebarOpen}
                onToggle={() => setSidebarOpen(!sidebarOpen)}
                history={history}
                onSelectRun={loadRun}
                onNewChat={handleNewChat}
                currentRunId={currentRunId}
                onDeleteRun={handleDeleteRun}
                onRenameRun={handleRenameRun}
            />

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col h-full relative z-10 w-full transition-all duration-300">

                {/* Header - No global header, local transparent one */}
                <div className="flex-shrink-0 sticky top-0 z-20 transition-all duration-300">
                    <div className="px-6 py-4 flex items-center justify-between bg-black/60 backdrop-blur-xl border-b border-white/5 neon-border-purple shadow-lg shadow-purple-900/10">
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                                {!sidebarOpen && (
                                    <VoiceControls
                                        onTranscript={(text) => setInput(prev => prev ? prev + ' ' + text : text)}
                                        isEnabled={!isLoading}
                                    />
                                )}
                                <button
                                    onClick={() => setSidebarOpen(true)}
                                    className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
                                >
                                    <PanelLeft size={20} />
                                </button>
                                <button
                                    onClick={() => navigate('/')}
                                    className="group p-2.5 rounded-xl bg-white/5 border border-white/10 hover:bg-neon-purple/20 hover:border-neon-purple/50 text-gray-400 hover:text-white transition-all duration-300 shadow-lg hover:shadow-neon-purple/20"
                                    title="Return to Home"
                                >
                                    <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                                </button>
                            </div>

                            <div>
                                <h1 className="text-xl font-audiowide text-white flex items-center gap-2 glow-text">
                                    JARVIS <span className="text-neon-purple">SUPERCHAT</span>
                                </h1>
                                <div className="flex items-center gap-2 text-[10px] font-orbitron text-gray-500 tracking-widest mt-0.5">
                                    <div className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse"></div>
                                    NEURAL LINK ACTIVE
                                </div>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 bg-white/5 rounded-full px-4 py-1.5 border border-white/10 hidden sm:flex electric-border">
                            {/* ... existing model icons ... */}
                            <div className="flex -space-x-2">
                                <div className="w-6 h-6 rounded-full bg-blue-500 border-2 border-black"></div>
                                <div className="w-6 h-6 rounded-full bg-purple-500 border-2 border-black"></div>
                                <div className="w-6 h-6 rounded-full bg-green-500 border-2 border-black"></div>
                            </div>
                            <span className="text-xs font-bold text-gray-300">10 Models Synced</span>
                        </div>
                    </div>
                </div>

                {/* Messages Scroll Area */}
                <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-neon-purple/20 scrollbar-track-transparent scroll-smooth p-6 pb-0 bg-black/40 relative">
                    {/* Hex Grid Background for Chat Area */}
                    <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('/assets/hex-pattern.svg')] bg-repeat opacity-5"></div>

                    {messages.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-center animate-in fade-in zoom-in duration-700">
                            {/* Welcome / Empty State */}
                            <div className="relative w-48 h-48 mb-10 group cursor-default">
                                <div className="absolute inset-0 bg-neon-purple/20 blur-[60px] rounded-full animate-pulse group-hover:bg-neon-purple/30 transition-all duration-500"></div>
                                {/* Rotating rings */}
                                <div className="absolute inset-0 border border-neon-purple/30 rounded-full orbital-ring" style={{ animationDuration: '10s' }} />
                                <div className="absolute inset-[-20px] border border-cyan-500/20 rounded-full orbital-ring" style={{ animationDuration: '15s', animationDirection: 'reverse' }} />

                                <img
                                    src="/assets/jarvis-sphere-hq.png"
                                    alt="JARVIS"
                                    className="w-full h-full object-contain relative z-10 drop-shadow-[0_0_50px_rgba(168,85,247,0.5)] animate-float mix-blend-screen scale-110"
                                    style={{ maskImage: 'radial-gradient(circle, black 65%, transparent 100%)', WebkitMaskImage: 'radial-gradient(circle, black 65%, transparent 100%)' }}
                                />
                            </div>

                            <h1 className="text-6xl font-audiowide text-white mb-6 tracking-tight relative z-10">
                                JARVIS <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-cyan-500 animate-pulse text-shadow-neon">ONLINE</span>
                            </h1>

                            <div className="bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-6 max-w-xl text-left relative overflow-hidden group hover:border-neon-purple/30 transition-colors">
                                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-neon-purple to-cyan-500"></div>
                                <h3 className="text-neon-purple font-audiowide text-sm mb-2 uppercase tracking-widest">System Ready</h3>
                                <p className="text-gray-300 font-light leading-relaxed">
                                    Neural link established. I am ready to synthesize intelligence from <span className="text-white font-bold">10 superior models</span> simultaneously. Awaiting your command.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl w-full">
                                <div className="col-span-3 text-center">
                                    <div className="h-px w-32 bg-gradient-to-r from-transparent via-neon-purple/40 to-transparent mx-auto mt-12"></div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="space-y-12 max-w-5xl mx-auto pb-8">
                            {messages.map((message, index) => (
                                <div key={index} className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                                    {message.role === 'user' ? (
                                        <div className="flex justify-end gap-4 group">
                                            <div className="max-w-[85%] rounded-3xl rounded-tr-sm p-6 bg-gradient-to-br from-neon-purple/20 to-blue-600/10 border border-neon-purple/30 shadow-[0_0_30px_rgba(168,85,247,0.1)] backdrop-blur-md text-white relative overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(168,85,247,0.2)] hover:border-neon-purple/50">
                                                {/* Scan line effect */}
                                                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent h-[200%] w-full animate-scan-slow opacity-0 group-hover:opacity-100 pointer-events-none"></div>

                                                <p className="text-lg leading-relaxed whitespace-pre-wrap relative z-10 font-light">{message.content}</p>
                                                <div className="text-[10px] text-neon-purple/70 mt-3 text-right font-mono tracking-widest uppercase flex items-center justify-end gap-2">
                                                    <span>COMMAND_LOG</span>
                                                    <span className="w-1 h-1 bg-neon-purple rounded-full"></span>
                                                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                                </div>
                                            </div>
                                            <UserProfile
                                                user={user}
                                                onProfileUpdate={(avatar_url, display_name) => updateProfile({ avatar_url, display_name })}
                                            />
                                        </div>
                                    ) : (
                                        <div className="flex gap-6">
                                            <div className="w-12 h-12 flex-shrink-0">
                                                <div className="relative w-full h-full rounded-full bg-black/50 border border-white/10 flex items-center justify-center overflow-hidden">
                                                    <img
                                                        src="/assets/jarvis-sphere-hq.png"
                                                        className="w-full h-full object-contain mix-blend-screen opacity-90"
                                                        style={{ maskImage: 'radial-gradient(circle, black 60%, transparent 100%)', WebkitMaskImage: 'radial-gradient(circle, black 60%, transparent 100%)' }}
                                                    />
                                                </div>
                                            </div>

                                            <div className="flex-1 space-y-8">
                                                {/* Synthesis Card */}
                                                {message.synthesis && (
                                                    <div className="relative group rounded-3xl bg-black/40 border border-white/10 overflow-hidden backdrop-blur-xl holographic-overlay">
                                                        <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-neon-purple via-neon-pink to-neon-blue animate-pulse"></div>
                                                        <div className="p-8">
                                                            <div className="flex items-center gap-3 mb-6">
                                                                <Sparkles className="text-neon-purple" size={20} />
                                                                <h3 className="font-audiowide text-lg text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-pink-500">
                                                                    SYNTHESIZED INTELLIGENCE
                                                                </h3>
                                                            </div>
                                                            <div className="markdown-content text-gray-200 text-lg leading-relaxed font-light">
                                                                <ReactMarkdown
                                                                    remarkPlugins={[remarkGfm]}
                                                                    components={{
                                                                        code({ node, inline, className, children, ...props }: any) {
                                                                            const match = /language-(\w+)/.exec(className || '');
                                                                            return !inline && match ? (
                                                                                <div className="relative group rounded-lg overflow-hidden my-4 border border-white/10 bg-[#1e1e1e]">
                                                                                    <div className="flex items-center justify-between px-4 py-2 bg-white/5 border-b border-white/5">
                                                                                        <span className="text-xs font-mono text-gray-400">{match[1]}</span>
                                                                                        <button onClick={() => navigator.clipboard.writeText(String(children).replace(/\n$/, ''))} className="text-xs text-gray-500 hover:text-white transition-colors">
                                                                                            Copy
                                                                                        </button>
                                                                                    </div>
                                                                                    <pre className="p-4 overflow-x-auto">
                                                                                        <code className={className} {...props}>
                                                                                            {children}
                                                                                        </code>
                                                                                    </pre>
                                                                                </div>
                                                                            ) : (
                                                                                <code className="bg-white/10 px-1.5 py-0.5 rounded text-neon-purple font-mono text-sm" {...props}>
                                                                                    {children}
                                                                                </code>
                                                                            );
                                                                        },
                                                                        // ... similar styling to ChatPage but possibly larger for Jarvis
                                                                        p: ({ node, ...props }) => <p className="mb-4 text-gray-200 leading-relaxed" {...props} />,
                                                                    }}
                                                                >
                                                                    {message.synthesis}
                                                                </ReactMarkdown>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}

                                                {/* Grid of Responses */}
                                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                                    {message.responses?.map((response, idx) => {
                                                        const info = getModelInfo(response.model);
                                                        const isUnauthorized = response.content?.toLowerCase().includes('unauthorized');
                                                        const hasError = response.content?.toLowerCase().includes('api error') || isUnauthorized;

                                                        return (
                                                            <div key={idx} className={`group relative p-5 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all duration-300 hover:scale-[1.01] ${hasError ? 'border-red-500/20 bg-red-500/5' : ''}`}>
                                                                <div className="flex items-center justify-between mb-3">
                                                                    <div className="flex items-center gap-3">
                                                                        <span className={`w-2 h-2 rounded-full ${info.color === 'green' ? 'bg-green-500' :
                                                                            info.color === 'blue' ? 'bg-blue-500' :
                                                                                'bg-purple-500'
                                                                            }`}></span>
                                                                        <span className="font-orbitron text-xs font-bold text-gray-300 uppercase tracking-wider">{info.name}</span>
                                                                    </div>
                                                                    {!hasError && (
                                                                        <button
                                                                            onClick={() => handleCopy(response.content, index, idx)}
                                                                            className="p-1.5 rounded-lg text-gray-500 hover:bg-white/10 hover:text-white transition-colors opacity-0 group-hover:opacity-100"
                                                                            title="Copy Response"
                                                                        >
                                                                            {copiedIndex?.msgIdx === index && copiedIndex?.respIdx === idx ? (
                                                                                <Check size={14} className="text-neon-green" />
                                                                            ) : (
                                                                                <Copy size={14} />
                                                                            )}
                                                                        </button>
                                                                    )}
                                                                </div>

                                                                {(() => {
                                                                    // Enhanced error detection
                                                                    const contentLower = response.content?.toLowerCase() || '';
                                                                    const isRateLimit = contentLower.includes('too many requests') || contentLower.includes('rate limit') || contentLower.includes('quota');
                                                                    const isPaymentRequired = contentLower.includes('payment required') || contentLower.includes('insufficient') || contentLower.includes('credits');
                                                                    const isNotFound = contentLower.includes('not found') || contentLower.includes('does not exist') || contentLower.includes('invalid model');
                                                                    const isGenericApiError = contentLower.includes('api error') && !isRateLimit && !isPaymentRequired && !isNotFound;

                                                                    if (isRateLimit) {
                                                                        return (
                                                                            <div className="bg-yellow-500/10 border border-yellow-500/20 p-4 rounded-xl flex flex-col gap-2 animate-in fade-in zoom-in duration-300">
                                                                                <div className="flex items-center gap-2 text-yellow-400 font-audiowide text-sm">
                                                                                    <AlertCircle size={16} />
                                                                                    <span>RATE LIMIT EXCEEDED</span>
                                                                                </div>
                                                                                <p className="text-gray-400 text-xs">This model's API quota has been temporarily exhausted. The response will be available again shortly.</p>
                                                                                <p className="text-[10px] text-yellow-400/60 font-mono">Try again in a few minutes</p>
                                                                            </div>
                                                                        );
                                                                    }

                                                                    if (isPaymentRequired) {
                                                                        return (
                                                                            <div className="bg-purple-500/10 border border-purple-500/20 p-4 rounded-xl flex flex-col gap-2 animate-in fade-in zoom-in duration-300">
                                                                                <div className="flex items-center gap-2 text-purple-400 font-audiowide text-sm">
                                                                                    <AlertCircle size={16} />
                                                                                    <span>CREDITS REQUIRED</span>
                                                                                </div>
                                                                                <p className="text-gray-400 text-xs">This model requires additional API credits. The other models continue to function normally.</p>
                                                                            </div>
                                                                        );
                                                                    }

                                                                    if (isNotFound) {
                                                                        return (
                                                                            <div className="bg-gray-500/10 border border-gray-500/20 p-4 rounded-xl flex flex-col gap-2 animate-in fade-in zoom-in duration-300">
                                                                                <div className="flex items-center gap-2 text-gray-400 font-audiowide text-sm">
                                                                                    <AlertCircle size={16} />
                                                                                    <span>MODEL UNAVAILABLE</span>
                                                                                </div>
                                                                                <p className="text-gray-500 text-xs">This AI model is temporarily offline or has been updated. Synthesis continues with available models.</p>
                                                                            </div>
                                                                        );
                                                                    }

                                                                    if (isGenericApiError) {
                                                                        return (
                                                                            <div className="bg-orange-500/10 border border-orange-500/20 p-4 rounded-xl flex flex-col gap-3 animate-in fade-in zoom-in duration-300">
                                                                                <div className="flex items-center gap-2 text-orange-400 font-audiowide text-sm">
                                                                                    <AlertCircle size={16} />
                                                                                    <span>NEURAL BRIDGE FAILED</span>
                                                                                </div>
                                                                                <p className="text-gray-400 text-xs">The external neural link rejected the connection. This usually indicates a server-side configuration issue.</p>
                                                                                <div className="text-[10px] text-orange-400/50 font-mono mt-1">{response.content}</div>
                                                                            </div>
                                                                        );
                                                                    }

                                                                    if (isUnauthorized) {
                                                                        return (
                                                                            <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl flex flex-col gap-3 animate-in fade-in zoom-in duration-300">
                                                                                <div className="flex items-center gap-2 text-red-400 font-audiowide text-sm">
                                                                                    <AlertCircle size={16} />
                                                                                    <span>AUTHORIZATION REQUIRED</span>
                                                                                </div>
                                                                                <p className="text-gray-400 text-xs">Access token expired or invalidated. Security protocol requires re-authentication.</p>
                                                                                <button
                                                                                    onClick={() => { localStorage.clear(); window.location.href = '/login'; }}
                                                                                    className="self-start px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-lg text-xs font-orbitron tracking-wider transition-colors border border-red-500/20"
                                                                                >
                                                                                    RE-AUTHENTICATE SYSTEM
                                                                                </button>
                                                                            </div>
                                                                        );
                                                                    }

                                                                    // Success: render markdown content
                                                                    return (
                                                                        <div className="text-gray-400 text-sm leading-relaxed markdown-content">
                                                                            <ReactMarkdown
                                                                                remarkPlugins={[remarkGfm]}
                                                                                components={{
                                                                                    code({ node, inline, className, children, ...props }: any) {
                                                                                        return !inline ? (
                                                                                            <div className="relative group rounded-lg overflow-hidden my-2 border border-white/10 bg-[#151515]">
                                                                                                <pre className="p-3 overflow-x-auto text-xs">
                                                                                                    <code className={className} {...props}>
                                                                                                        {children}
                                                                                                    </code>
                                                                                                </pre>
                                                                                            </div>
                                                                                        ) : (
                                                                                            <code className="bg-white/10 px-1 py-0.5 rounded text-neon-purple font-mono text-xs" {...props}>
                                                                                                {children}
                                                                                            </code>
                                                                                        );
                                                                                    }
                                                                                }}
                                                                            >
                                                                                {response.content}
                                                                            </ReactMarkdown>
                                                                        </div>
                                                                    );
                                                                })()}
                                                            </div>
                                                        )
                                                    })}
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}

                            {/* Animated Typewriter Loading State */}
                            {isLoading && (
                                <div className="flex gap-6 items-start animate-in fade-in duration-300">
                                    <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 p-2 relative group">
                                        <div className="absolute inset-0 bg-neon-purple/20 rounded-full animate-ping opacity-50"></div>
                                        <img src="/assets/jarvis-sphere-hq.png" className="w-full h-full object-contain relative z-10" />
                                    </div>
                                    <div className="flex-1 pt-3">
                                        <div className="flex items-center gap-2 text-neon-purple font-audiowide tracking-widest text-sm mb-4">
                                            <Sparkles size={14} className="animate-spin-slow" />
                                            <span className="animate-pulse">JARVIS IS SYNTHESIZING...</span>
                                        </div>
                                        <div className="space-y-4 max-w-2xl">
                                            <div className="h-2 bg-gradient-to-r from-neon-purple/20 to-transparent rounded-full w-full animate-shimmer"></div>
                                            <div className="h-2 bg-gradient-to-r from-neon-purple/20 to-transparent rounded-full w-[80%] animate-shimmer" style={{ animationDelay: '100ms' }}></div>
                                            <div className="h-2 bg-gradient-to-r from-neon-purple/20 to-transparent rounded-full w-[60%] animate-shimmer" style={{ animationDelay: '200ms' }}></div>
                                        </div>
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>
                    )}
                </div>

                {/* Input Area - Command Console */}
                <div className="p-6 pt-2 bg-gradient-to-t from-black via-black/95 to-transparent sticky bottom-0 z-30">
                    <div className="max-w-4xl mx-auto relative group">
                        {/* Power-up Glow */}
                        <div className="absolute -inset-1 bg-gradient-to-r from-neon-purple via-cyan-500 to-neon-purple opacity-30 group-focus-within:opacity-100 blur-lg transition duration-700 rounded-2xl pointer-events-none animate-gradient-xy"></div>

                        <div className="relative flex items-end gap-3 bg-[#050505] rounded-2xl p-3 border border-white/10 shadow-2xl transition-all duration-300 group-focus-within:border-neon-purple/60 group-focus-within:bg-black/80 glass-premium ring-1 ring-transparent group-focus-within:ring-neon-purple/30">
                            {/* Tech accents */}
                            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-white/10 rounded-tl-lg group-focus-within:border-neon-purple/50 transition-colors"></div>
                            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-white/10 rounded-br-lg group-focus-within:border-neon-purple/50 transition-colors"></div>

                            <textarea
                                ref={textareaRef}
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder="Enter command sequence..."
                                disabled={isLoading}
                                className="w-full bg-transparent border-0 focus:ring-0 text-white placeholder-gray-600 p-4 min-h-[60px] max-h-[200px] resize-none scrollbar-hide text-lg font-mono focus:outline-none"
                                rows={1}
                            />

                            <button
                                onClick={handleSendMessage}
                                disabled={isLoading || !input.trim()}
                                className="p-4 mb-1 mr-1 rounded-xl bg-gradient-to-br from-neon-purple to-indigo-600 text-white disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:scale-105 active:scale-95 group/btn relative overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300 text-white"></div>
                                <Send size={22} fill="currentColor" className="relative z-10" />
                            </button>
                        </div>

                        <div className="flex justify-between items-center mt-3 px-2">
                            <div className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                                <span className="text-[10px] text-gray-500 font-orbitron tracking-widest uppercase">Console Ready</span>
                            </div>
                            <p className="text-[10px] text-gray-600 font-mono tracking-widest uppercase opacity-60">
                                SECURE CHANNEL
                            </p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
