import { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, Mic, Headphones } from 'lucide-react';
import { Textarea } from '@/shared/ui/textarea';
import { Theme } from '@/shared/lib/themes';

interface ChatInputProps {
    onSend: (message: string) => void;
    disabled?: boolean;
    theme: Theme;
    placeholder?: string;
}

export default function ChatInput({ onSend, disabled, theme, placeholder }: ChatInputProps) {
    const [message, setMessage] = useState('');
    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const [isListening, setIsListening] = useState(false);
    const [deepThinking, setDeepThinking] = useState(false);
    const [webSearch, setWebSearch] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    // Auto-resize textarea
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`;
        }
    }, [message]);

    const handleSubmit = () => {
        if (message.trim() && !disabled) {
            onSend(message);
            setMessage('');
            if (textareaRef.current) textareaRef.current.style.height = 'auto';
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSubmit();
        }
    };

    // Speech Recognition
    useEffect(() => {
        if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) return;

        const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';

        recognition.onresult = (event: any) => {
            const transcript = event.results[0][0].transcript;
            setMessage((prev) => prev + (prev ? ' ' : '') + transcript);
            setIsListening(false);
        };

        recognition.onerror = () => setIsListening(false);
        recognition.onend = () => setIsListening(false);

        if (isListening) {
            recognition.start();
        } else {
            recognition.stop();
        }

        return () => recognition.stop();
    }, [isListening]);

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        // Simple text reading for now
        const reader = new FileReader();
        reader.onload = (e) => {
            const text = e.target?.result;
            if (typeof text === 'string') {
                setMessage((prev) => prev + '\n[Attached File Content]:\n' + text + '\n');
            }
        };
        reader.readAsText(file);
    };

    const handleMicClick = () => {
        setIsListening(!isListening);
    };

    return (
        <div className="w-full mx-auto relative group">
            {/* Gradient Glow Effect */}
            <div className={`absolute -inset-0.5 bg-gradient-to-r from-neon-blue via-purple-500 to-pink-500 opacity-20 group-hover:opacity-60 blur transition duration-1000 ${theme.inputStyle === 'pill' ? 'rounded-[28px]' : 'rounded-xl'} pointer-events-none`}></div>

            {/* Dynamic Container based on inputStyle */}
            <div className={`
                relative transition-all duration-300
                ${theme.inputStyle === 'pill' ? 'rounded-[26px]' : 'rounded-xl'}
                ${theme.inputStyle === 'modern-pill' ? 'rounded-full' : ''}
                ${theme.inputBg} 
                border ${theme.inputBorder} shadow-2xl 
                focus-within:ring-1 focus-within:ring-white/10
                backdrop-blur-xl bg-black/60
            `}>
                {/* Textarea */}
                <Textarea
                    ref={textareaRef}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={isListening ? "Listening..." : placeholder || (
                        theme.id === 'anthropic' ? 'Talk to Claude...' :
                            theme.id === 'xai' ? 'Ask Grok anything...' :
                                theme.id === 'mistral' ? 'Ask Le Chat...' :
                                    theme.id === 'meta' ? 'Ask Meta AI...' :
                                        theme.id === 'deepseek' ? 'Message DeepSeek...' :
                                            'Message ALPHA AI...'
                    )}
                    className={`
                        min-h-[52px] max-h-[200px] w-full bg-transparent border-0 focus-visible:ring-0 resize-none 
                        py-4 ${theme.inputStyle === 'pill' ? 'px-12' : 'px-4'} 
                        ${theme.id === 'anthropic' ? 'pl-36' : 'pl-12'}
                        text-base ${theme.text} placeholder:text-gray-500 overflow-y-auto scrollbar-hide
                        ${theme.id === 'deepseek' ? 'pb-12' : ''} 
                    `}
                    disabled={disabled}
                    rows={1}
                />

                {/* DeepSeek Specific Controls */}
                {theme.id === 'deepseek' && (
                    <div className="absolute left-4 bottom-3 flex gap-3">
                        <button
                            onClick={() => setDeepThinking(!deepThinking)}
                            className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs transition-colors ${deepThinking ? 'bg-neon-blue/20 border-neon-blue text-neon-blue' : 'bg-white/5 border-white/5 text-gray-300 hover:bg-white/10'}`}
                        >
                            <div className={`w-2 h-2 rounded-full border ${deepThinking ? 'bg-neon-blue border-neon-blue' : 'border-gray-400'}`}></div>
                            Deep thinking
                        </button>
                        <button
                            onClick={() => setWebSearch(!webSearch)}
                            className={`flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs transition-colors ${webSearch ? 'bg-neon-green/20 border-neon-green text-neon-green' : 'bg-white/5 border-white/5 text-gray-300 hover:bg-white/10'}`}
                        >
                            <span className="text-[10px]">🌐</span>
                            Search
                        </button>
                    </div>
                )}

                {/* Left Icons (Attachment) */}
                <div className={`absolute left-4 ${theme.inputStyle === 'rectangle' ? 'bottom-3' : 'bottom-4'} flex items-center`}>
                    <input
                        type="file"
                        ref={fileInputRef}
                        className="hidden"
                        onChange={handleFileSelect}
                        accept=".txt,.md,.js,.ts,.tsx,.json" // Limit to text files for now
                    />
                    <button
                        onClick={() => fileInputRef.current?.click()}
                        className="p-1 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                        title="Attach file"
                    >
                        <Paperclip size={20} />
                    </button>
                    {/* Claude Style often has more tools here */}
                    {theme.id === 'anthropic' && (
                        <div className="hidden"></div>
                    )}
                </div>

                {/* Right Icons (Send, Voice) */}
                <div className={`absolute right-4 ${theme.inputStyle === 'rectangle' ? 'bottom-3' : 'bottom-3'} flex items-center gap-2`}>
                    {/* Gemini has a microphone icon always visible usually */}
                    {(theme.id === 'google' || !message.trim()) && (
                        <button
                            onClick={handleMicClick}
                            className={`p-2 rounded-full transition-colors ${isListening ? 'text-red-500 bg-red-500/10 animate-pulse' : 'text-gray-400 hover:text-white hover:bg-white/10'}`}
                            title="Voice Input"
                        >
                            <Mic size={20} />
                        </button>
                    )}

                    {message.trim() ? (
                        <button
                            onClick={handleSubmit}
                            disabled={disabled}
                            className={`
                                p-1.5 rounded-lg transition-all duration-200
                                ${theme.buttonVariant === 'white' ? 'bg-white text-black' :
                                    theme.buttonVariant === 'orange' ? 'bg-[#d97757] text-white' :
                                        theme.buttonVariant === 'blue' ? 'bg-[#4dabf7] text-black' : 'bg-neon-green text-black'}
                                ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:opacity-90 shadow-md'}
                            `}
                        >
                            <Send size={18} fill="currentColor" />
                        </button>
                    ) : (
                        <button
                            onClick={handleMicClick}
                            className={`p-2 rounded-full transition-colors ${isListening ? 'text-red-500 bg-red-500/10 animate-pulse' : 'text-gray-400 hover:text-white hover:bg-white/10'}`}
                        >
                            <Headphones size={24} />
                        </button>
                    )}
                </div>
            </div>
            <p className="text-center text-xs text-gray-500 mt-2 font-sans opacity-60">
                ALPHA AI can make mistakes. Check important info.
            </p>
        </div>
    );
}
