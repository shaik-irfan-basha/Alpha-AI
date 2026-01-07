import { useNavigate } from 'react-router-dom';
import { useEffect, useState, useRef, useMemo } from 'react';
import { Brain, Zap, Sparkles, MessageSquare, Star, Bot, Mic, ArrowRight, ChevronRight, Activity, Cpu, Image, Code, Lightbulb, Rocket, Crown, Gift, Heart, Award, Flame, Command, Layers, Shield, Eye, Wand2, Globe2, Server, Fingerprint, Search, Keyboard, X } from 'lucide-react';
import ParticleBackground from '@/shared/components/ParticleBackground';
import Header from '@/shared/components/Header';
import { llmModels } from '@/shared/lib/models';
import { useAuth } from '@/contexts/AuthContext';
import LoadingSpinner from '@/shared/components/LoadingSpinner';

// Animated Counter Component
const AnimatedCounter = ({ value, suffix = '', duration = 2000 }: { value: string; suffix?: string; duration?: number }) => {
    const [displayValue, setDisplayValue] = useState('0');
    const numericValue = parseInt(value.replace(/[^0-9]/g, '')) || 0;
    const isNumeric = !isNaN(parseInt(value));

    useEffect(() => {
        if (!isNumeric) {
            setDisplayValue(value);
            return;
        }

        let startTime: number;
        const animate = (currentTime: number) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            setDisplayValue(Math.floor(numericValue * easeOut).toString());
            if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
    }, [value, duration, isNumeric]);

    return (
        <span>{displayValue}{suffix}</span>
    );
};

// Floating Orb Component
const FloatingOrb = ({ size, color, delay, position }: { size: number, color: string, delay: number, position: { top: string, left: string } }) => (
    <div
        className="absolute rounded-full mix-blend-screen filter blur-[100px] animate-pulse-slow"
        style={{
            width: size,
            height: size,
            background: color,
            top: position.top,
            left: position.left,
            animationDelay: `${delay}s`,
            opacity: 0.4,
            pointerEvents: 'none',
        }}
    />
);

export default function Dashboard() {
    const navigate = useNavigate();
    const { user, loading } = useAuth();
    const [currentTime, setCurrentTime] = useState(new Date());
    const [activeModelIndex, setActiveModelIndex] = useState(0);
    const [hoveredModel, setHoveredModel] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [showShortcuts, setShowShortcuts] = useState(false);
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    const searchRef = useRef<HTMLInputElement>(null);
    const heroRef = useRef<HTMLDivElement>(null);

    const filteredModels = useMemo(() => {
        if (!searchQuery) return llmModels;
        return llmModels.filter(m =>
            m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            m.provider.toLowerCase().includes(searchQuery.toLowerCase()) ||
            m.description.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [searchQuery]);

    // Keyboard shortcuts
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === '/' && !e.metaKey && !e.ctrlKey) {
                e.preventDefault();
                searchRef.current?.focus();
            } else if (e.key === 'j' || e.key === 'J') {
                navigate('/jarvis');
            } else if (e.key === '?' && e.shiftKey) {
                setShowShortcuts(prev => !prev);
            } else if (e.key === 'Escape') {
                setSearchQuery('');
                searchRef.current?.blur();
                setShowShortcuts(false);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [navigate]);

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        const timer = setInterval(() => {
            setActiveModelIndex((prev) => (prev + 1) % llmModels.length);
        }, 4000);
        return () => clearInterval(timer);
    }, []);

    // Parallax mouse effect
    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            if (heroRef.current) {
                const rect = heroRef.current.getBoundingClientRect();
                setMousePosition({
                    x: (e.clientX - rect.left - rect.width / 2) / 50,
                    y: (e.clientY - rect.top - rect.height / 2) / 50,
                });
            }
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    if (loading) return <div className="min-h-screen bg-black flex items-center justify-center"><LoadingSpinner /></div>;

    // Get username - show "Commander" for guests
    const userName = user
        ? (user.user_metadata?.full_name?.split(' ')[0] ||
            user.user_metadata?.display_name ||
            user.email?.split('@')[0] ||
            'Commander')
        : 'Commander';

    const greeting = currentTime.getHours() < 12 ? 'Good Morning' :
        currentTime.getHours() < 18 ? 'Good Afternoon' : 'Good Evening';

    const featuredModel = llmModels[activeModelIndex];

    const capabilities = [
        { icon: MessageSquare, title: 'Natural Chat', desc: 'Human-like conversations with context awareness', color: 'from-blue-500 to-cyan-500', glow: 'blue' },
        { icon: Code, title: 'Code Mastery', desc: 'Write, debug, and optimize any codebase', color: 'from-emerald-500 to-green-500', glow: 'green' },
        { icon: Lightbulb, title: 'Deep Reasoning', desc: 'Complex analysis and problem solving', color: 'from-yellow-500 to-amber-500', glow: 'yellow' },
        { icon: Eye, title: 'Vision AI', desc: 'Understand and analyze images instantly', color: 'from-purple-500 to-violet-500', glow: 'purple' },
        { icon: Mic, title: 'Voice Control', desc: 'Speak naturally with instant response', color: 'from-pink-500 to-rose-500', glow: 'pink' },
        { icon: Brain, title: 'Multi-AI Fusion', desc: 'Synthesize insights from all models', color: 'from-cyan-500 to-teal-500', glow: 'cyan' },
    ];

    const stats = [
        { icon: Bot, label: 'Active Models', value: '12', suffix: '+', sublabel: 'Ready for deployment', gradient: 'from-purple-500 to-indigo-500' },
        { icon: Zap, label: 'Response Time', value: '45', suffix: 'ms', sublabel: 'Ultra-low latency', gradient: 'from-amber-500 to-orange-600' },
        { icon: MessageSquare, label: 'Context Window', value: '2', suffix: 'M+', sublabel: 'Across all models', gradient: 'from-emerald-500 to-teal-500' },
        { icon: Star, label: 'Neural Accuracy', value: '99', suffix: '%', sublabel: 'Enterprise grade', gradient: 'from-pink-500 to-rose-500' },
    ];

    const modelGradients: Record<string, any> = {
        'gpt': { bg: 'from-green-500/20 to-emerald-600/10', border: 'border-green-500/50', text: 'text-green-400', glow: 'shadow-green-500/30' },
        'claude': { bg: 'from-orange-500/20 to-amber-600/10', border: 'border-orange-500/50', text: 'text-orange-400', glow: 'shadow-orange-500/30' },
        'gemini': { bg: 'from-blue-500/20 to-cyan-600/10', border: 'border-blue-500/50', text: 'text-blue-400', glow: 'shadow-blue-500/30' },
        'llama': { bg: 'from-indigo-500/20 to-violet-600/10', border: 'border-indigo-500/50', text: 'text-indigo-400', glow: 'shadow-indigo-500/30' },
        'mistral': { bg: 'from-yellow-500/20 to-amber-600/10', border: 'border-yellow-500/50', text: 'text-yellow-400', glow: 'shadow-yellow-500/30' },
        'deepseek': { bg: 'from-blue-600/20 to-indigo-600/10', border: 'border-blue-600/50', text: 'text-blue-400', glow: 'shadow-blue-600/30' },
        'grok': { bg: 'from-gray-100/10 to-gray-500/10', border: 'border-white/50', text: 'text-white', glow: 'shadow-white/30' },
        'qwen': { bg: 'from-purple-500/20 to-violet-600/10', border: 'border-purple-500/50', text: 'text-purple-400', glow: 'shadow-purple-500/30' },
        'yi': { bg: 'from-cyan-500/20 to-teal-600/10', border: 'border-cyan-500/50', text: 'text-cyan-400', glow: 'shadow-cyan-500/30' },
        'minimax': { bg: 'from-teal-500/20 to-emerald-600/10', border: 'border-teal-500/50', text: 'text-teal-400', glow: 'shadow-teal-500/30' }
    };

    return (
        <div className="min-h-screen bg-[#030303] text-white relative overflow-hidden cursor-glow-container selection:bg-neon-purple/30">
            <ParticleBackground />
            <Header />

            {/* EXTREME FUTURISTIC BACKGROUND LAYERS */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden z-[2]">
                {/* Cyber Grid Floor */}
                <div className="absolute inset-0 opacity-20" style={{
                    backgroundImage: `linear-gradient(90deg, rgba(6,182,212,0.05) 1px, transparent 1px), linear-gradient(rgba(6,182,212,0.05) 1px, transparent 1px)`,
                    backgroundSize: '40px 40px',
                    transform: 'perspective(1000px) rotateX(60deg) translateY(100px)',
                    transformOrigin: 'center bottom'
                }} />

                {/* Scan Lines Overlay */}
                <div className="absolute inset-0 z-[100] opacity-10 pointer-events-none" style={{
                    backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,255,0.03) 2px, rgba(0,255,255,0.03) 4px)',
                    animation: 'scan-down 8s linear infinite'
                }} />

                {/* Digital Noise Texture */}
                <div className="absolute inset-0 z-[99] opacity-5 mix-blend-overlay pointer-events-none" style={{
                    backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.8\' numOctaves=\'3\' /%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\' /%3E%3C/svg%3E")',
                }} />

                {/* Aurora gradients */}
                <div className="absolute inset-0 aurora-bg opacity-60" />

                {/* Floating orbs with parallax */}
                <div
                    className="absolute inset-0 transition-transform duration-300 ease-out"
                    style={{ transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)` }}
                >
                    <FloatingOrb size={800} color="radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%)" delay={0} position={{ top: '-20%', left: '-10%' }} />
                    <FloatingOrb size={900} color="radial-gradient(circle, rgba(6, 182, 212, 0.1) 0%, transparent 70%)" delay={2} position={{ top: '40%', left: '60%' }} />
                    <FloatingOrb size={600} color="radial-gradient(circle, rgba(236, 72, 153, 0.15) 0%, transparent 70%)" delay={4} position={{ top: '10%', left: '80%' }} />
                </div>
            </div>

            {/* HOLOGRAPHIC HUD OVERLAY */}
            <div className="fixed inset-0 pointer-events-none z-50 select-none">
                {/* Corner Brackets */}
                <div className="absolute top-6 left-6 w-16 h-16 border-t-2 border-l-2 border-cyan-500/30 rounded-tl-lg" />
                <div className="absolute top-6 right-6 w-16 h-16 border-t-2 border-r-2 border-cyan-500/30 rounded-tr-lg" />
                <div className="absolute bottom-6 left-6 w-16 h-16 border-b-2 border-l-2 border-cyan-500/30 rounded-bl-lg" />
                <div className="absolute bottom-6 right-6 w-16 h-16 border-b-2 border-r-2 border-cyan-500/30 rounded-br-lg" />

                {/* Scanning Line */}
                <div className="absolute inset-x-0 h-px bg-cyan-500/10 animate-scan-fast top-0" style={{ animationDuration: '3s' }} />

                {/* System Status Indicators */}

            </div>

            <main className="relative z-10 pt-24 pb-20 px-4 md:px-8" ref={heroRef}>
                {/* ═══════════════════ HERO SECTION ═══════════════════ */}
                <section className="max-w-7xl mx-auto mb-16 relative">
                    {/* Decorative Rotating Rings */}
                    <div className="absolute top-0 right-0 w-[400px] h-[400px] border border-white/5 rounded-full orbital-ring pointer-events-none -z-10" />
                    <div className="absolute bottom-0 left-0 w-[600px] h-[600px] border border-white/5 rounded-full orbital-ring pointer-events-none -z-10" style={{ animationDirection: 'reverse', animationDuration: '30s' }} />

                    {/* HOLOGRAPHIC HUD HEADER */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16 animate-in slide-in-from-top-4 fade-in duration-700">
                        {[
                            { label: 'NEURAL LOAD', val: '42%', color: 'text-purple-400', border: 'border-purple-500/30' },
                            { label: 'UPLINK STATUS', val: 'STABLE', color: 'text-green-400', border: 'border-green-500/30' },
                            { label: 'AVAILABLE CORES', val: '10/10', color: 'text-cyan-400', border: 'border-cyan-500/30' },
                            { label: 'DATA LATENCY', val: '12ms', color: 'text-pink-400', border: 'border-pink-500/30' }
                        ].map((stat, i) => (
                            <div key={i} className={`glass-premium p-4 rounded-2xl flex flex-col items-center justify-center relative overflow-hidden group hover:scale-105 transition-transform duration-300 ${stat.border}`}>
                                <div className={`absolute inset-0 bg-gradient-to-b from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                                <div className="text-[10px] text-gray-500 font-mono tracking-widest mb-2 font-bold">{stat.label}</div>
                                <div className={`text-3xl font-black font-mono ${stat.color} glow-text shadow-current drop-shadow-lg`}>{stat.val}</div>
                                {/* Animated bar */}
                                <div className="absolute bottom-0 left-0 h-1 bg-white/10 w-full" />
                                <div className={`absolute bottom-0 left-0 h-1 w-1/2 animate-loading-bar ${stat.color.replace('text', 'bg')}`} />
                            </div>
                        ))}
                    </div>

                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        {/* Left: Welcome Content */}
                        <div className="text-center lg:text-left space-y-8 relative">
                            {/* Decorative hex grid behind text */}
                            <div className="absolute -top-20 -left-20 w-64 h-64 bg-[url('/assets/hex-pattern.svg')] opacity-10 animate-spin-slow pointer-events-none"></div>

                            {/* Status Badge */}
                            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full glass-premium electric-border relative z-10 w-fit mx-auto lg:mx-0">
                                <span className="relative flex h-3 w-3">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500 shadow-lg shadow-green-500/50"></span>
                                </span>
                                <span className="text-sm text-green-400 font-bold tracking-widest uppercase">Neural Core Online</span>
                                <div className="h-5 w-px bg-white/20"></div>
                                <span className="text-sm text-white/60 font-mono">{currentTime.toLocaleTimeString()}</span>
                            </div>

                            {/* Main Greeting */}
                            <div className="space-y-4">
                                <h1 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black leading-[0.95] tracking-tight relative z-20">
                                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-gray-600 font-light text-3xl md:text-4xl mb-3 font-mono tracking-widest uppercase">
                                        {greeting} //
                                    </span>
                                    <span className="gradient-text-animated relative inline-block">
                                        {userName}
                                        {/* Glitch clones */}
                                        <span className="absolute top-0 left-0 -ml-[2px] text-cyan-500 mix-blend-screen opacity-50 animate-glitch-1 hidden group-hover:block">{userName}</span>
                                        <span className="absolute top-0 left-0 ml-[2px] text-pink-500 mix-blend-screen opacity-50 animate-glitch-2 hidden group-hover:block">{userName}</span>
                                    </span>
                                </h1>
                                <div className="h-1.5 w-32 lg:w-48 bg-gradient-to-r from-purple-500 via-pink-500 to-cyan-500 rounded-full mx-auto lg:mx-0 shadow-[0_0_20px_rgba(168,85,247,0.5)] animate-pulse" />
                            </div>

                            {/* Subtitle */}
                            <p className="text-xl md:text-2xl text-gray-400 max-w-xl leading-relaxed">
                                Command <span className="text-white font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">10 frontier AI models</span> from your unified neural hub.
                            </p>

                            {/* Feature chips */}
                            <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
                                {[
                                    { icon: Mic, label: 'Voice Powered' },
                                    { icon: Zap, label: 'Instant Response' },
                                    { icon: Shield, label: 'Enterprise Secure' },
                                ].map((chip, i) => (
                                    <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl">
                                        <chip.icon size={14} className="text-purple-400" />
                                        <span className="text-sm text-gray-300">{chip.label}</span>
                                    </div>
                                ))}
                            </div>

                            {/* CTA Button */}
                            <div className="flex justify-center lg:justify-start pt-4">
                                <button
                                    onClick={() => navigate('/jarvis')}
                                    className="group relative flex items-center gap-4 px-10 py-5 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 bg-[length:200%_100%] text-white font-bold text-xl shadow-2xl shadow-purple-500/40 hover:shadow-purple-500/60 transition-all duration-500 hover:scale-105 overflow-hidden shine-sweep"
                                    style={{ backgroundPosition: '0% 0%' }}
                                    onMouseEnter={(e) => (e.currentTarget.style.backgroundPosition = '100% 0%')}
                                    onMouseLeave={(e) => (e.currentTarget.style.backgroundPosition = '0% 0%')}
                                >
                                    <Brain size={26} className="relative z-10" />
                                    <span className="relative z-10">Launch JARVIS</span>
                                    <ArrowRight size={24} className="relative z-10 group-hover:translate-x-2 transition-transform duration-300" />
                                </button>
                            </div>
                        </div>

                        {/* Right: Featured Model Showcase */}
                        <div className="relative perspective-deep">
                            {/* Orbital rings */}
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                <div className="absolute w-[110%] h-[110%] border border-purple-500/10 rounded-full orbital-ring" style={{ animationDuration: '30s' }} />
                                <div className="absolute w-[130%] h-[130%] border border-pink-500/10 rounded-full orbital-ring" style={{ animationDuration: '40s', animationDirection: 'reverse' }} />
                                <div className="absolute w-[150%] h-[150%] border border-cyan-500/10 rounded-full orbital-ring" style={{ animationDuration: '50s' }} />
                            </div>

                            {/* Main Card */}
                            <div className="relative card-3d glass-ultra holographic-overlay rounded-[2.5rem] p-10 shadow-2xl">
                                {/* Header */}
                                <div className="flex items-center justify-between mb-10">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 rounded-xl bg-gradient-to-r from-yellow-500/20 to-amber-500/20 border border-yellow-500/30">
                                            <Crown size={20} className="text-yellow-500" />
                                        </div>
                                        <span className="text-sm font-bold text-gray-300 uppercase tracking-[0.2em]">Featured AI</span>
                                    </div>
                                    <div className="flex gap-2">
                                        {llmModels.slice(0, 5).map((_, i) => (
                                            <div
                                                key={i}
                                                className={`h-2 rounded-full transition-all duration-500 ${i === activeModelIndex % 5 ? 'bg-gradient-to-r from-purple-500 to-pink-500 w-8' : 'bg-white/20 w-2'}`}
                                            />
                                        ))}
                                    </div>
                                </div>

                                {/* Model Display */}
                                <div className="flex items-center gap-8 mb-8">
                                    <div className="relative group">
                                        <div className="absolute inset-0 bg-gradient-to-br from-purple-500 to-pink-500 blur-2xl opacity-50 group-hover:opacity-80 transition-opacity scale-110" />
                                        <div className="relative w-28 h-28 bg-white rounded-3xl p-5 shadow-2xl group-hover:scale-110 transition-transform duration-500 overflow-hidden">
                                            <img src={featuredModel.image} alt={featuredModel.name} className="w-full h-full object-contain" />
                                        </div>
                                        {/* Pulse ring */}
                                        <div className="absolute inset-0 rounded-3xl border-2 border-purple-500/50 animate-ping" style={{ animationDuration: '2s' }} />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-4xl font-black text-white mb-2 glow-text-subtle">{featuredModel.name}</h3>
                                        <div className="flex items-center gap-3">
                                            <span className="text-gray-400 text-lg">{featuredModel.provider}</span>
                                            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/20 border border-green-500/30">
                                                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                                <span className="text-green-400 text-sm font-semibold">Online</span>
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                <p className="text-gray-400 text-lg mb-8 line-clamp-2 leading-relaxed">{featuredModel.description}</p>

                                {/* Action Button */}
                                <button
                                    onClick={() => navigate(featuredModel.route)}
                                    className="w-full py-5 rounded-2xl bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-purple-500/20 border border-purple-500/30 text-white font-bold text-lg hover:from-purple-500/30 hover:via-pink-500/30 hover:to-purple-500/30 hover:border-purple-400/50 transition-all flex items-center justify-center gap-4 group shine-sweep"
                                >
                                    <Rocket size={22} className="group-hover:rotate-12 transition-transform" />
                                    Start Conversation
                                    <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ═══════════════════ CAPABILITIES SECTION ═══════════════════ */}
                <section className="max-w-7xl mx-auto mb-20">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent">Limitless Capabilities</span>
                        </h2>
                        <p className="text-gray-500 max-w-2xl mx-auto">Every tool you need to harness the power of artificial intelligence</p>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 stagger-fade-in">
                        {capabilities.map((cap, idx) => (
                            <div
                                key={idx}
                                className="group relative p-6 md:p-8 rounded-3xl glass-premium hover:bg-white/[0.08] transition-all duration-500 cursor-default overflow-hidden card-3d"
                            >
                                {/* Glow effect */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${cap.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-3xl`} />

                                {/* Icon */}
                                <div className={`relative inline-flex p-4 rounded-2xl bg-gradient-to-br ${cap.color} mb-5 group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                                    <cap.icon size={28} className="text-white" />
                                </div>

                                <h3 className="text-xl font-bold mb-2 text-white group-hover:text-white transition-colors">{cap.title}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed group-hover:text-gray-400 transition-colors">{cap.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ═══════════════════ STATS SECTION ═══════════════════ */}
                <section className="max-w-7xl mx-auto mb-20">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 stagger-fade-in">
                        {stats.map((stat, idx) => (
                            <div
                                key={idx}
                                className="group relative p-6 md:p-8 rounded-3xl glass-premium overflow-hidden card-3d text-center"
                            >
                                {/* Background glow */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-20 transition-opacity duration-500`} />

                                {/* Icon */}
                                <div className={`relative inline-flex p-4 rounded-2xl bg-gradient-to-br ${stat.gradient} mb-4 group-hover:scale-110 transition-transform duration-500 shadow-lg`}>
                                    <stat.icon size={24} className="text-white" />
                                </div>

                                {/* Value */}
                                <div className="text-4xl md:text-5xl font-black mb-2">
                                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                                </div>

                                <div className="text-white font-semibold mb-1">{stat.label}</div>
                                <div className="text-gray-500 text-sm">{stat.sublabel}</div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ═══════════════════ ALL MODELS GRID ═══════════════════ */}
                <section className="max-w-7xl mx-auto mb-20">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold mb-2">
                                <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">AI Arsenal</span>
                            </h2>
                            <p className="text-gray-500">Select your weapon of choice</p>
                        </div>
                        <div className="flex items-center gap-3">
                            {/* Search Bar */}
                            <div className="relative">
                                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                                <input
                                    ref={searchRef}
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    placeholder="Search models... (press /)"
                                    className="pl-10 pr-8 py-2.5 w-64 rounded-full bg-white/5 border border-white/10 text-white placeholder:text-gray-500 focus:border-purple-500/50 focus:outline-none transition-all"
                                />
                                {searchQuery && (
                                    <button
                                        onClick={() => setSearchQuery('')}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white"
                                    >
                                        <X size={14} />
                                    </button>
                                )}
                            </div>
                            {/* Shortcuts hint */}
                            <button
                                onClick={() => setShowShortcuts(true)}
                                className="hidden md:flex items-center gap-2 px-4 py-2.5 rounded-full glass-premium hover:bg-white/10 transition-colors"
                                title="Keyboard Shortcuts (Shift+?)"
                            >
                                <Keyboard size={16} className="text-gray-400" />
                            </button>
                            <div className="flex items-center gap-3 px-5 py-2.5 rounded-full glass-premium">
                                <div className="relative">
                                    <div className="absolute inset-0 bg-green-500 blur-sm animate-pulse"></div>
                                    <Activity size={16} className="text-green-500 relative z-10" />
                                </div>
                                <span className="text-sm text-green-400 font-semibold font-mono tracking-wider">SYSTEM ONLINE</span>
                            </div>
                        </div>
                    </div>

                    {/* No results message */}
                    {filteredModels.length === 0 && (
                        <div className="text-center py-12">
                            <Search size={48} className="mx-auto text-gray-600 mb-4" />
                            <p className="text-gray-400 text-lg">No models found for "{searchQuery}"</p>
                            <button onClick={() => setSearchQuery('')} className="mt-4 text-purple-400 hover:text-purple-300">Clear search</button>
                        </div>
                    )}

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-5 stagger-fade-in">
                        {filteredModels.map((model, idx) => {
                            const modelKey = model.id.toLowerCase();
                            const gradient = modelGradients[modelKey] || modelGradients['gpt'];
                            const isHovered = hoveredModel === model.id;

                            return (
                                <button
                                    key={model.id}
                                    onClick={() => navigate(`/chat/${model.id}`)}
                                    onMouseEnter={() => setHoveredModel(model.id)}
                                    onMouseLeave={() => setHoveredModel(null)}
                                    className={`group relative p-6 rounded-3xl bg-gradient-to-br ${gradient.bg} backdrop-blur-xl border ${isHovered ? gradient.border : 'border-white/5'} transition-all duration-300 text-left overflow-hidden card-3d ${isHovered ? gradient.glow + ' shadow-2xl scale-[1.02]' : 'scale-100'} z-10 hover:z-20`}
                                    style={{
                                        transform: isHovered ? 'perspective(1000px) rotateX(5deg) rotateY(-5deg) scale(1.05)' : 'perspective(1000px) rotateX(0) rotateY(0) scale(1)',
                                    }}
                                >
                                    {/* Advanced Scanner Beam */}
                                    <div className="absolute inset-0 overflow-hidden rounded-3xl pointer-events-none">
                                        <div className="absolute top-0 bottom-0 w-[50px] bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-[-20deg] -translate-x-[200%] group-hover:animate-shine z-20" />
                                    </div>

                                    {/* Content */}
                                    <div className="relative z-10">
                                        <div className={`w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl p-3 mb-4 transition-all duration-500 shadow-xl border border-white/10 ${isHovered ? 'scale-110 rotate-6 bg-white/20' : ''}`}>
                                            <img
                                                src={model.image}
                                                alt={model.name}
                                                className="w-full h-full object-contain mix-blend-screen opacity-90"
                                                style={{ maskImage: 'radial-gradient(circle, black 70%, transparent 100%)', WebkitMaskImage: 'radial-gradient(circle, black 70%, transparent 100%)' }}
                                            />
                                        </div>
                                        <div className={`font-bold text-xl mb-1 transition-all duration-300 font-orbitron tracking-wide ${isHovered ? gradient.text + ' tracking-widest' : 'text-white'}`}>
                                            {model.name}
                                        </div>
                                        <div className="flex justify-between items-center">
                                            <div className="text-xs text-gray-400 font-mono uppercase tracking-wider">{model.provider}</div>
                                            {/* Fake Latency Indicator */}
                                            <div className="flex items-center gap-1.5">
                                                <div className={`w-1.5 h-1.5 rounded-full ${isHovered ? 'bg-green-400 animate-ping' : 'bg-green-500/50'}`}></div>
                                                <span className={`text-[10px] font-mono transition-colors ${isHovered ? 'text-green-400' : 'text-gray-600'}`}>12ms</span>
                                            </div>
                                        </div>

                                        {/* Mini Sparkline Decoration */}
                                        <div className="mt-4 flex items-end gap-0.5 h-6 opacity-30">
                                            {[40, 70, 45, 90, 60, 80, 50, 95, 30, 60].map((h, i) => (
                                                <div key={i} className={`flex-1 rounded-t-sm transition-all duration-300 ${isHovered ? gradient.text.replace('text', 'bg') : 'bg-gray-500'}`} style={{ height: `${isHovered ? h : h * 0.7}%` }} />
                                            ))}
                                        </div>
                                    </div>

                                    {/* Arrow indicator */}
                                    <div className={`absolute top-4 right-4 transition-all duration-500 ${isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'}`}>
                                        <ChevronRight size={20} className={gradient.text} />
                                    </div>
                                </button>
                            );
                        })}
                    </div>
                </section>

                {/* ═══════════════════ BOTTOM CTA ═══════════════════ */}
                <section className="max-w-5xl mx-auto">
                    <div className="relative rounded-[2.5rem] overflow-hidden electric-border">
                        <div className="relative p-10 md:p-16 bg-gradient-to-br from-purple-900/30 via-black/50 to-pink-900/30 backdrop-blur-xl text-center">
                            {/* Background effects */}
                            <div className="absolute inset-0 aurora-bg opacity-30" />
                            <div className="absolute inset-0 holographic-overlay" />

                            {/* Content */}
                            <div className="relative z-10">
                                <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-yellow-500/10 border border-yellow-500/30 mb-8">
                                    <Award size={18} className="text-yellow-500" />
                                    <span className="text-sm text-yellow-400 font-bold uppercase tracking-wider">Premium Experience</span>
                                </div>

                                <h3 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6">
                                    <span className="gradient-text-animated">Ready to Dominate?</span>
                                </h3>

                                <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
                                    Experience the full power of 10 AI models, voice commands, and JARVIS synthesis — <span className="text-white font-semibold">completely free forever</span>.
                                </p>

                                <button
                                    onClick={() => navigate('/jarvis')}
                                    className="inline-flex items-center gap-4 px-12 py-6 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 text-white font-bold text-xl shadow-2xl shadow-purple-500/40 hover:shadow-purple-500/60 hover:scale-105 transition-all duration-500 shine-sweep"
                                >
                                    <Flame size={26} className="animate-pulse" />
                                    Begin Your Journey
                                    <ArrowRight size={24} />
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            {/* Keyboard Shortcuts Modal */}
            {
                showShortcuts && (
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowShortcuts(false)}>
                        <div className="bg-gray-900/95 border border-white/10 rounded-2xl p-6 max-w-md w-full" onClick={e => e.stopPropagation()}>
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                                    <Keyboard size={20} className="text-purple-400" />
                                    Keyboard Shortcuts
                                </h3>
                                <button onClick={() => setShowShortcuts(false)} className="text-gray-400 hover:text-white">
                                    <X size={20} />
                                </button>
                            </div>
                            <div className="space-y-3">
                                {[
                                    { key: '/', desc: 'Focus search' },
                                    { key: 'J', desc: 'Open JARVIS' },
                                    { key: 'Esc', desc: 'Clear search / Close modal' },
                                    { key: 'Shift + ?', desc: 'Toggle shortcuts' },
                                ].map((shortcut, i) => (
                                    <div key={i} className="flex items-center justify-between py-2 border-b border-white/5">
                                        <span className="text-gray-300">{shortcut.desc}</span>
                                        <kbd className="px-3 py-1 rounded bg-white/10 text-gray-300 font-mono text-sm">{shortcut.key}</kbd>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )
            }
        </div >
    );
}
