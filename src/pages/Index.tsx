
import { useNavigate } from 'react-router-dom';
import { useEffect, useState, useRef } from 'react';
import Header from '@/shared/components/Header';
import ParticleBackground from '@/shared/components/ParticleBackground';
import NeonButton from '@/shared/components/NeonButton';
import { Zap, Shield, Cpu, Layers, User, Sparkles, ArrowRight, Github, Linkedin, Mail, Heart, Star, Rocket, Globe, Lock, Infinity, ChevronRight, Command, Wand2, MessageSquare } from 'lucide-react';
import { llmModels } from '@/shared/lib/models';

// Animated Counter Component
const AnimatedCounter = ({ end, suffix = '' }: { end: number; suffix?: string }) => {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    let start = 0;
                    const duration = 2000;
                    const startTime = performance.now();

                    const animate = (currentTime: number) => {
                        const elapsed = currentTime - startTime;
                        const progress = Math.min(elapsed / duration, 1);
                        const easeOut = 1 - Math.pow(1 - progress, 3);
                        setCount(Math.floor(end * easeOut));
                        if (progress < 1) requestAnimationFrame(animate);
                    };
                    requestAnimationFrame(animate);
                }
            },
            { threshold: 0.5 }
        );

        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [end]);

    return <div ref={ref} className="counter-glow">{count}{suffix}</div>;
};

export default function Index() {
    const navigate = useNavigate();
    const [hoveredModel, setHoveredModel] = useState<string | null>(null);

    const features = [
        { icon: Layers, title: "Unified Intelligence", desc: "Access all top 10 LLMs in one place without switching accounts or managing multiple subscriptions.", gradient: 'from-purple-500 to-violet-600' },
        { icon: Command, title: "JARVIS Superchat", desc: "Interact with all models simultaneously for a combined super-response powered by neural synthesis.", gradient: 'from-pink-500 to-rose-600' },
        { icon: Zap, title: "Lightning Fast", desc: "Optimized for speed with direct API integrations, edge computing, and ultra-low latency.", gradient: 'from-yellow-500 to-amber-600' },
        { icon: Shield, title: "Enterprise Security", desc: "Your data is protected with military-grade encryption and zero-knowledge architecture.", gradient: 'from-cyan-500 to-teal-600' },
        { icon: Wand2, title: "Multi-Model Power", desc: "Leverage the unique strengths of each AI model for specialized tasks and workflows.", gradient: 'from-blue-500 to-indigo-600' },
        { icon: Heart, title: "Forever Free", desc: "No subscriptions, no hidden fees, no credit card required. Pure intelligence for everyone.", gradient: 'from-green-500 to-emerald-600' },
    ];

    const stats = [
        { value: 10, label: 'AI Models', suffix: '', icon: Cpu },
        { value: 100, label: 'Uptime', suffix: '%', icon: Shield },
        { value: 0, label: 'Cost', suffix: '$', icon: Heart },
        { value: 999, label: 'Unlimited', suffix: '+', icon: Infinity },
    ];

    const modelGradients: Record<string, string> = {
        'gpt': 'hover:border-emerald-500/50 hover:shadow-emerald-500/20',
        'claude': 'hover:border-orange-500/50 hover:shadow-orange-500/20',
        'gemini': 'hover:border-blue-500/50 hover:shadow-blue-500/20',
        'llama': 'hover:border-purple-500/50 hover:shadow-purple-500/20',
        'deepseek': 'hover:border-cyan-500/50 hover:shadow-cyan-500/20',
        'grok': 'hover:border-gray-400/50 hover:shadow-gray-400/20',
        'mistral': 'hover:border-amber-500/50 hover:shadow-amber-500/20',
        'qwen': 'hover:border-pink-500/50 hover:shadow-pink-500/20',
        'yi': 'hover:border-indigo-500/50 hover:shadow-indigo-500/20',
        'minimax': 'hover:border-teal-500/50 hover:shadow-teal-500/20',
    };

    return (
        <div className="min-h-screen relative bg-black overflow-x-hidden selection:bg-neon-green/30 selection:text-white font-sans cursor-glow-container">
            <ParticleBackground />

            {/* EXTREME FUTURISTIC BACKGROUND LAYERS */}
            {/* Cyber Grid Floor */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" style={{
                backgroundImage: `
                    linear-gradient(90deg, rgba(6,182,212,0.03) 1px, transparent 1px),
                    linear-gradient(rgba(6,182,212,0.03) 1px, transparent 1px)
                `,
                backgroundSize: '50px 50px',
                transform: 'perspective(1000px) rotateX(60deg) translateZ(-200px)',
                transformOrigin: 'center bottom'
            }} />

            {/* Scan Lines Overlay */}
            <div className="fixed inset-0 pointer-events-none z-[100] opacity-10" style={{
                backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,255,0.03) 2px, rgba(0,255,255,0.03) 4px)',
                animation: 'scan 8s linear infinite'
            }} />

            {/* Digital Noise Texture */}
            <div className="fixed inset-0 pointer-events-none z-[99] opacity-5 mix-blend-overlay" style={{
                backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.9\' numOctaves=\'4\' /%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\' /%3E%3C/svg%3E")',
                animation: 'noise 0.2s infinite'
            }} />

            {/* ULTRA MORPHING BLOB BACKGROUNDS */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
                <div className="morphing-blob morphing-blob-1" />
                <div className="morphing-blob morphing-blob-2" />
                <div className="morphing-blob morphing-blob-3" />
                {/* Additional energy blobs */}
                <div className="absolute top-0 left-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] animate-pulse" style={{ animationDuration: '3s' }} />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-[120px] animate-pulse" style={{ animationDuration: '4s', animationDelay: '1s' }} />
            </div>

            {/* Floating particles */}
            <div className="fixed inset-0 pointer-events-none z-[1]">
                {Array.from({ length: 20 }).map((_, i) => (
                    <div
                        key={i}
                        className="floating-particle"
                        style={{
                            left: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 8}s`,
                            animationDuration: `${8 + Math.random() * 4}s`,
                            width: `${2 + Math.random() * 4}px`,
                            height: `${2 + Math.random() * 4}px`,
                            background: `rgba(${Math.random() > 0.5 ? '168, 85, 247' : '6, 182, 212'}, ${0.3 + Math.random() * 0.4})`,
                        }}
                    />
                ))}
            </div>

            <Header />

            {/* ═══════════════════ HERO SECTION - UNTOUCHED ═══════════════════ */}
            <main className="relative z-10 pt-32 pb-16 px-4 flex flex-col items-center justify-center min-h-[85vh] text-center overflow-hidden">

                {/* Decoration Circles with intensified glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-blue/10 rounded-full blur-[100px] animate-pulse-slow"></div>

                {/* Logo & Branding */}
                <div className="animate-in fade-in zoom-in duration-1000 flex flex-col items-center mb-8 relative z-20">
                    <div className="relative mb-8 group cursor-pointer perspective-1000 animate-float">
                        {/* Stronger Pulse Glow Behind */}
                        <div className="absolute inset-0 bg-neon-blue/30 blur-[50px] rounded-full animate-pulse-slow"></div>

                        {/* Logo with strong blending and standard pulse animation */}
                        <img
                            src="/assets/alpha-lion-logo-side-hq.png"
                            alt="ALPHA AI Logo"
                            className="w-72 h-72 md:w-96 md:h-96 object-contain relative z-10 mix-blend-screen animate-breath drop-shadow-[0_0_30px_rgba(0,255,255,0.5)]"
                            style={{
                                maskImage: 'radial-gradient(circle at center, black 40%, transparent 100%)',
                                WebkitMaskImage: 'radial-gradient(circle at center, black 40%, transparent 100%)'
                            }}
                        />
                    </div>

                    {/* Exact Gradient Matching User Reference */}
                    <h1 className="text-7xl md:text-9xl font-audiowide font-bold mb-6 tracking-tight cursor-default relative drop-shadow-[0_0_30px_rgba(0,255,255,0.3)] animate-in slide-in-from-bottom-8 fade-in duration-1000 delay-200">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ff9d] to-[#00bfff] animate-gradient-xy">ALPHA</span> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00bfff] to-[#a855f7] animate-gradient-xy">AI</span>
                    </h1>

                    <p className="text-xl md:text-2xl text-gray-200 font-orbitron tracking-wide max-w-4xl mx-auto mb-8 leading-relaxed opacity-0 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500 fill-mode-forwards text-shadow-sm">
                        Unified Intelligence Powered by the World's Top LLMs
                    </p>

                    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-full px-6 py-2 mt-2 inline-block hover:bg-white/10 transition-all duration-300 hover:scale-105 opacity-0 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-700 fill-mode-forwards shadow-[0_0_20px_rgba(0,0,0,0.5)] cursor-default">
                        <p className="text-xs md:text-sm text-gray-400 font-orbitron tracking-wider">
                            DESIGNED BY <span className="text-neon-green font-bold text-shadow-glow ml-1 animate-pulse">SHAIK IRFAN BASHA</span>
                        </p>
                    </div>
                </div>

                {/* Main CTA with enhanced glow */}
                <div className="flex flex-col sm:flex-row gap-6 items-center mt-10 animate-in slide-in-from-bottom-12 fade-in duration-1000 delay-1000 fill-mode-forwards opacity-0 relative z-20">
                    <NeonButton
                        variant="green"
                        size="lg"
                        onClick={() => navigate('/login')}
                        className="group min-w-[250px] text-lg py-5 shadow-[0_0_40px_rgba(0,255,65,0.3)] hover:shadow-[0_0_80px_rgba(0,255,65,0.6)] hover:-translate-y-1 bg-black/50 backdrop-blur-md transition-all duration-300"
                    >
                        LAUNCH ALPHA
                        <Zap className="ml-3 w-5 h-5 group-hover:rotate-12 transition-transform" />
                    </NeonButton>
                    <NeonButton
                        variant="purple"
                        size="lg"
                        onClick={() => navigate('/jarvis')}
                        className="group min-w-[250px] text-lg py-5 shadow-[0_0_40px_rgba(168,85,247,0.3)] hover:shadow-[0_0_80px_rgba(168,85,247,0.6)] hover:-translate-y-1 bg-black/50 backdrop-blur-md transition-all duration-300"
                    >
                        TRY JARVIS
                        <Sparkles className="ml-3 w-5 h-5 group-hover:animate-spin-slow" />
                    </NeonButton>
                </div>

                <div className="mt-20 animate-bounce flex flex-col items-center gap-2 opacity-40 hover:opacity-100 transition-opacity duration-300 cursor-pointer z-20" onClick={() => document.getElementById('what-is-alpha')?.scrollIntoView({ behavior: 'smooth' })}>
                    <span className="text-[10px] font-orbitron uppercase tracking-[0.3em] text-neon-blue">Explore The Future</span>
                    <ArrowRight className="rotate-90 w-4 h-4 text-neon-blue" />
                </div>
            </main>
            {/* ═══════════════════ END HERO SECTION ═══════════════════ */}

            {/* ═══════════════════ WHAT IS ALPHA AI - ENHANCED ═══════════════════ */}
            <section id="what-is-alpha" className="relative z-10 py-32 px-4 overflow-hidden">
                {/* Background effects */}
                <div className="absolute inset-0 aurora-bg opacity-30" />
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[150px]" />
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-[150px]" />

                <div className="max-w-6xl mx-auto relative">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 mb-8 backdrop-blur-xl">
                            <Star size={16} className="text-purple-400" />
                            <span className="text-sm text-purple-300 font-semibold tracking-wider uppercase">The Future Is Here</span>
                        </div>

                        <h2 className="text-5xl md:text-7xl font-black mb-8 leading-tight">
                            <span className="text-white">What is </span>
                            <span className="gradient-text-animated">ALPHA AI</span>
                            <span className="text-white">?</span>
                        </h2>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        {/* Left: Text content */}
                        <div className="space-y-8">
                            <p className="text-2xl md:text-3xl text-gray-200 leading-relaxed font-light">
                                The <span className="text-white font-bold">ultimate intelligence hub</span> that brings together the world's
                                <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent font-bold"> 10 most powerful AI models</span> into a single, seamless platform.
                            </p>

                            <p className="text-xl text-gray-400 leading-relaxed">
                                Forget switching tabs. Instantly access <span className="text-white font-semibold">GPT, Claude, Gemini, Llama</span> and more. Whether for code, creativity, or reasoning — capability is just a click away.
                            </p>

                            <div className="flex flex-wrap gap-4 pt-4">
                                {['Voice Control', 'Real-time Sync', 'Zero Latency'].map((tag, i) => (
                                    <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-full glass-premium">
                                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                        <span className="text-sm text-gray-300">{tag}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right: Stats grid */}
                        <div className="grid grid-cols-2 gap-5">
                            {stats.map((stat, idx) => (
                                <div
                                    key={idx}
                                    className="group p-8 rounded-3xl glass-ultra holographic-overlay card-3d text-center"
                                >
                                    <div className="inline-flex p-4 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 mb-4 group-hover:scale-110 transition-transform duration-500">
                                        <stat.icon size={28} className="text-purple-400" />
                                    </div>
                                    <div className="text-4xl md:text-5xl font-black mb-2">
                                        <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                                    </div>
                                    <div className="text-gray-400 text-sm font-semibold uppercase tracking-wider">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════════ FEATURES SECTION - ENHANCED ═══════════════════ */}
            <section className="relative z-10 py-32 px-4 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-950/10 to-transparent" />

                <div className="max-w-7xl mx-auto relative">
                    <div className="text-center mb-20">
                        <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 mb-8 backdrop-blur-xl">
                            <Rocket size={16} className="text-cyan-400" />
                            <span className="text-sm text-cyan-300 font-semibold tracking-wider uppercase">Capabilities</span>
                        </div>

                        <h2 className="text-5xl md:text-7xl font-black mb-6">
                            <span className="text-white">System </span>
                            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">Features</span>
                        </h2>
                        <p className="text-xl text-gray-500 max-w-2xl mx-auto">Everything you need to harness the power of artificial intelligence</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-fade-in">
                        {features.map((feature, idx) => (
                            <div
                                key={idx}
                                className="group relative p-8 rounded-3xl glass-premium overflow-hidden card-3d cursor-default"
                            >
                                {/* Gradient background on hover */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

                                {/* Left accent bar */}
                                <div className={`absolute left-0 top-0 w-1 h-0 bg-gradient-to-b ${feature.gradient} group-hover:h-full transition-all duration-500`} />

                                {/* Icon */}
                                <div className={`relative inline-flex p-4 rounded-2xl bg-gradient-to-br ${feature.gradient} mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg`}>
                                    <feature.icon size={28} className="text-white" />
                                </div>

                                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-white transition-colors">{feature.title}</h3>
                                <p className="text-gray-400 text-lg leading-relaxed group-hover:text-gray-300 transition-colors">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════════ 10 FRONTIER LLMs - ENHANCED ═══════════════════ */}
            <section className="relative z-10 py-32 px-4 overflow-hidden">
                {/* Epic background */}
                <div className="absolute inset-0 bg-[#020205]" />
                <div className="absolute inset-0 aurora-bg opacity-20" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gradient-conic from-purple-500/5 via-transparent to-pink-500/5 rounded-full animate-spin" style={{ animationDuration: '60s' }} />

                <div className="max-w-7xl mx-auto relative">
                    <div className="text-center mb-20">
                        <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 mb-8 backdrop-blur-xl">
                            <Globe size={16} className="text-green-400" />
                            <span className="text-sm text-green-300 font-semibold tracking-wider uppercase">The Power House</span>
                        </div>

                        <h2 className="text-5xl md:text-7xl font-black mb-6">
                            <span className="text-white">10 Frontier </span>
                            <span className="gradient-text-animated">LLMs</span>
                        </h2>
                        <p className="text-xl text-gray-500 max-w-2xl mx-auto">The world's most powerful language models at your fingertips</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 stagger-fade-in">
                        {llmModels.map((model, idx) => {
                            const modelKey = model.id.toLowerCase();
                            const hoverClass = modelGradients[modelKey] || 'hover:border-white/20';
                            const isHovered = hoveredModel === model.id;

                            return (
                                <button
                                    key={model.id}
                                    onClick={() => navigate(`/chat/${model.id}`)}
                                    onMouseEnter={() => setHoveredModel(model.id)}
                                    onMouseLeave={() => setHoveredModel(null)}
                                    className={`group flex items-center gap-6 p-6 md:p-8 rounded-3xl glass-ultra border border-white/5 transition-all duration-500 text-left overflow-hidden card-3d ${hoverClass} ${isHovered ? 'shadow-2xl scale-[1.02]' : ''}`}
                                >
                                    {/* Shine effect */}
                                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/5 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

                                    {/* Logo */}
                                    <div className="relative flex-shrink-0">
                                        <div className="absolute inset-0 bg-white/10 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-150" />
                                        <div className={`bg-white p-3 rounded-2xl w-20 h-20 md:w-24 md:h-24 flex items-center justify-center relative z-10 transition-all duration-500 shadow-xl ${isHovered ? 'rotate-6 scale-110' : ''}`}>
                                            <img src={model.image} alt={model.name} className="w-full h-full object-contain" />
                                        </div>
                                    </div>

                                    {/* Info */}
                                    <div className="flex-1 relative z-10">
                                        <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">{model.name}</h3>
                                        <span className="inline-flex items-center gap-2 text-sm font-semibold px-3 py-1 rounded-full bg-white/5 text-gray-400 uppercase tracking-wider">
                                            {model.provider}
                                        </span>
                                    </div>

                                    {/* Arrow */}
                                    <ChevronRight className={`text-gray-600 w-6 h-6 transition-all duration-300 ${isHovered ? 'text-white translate-x-1' : ''}`} />
                                </button>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ═══════════════════ COMPLETELY FREE - ENHANCED ═══════════════════ */}
            <section className="relative z-10 py-32 px-4 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-black via-green-950/5 to-black" />

                <div className="max-w-5xl mx-auto relative">
                    <div className="text-center electric-border rounded-[3rem] p-12 md:p-20 glass-ultra holographic-overlay">
                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-green-500/10 border border-green-500/30 mb-10">
                            <Heart size={18} className="text-green-400" fill="currentColor" />
                            <span className="text-sm text-green-400 font-bold uppercase tracking-wider">Forever Free</span>
                        </div>

                        <h2 className="text-5xl md:text-7xl font-black mb-8">
                            <span className="gradient-text-animated">Completely Free</span>
                        </h2>

                        <p className="text-xl md:text-2xl text-gray-400 max-w-3xl mx-auto leading-relaxed mb-12">
                            ALPHA AI is <span className="text-white font-bold">100% free to use</span>. No subscriptions, no hidden fees, no credit card required.
                            <br /><br />
                            Built for the community by <span className="text-green-400 font-bold">Shaik Irfan Basha</span>. To democratize AI access for everyone.
                        </p>

                        {/* Animated Heart */}
                        <div className="relative inline-flex">
                            <div className="absolute inset-0 bg-green-500/30 blur-3xl rounded-full animate-pulse" />
                            <Heart className="w-20 h-20 text-green-500 relative animate-breath filter drop-shadow-[0_0_20px_rgba(0,255,65,0.6)]" fill="currentColor" />
                        </div>

                        {/* CTA */}
                        <div className="mt-12">
                            <button
                                onClick={() => navigate('/login')}
                                className="inline-flex items-center gap-3 px-10 py-5 rounded-2xl bg-gradient-to-r from-green-600 to-emerald-600 text-white font-bold text-xl shadow-2xl shadow-green-500/30 hover:shadow-green-500/50 hover:scale-105 transition-all duration-500 shine-sweep"
                            >
                                <Rocket size={24} />
                                Get Started Free
                                <ArrowRight size={20} />
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════════ FOOTER - ENHANCED ═══════════════════ */}
            <footer className="relative z-10 bg-[#030303] border-t border-white/5 pt-24 pb-12 px-4 overflow-hidden">
                {/* Background grid */}
                <div
                    className="absolute inset-0 opacity-[0.02]"
                    style={{
                        backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                        backgroundSize: '40px 40px',
                    }}
                />

                <div className="max-w-7xl mx-auto relative">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                        {/* Brand Column */}
                        <div className="col-span-1 md:col-span-2">
                            <div className="flex items-center gap-4 mb-8 group cursor-pointer">
                                <div className="relative">
                                    <div className="absolute inset-0 bg-cyan-500/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <img src="/assets/alpha-lion-symbol-hq.png" alt="Logo" className="w-14 h-14 object-contain mix-blend-screen relative group-hover:rotate-12 transition-transform duration-500" />
                                </div>
                                <span className="text-3xl font-black tracking-tight">
                                    <span className="text-white">ALPHA </span>
                                    <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">AI</span>
                                </span>
                            </div>
                            <p className="text-gray-500 text-lg leading-relaxed max-w-md mb-8">
                                The next generation of neural intelligence. Unifying the world's most powerful language models into one seamless experience.
                            </p>
                            <div className="flex gap-3">
                                {[
                                    { icon: Github, href: 'https://github.com/shaik-irfan-basha', label: 'GitHub' },
                                    { icon: Linkedin, href: 'https://www.linkedin.com/in/shaik-irfan-basha', label: 'LinkedIn' },
                                    { icon: Mail, href: 'mailto:muhammadirfanbasha@gmail.com', label: 'Email' },
                                ].map((social, i) => (
                                    <a key={i} href={social.href} target="_blank" rel="noopener noreferrer" aria-label={social.label} className="group p-4 rounded-xl glass-premium hover:bg-white/10 cursor-pointer transition-all duration-300 hover:scale-110">
                                        <social.icon className="w-5 h-5 text-gray-500 group-hover:text-white transition-colors" />
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div>
                            <h4 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                                <div className="w-8 h-0.5 bg-gradient-to-r from-green-500 to-transparent rounded-full" />
                                Quick Links
                            </h4>
                            <ul className="space-y-4">
                                {['Home', 'About Us', 'Features', 'Contact'].map((link, i) => (
                                    <li key={i}>
                                        <a href={`/${link.toLowerCase().replace(' ', '')}`} className="text-gray-500 hover:text-white transition-colors flex items-center gap-2 group">
                                            <ChevronRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-green-400" />
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Legal */}
                        <div>
                            <h4 className="text-white font-bold text-lg mb-6 flex items-center gap-2">
                                <div className="w-8 h-0.5 bg-gradient-to-r from-purple-500 to-transparent rounded-full" />
                                Legal
                            </h4>
                            <ul className="space-y-4">
                                {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((link, i) => (
                                    <li key={i}>
                                        <a href="/privacy" className="text-gray-500 hover:text-white transition-colors flex items-center gap-2 group">
                                            <ChevronRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all text-purple-400" />
                                            {link}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Bottom bar */}
                    <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
                        <div className="text-gray-600 text-sm flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                            © 2026 ALPHA AI. All Systems Nominal.
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="text-gray-600 text-sm">Designed & Developed by</span>
                            <span className="text-white font-bold px-4 py-2 rounded-full glass-premium hover:bg-green-500/20 hover:text-green-400 transition-all cursor-default">
                                Shaik Irfan Basha
                            </span>
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
}
