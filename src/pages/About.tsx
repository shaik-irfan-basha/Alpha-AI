import { useRef, useEffect, useState } from 'react';
import Header from '@/shared/components/Header';
import Footer from '@/shared/components/Footer';
import ParticleBackground from '@/shared/components/ParticleBackground';
import { Target, Globe, Cpu, Zap, Shield, Sparkles, Brain, Star, Rocket, Users, Award, ChevronRight, ArrowRight, Heart, Code, Eye, Layers, Command, Linkedin, Github, Mail, ExternalLink, MessageSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

// Animated Progress Bar
const AnimatedProgress = ({ value, color, delay = 0 }: { value: number; color: string; delay?: number }) => {
    const [width, setWidth] = useState(0);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setTimeout(() => setWidth(value), delay);
                }
            },
            { threshold: 0.5 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => observer.disconnect();
    }, [value, delay]);

    return (
        <div ref={ref} className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
            <div
                className={`h-full ${color} transition-all duration-1000 ease-out`}
                style={{ width: `${width}%` }}
            />
        </div>
    );
};

export default function About() {
    const navigate = useNavigate();

    const capabilities = [
        {
            icon: Cpu,
            title: "Multi-Model Core",
            desc: "Access GPT-4, Claude 3, Gemini Ultra, Llama 3, and Grok simultaneously. Switch between models instantly without losing context.",
            gradient: 'from-blue-500 to-cyan-500'
        },
        {
            icon: Shield,
            title: "Privacy Fortress",
            desc: "Your data remains yours. We employ military-grade encryption for all transmissions. Zero-knowledge architecture.",
            gradient: 'from-green-500 to-emerald-500'
        },
        {
            icon: Zap,
            title: "Zero-Latency Sync",
            desc: "Engineered with Edge Computing technology to deliver real-time responses. Always connected to the fastest node.",
            gradient: 'from-purple-500 to-violet-500'
        },
    ];

    const jarvisFeatures = [
        { icon: Command, label: 'Voice Recognition' },
        { icon: Brain, label: 'Context Awareness' },
        { icon: Layers, label: 'Task Automation' },
        { icon: Heart, label: 'Emotional Intelligence' },
    ];

    const metrics = [
        { label: "AI Models Available", value: "10+", percent: 100, color: "bg-gradient-to-r from-green-500 to-emerald-500" },
        { label: "Processing Latency", value: "< 50ms", percent: 95, color: "bg-gradient-to-r from-blue-500 to-cyan-500" },
        { label: "System Uptime", value: "99.99%", percent: 99, color: "bg-gradient-to-r from-purple-500 to-violet-500" },
        { label: "Encryption", value: "AES-256", percent: 100, color: "bg-gradient-to-r from-pink-500 to-rose-500" },
    ];

    const roadmap = [
        { icon: Globe, title: "Global Network", desc: "Connecting users from over 50 countries to a centralized intelligence hub.", color: 'cyan' },
        { icon: Target, title: "Roadmap 2026", desc: "Voice Mode 2.0 • Image Generation • Real-time Web Browsing Integration.", color: 'green' },
        { icon: Rocket, title: "AGI Mission", desc: "Democratizing artificial general intelligence for every human being.", color: 'purple' },
    ];

    return (
        <div className="min-h-screen bg-[#030303] text-white font-sans overflow-x-hidden selection:bg-neon-green/30 cursor-glow-container">
            <ParticleBackground />
            <Header />

            {/* EXTREME FUTURISTIC BACKGROUND LAYERS */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden z-[0]">
                {/* Cyber Grid Floor */}
                <div className="absolute inset-0 opacity-20" style={{
                    backgroundImage: `linear-gradient(90deg, rgba(168, 85, 247, 0.05) 1px, transparent 1px), linear-gradient(rgba(168, 85, 247, 0.05) 1px, transparent 1px)`,
                    backgroundSize: '40px 40px',
                    transform: 'perspective(1000px) rotateX(60deg) translateY(100px)',
                    transformOrigin: 'center bottom'
                }} />

                {/* Scan Lines Overlay */}
                <div className="absolute inset-0 z-[100] opacity-10 pointer-events-none" style={{
                    backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(168, 85, 247, 0.03) 2px, rgba(168, 85, 247, 0.03) 4px)',
                    animation: 'scan-down 8s linear infinite'
                }} />

                {/* Digital Noise Texture */}
                <div className="absolute inset-0 z-[99] opacity-5 mix-blend-overlay pointer-events-none" style={{
                    backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noise\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.8\' numOctaves=\'3\' /%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noise)\' /%3E%3C/svg%3E")',
                }} />

                <div className="absolute inset-0 aurora-bg opacity-30" />
            </div>

            {/* ULTRA MORPHING BLOB BACKGROUNDS */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 opacity-50">
                <div className="morphing-blob morphing-blob-1" />
                <div className="morphing-blob morphing-blob-2" />
                <div className="morphing-blob morphing-blob-3" />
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
                            animationDuration: `${7 + Math.random() * 5}s`,
                            width: `${2 + Math.random() * 3}px`,
                            height: `${2 + Math.random() * 3}px`,
                            background: `rgba(${['168, 85, 247', '6, 182, 212', '16, 185, 129'][Math.floor(Math.random() * 3)]}, ${0.4 + Math.random() * 0.3})`,
                        }}
                    />
                ))}
            </div>

            {/* Epic Background */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden z-[2]">
                <div className="absolute inset-0 aurora-bg opacity-30" />
                <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-purple-600/10 rounded-full blur-[200px]" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-cyan-600/10 rounded-full blur-[150px]" />
            </div>

            <main className="relative z-10 pt-32 pb-20 px-4 max-w-7xl mx-auto">

                {/* ═══════════════════ HERO SECTION ═══════════════════ */}
                <section className="text-center mb-32 relative">
                    {/* Orbital decoration */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] pointer-events-none">
                        <div className="absolute inset-0 border border-purple-500/10 rounded-full orbital-ring" style={{ animationDuration: '30s' }} />
                        <div className="absolute inset-[-50px] border border-cyan-500/10 rounded-full orbital-ring" style={{ animationDuration: '40s', animationDirection: 'reverse' }} />
                    </div>

                    {/* Badge */}
                    <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 mb-10 backdrop-blur-xl">
                        <Star size={16} className="text-purple-400" />
                        <span className="text-sm text-purple-300 font-semibold tracking-wider uppercase">About The Platform</span>
                    </div>

                    <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-8 leading-[0.9]">
                        <span className="text-white">THE </span>
                        <span className="gradient-text-animated">ALPHA</span>
                        <span className="text-white"> PROTOCOL</span>
                    </h1>

                    <p className="text-2xl md:text-4xl text-gray-400 font-light tracking-[0.15em] uppercase mb-12">
                        One Interface. <span className="text-white font-semibold">Infinite Intelligence.</span>
                    </p>

                    <p className="max-w-4xl mx-auto text-xl text-gray-400 leading-relaxed">
                        <strong className="text-white">ALPHA AI</strong> is not just a chatbot. It's a{' '}
                        <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent font-bold">Unified Intelligence Platform</span>{' '}
                        aggregating the world's top 10 Large Language Models into a single, seamless ecosystem.
                    </p>
                </section>

                {/* ═══════════════════ CAPABILITIES ═══════════════════ */}
                <section className="mb-32">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-3 mb-6">
                            <Brain className="w-8 h-8 text-purple-400 animate-pulse" />
                            <h2 className="text-4xl md:text-5xl font-black">System Capabilities</h2>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 stagger-fade-in">
                        {capabilities.map((cap, idx) => (
                            <div
                                key={idx}
                                className="group relative p-10 rounded-[2rem] glass-ultra holographic-overlay overflow-hidden card-3d"
                            >
                                {/* Gradient overlay */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${cap.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

                                {/* Left accent */}
                                <div className={`absolute left-0 top-0 w-1.5 h-0 bg-gradient-to-b ${cap.gradient} group-hover:h-full transition-all duration-700 rounded-full`} />

                                {/* Icon */}
                                <div className={`inline-flex p-5 rounded-2xl bg-gradient-to-br ${cap.gradient} mb-8 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-2xl`}>
                                    <cap.icon size={32} className="text-white" />
                                </div>

                                <h3 className="text-2xl font-bold mb-4 group-hover:text-white transition-colors">{cap.title}</h3>
                                <p className="text-gray-400 text-lg leading-relaxed group-hover:text-gray-300 transition-colors">{cap.desc}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* ═══════════════════ JARVIS SECTION ═══════════════════ */}
                <section className="mb-32">
                    <div className="relative rounded-[3rem] overflow-hidden electric-border">
                        <div className="relative p-12 md:p-20 bg-gradient-to-br from-blue-950/50 via-black/80 to-purple-950/50 backdrop-blur-xl text-center">
                            {/* Background effects */}
                            <div className="absolute inset-0 aurora-bg opacity-20" />
                            <div className="absolute inset-0 holographic-overlay" />

                            <div className="relative z-10">
                                {/* Icon */}
                                <div className="inline-flex p-6 rounded-3xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 mb-10">
                                    <Sparkles className="w-12 h-12 text-cyan-400 animate-pulse" />
                                </div>

                                <h2 className="text-5xl md:text-7xl font-black mb-8">
                                    <span className="text-white">Project </span>
                                    <span className="gradient-text-animated">JARVIS</span>
                                </h2>

                                <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto leading-relaxed mb-12">
                                    Beyond text. JARVIS is our experimental <span className="text-white font-bold">Voice-Native Assistant</span> designed to understand nuance, tone, and intent. Your proactively intelligent companion.
                                </p>

                                {/* Feature chips */}
                                <div className="flex flex-wrap justify-center gap-4 mb-12">
                                    {jarvisFeatures.map((feat, i) => (
                                        <div key={i} className="flex items-center gap-3 px-6 py-3 rounded-full glass-premium group hover:bg-white/10 transition-all duration-300 hover:scale-105">
                                            <feat.icon size={18} className="text-cyan-400" />
                                            <span className="text-gray-300 font-semibold">{feat.label}</span>
                                        </div>
                                    ))}
                                </div>

                                <button
                                    onClick={() => navigate('/jarvis')}
                                    className="inline-flex items-center gap-3 px-10 py-5 rounded-2xl bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-bold text-xl shadow-2xl shadow-cyan-500/30 hover:shadow-cyan-500/50 hover:scale-105 transition-all duration-500 shine-sweep"
                                >
                                    <Rocket size={24} />
                                    Experience JARVIS
                                    <ArrowRight size={20} />
                                </button>
                            </div>
                        </div>
                    </div>
                </section>


                {/* ═══════════════════ VISIONARY SECTION - HIGHLIGHTED ═══════════════════ */}
                <section className="mb-32 relative">
                    {/* Spotlight background effect */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent pointer-events-none" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gradient-radial from-cyan-500/5 via-purple-500/5 to-transparent rounded-full blur-3xl" />

                    <div className="relative">
                        {/* Decorative elements */}
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-green-500/50 to-transparent" />
                        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />

                        <div className="py-16 text-center">


                            {/* Enhanced Profile image */}
                            <div className="relative inline-block mb-16">
                                {/* God Ray Effect */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] h-[200%] bg-gradient-conic from-cyan-500/20 via-transparent to-transparent animate-spin-slow pointer-events-none blur-3xl" />
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-gradient-radial from-white/10 to-transparent blur-2xl" />

                                {/* Multiple orbital rings for emphasis */}
                                <div className="absolute inset-[-40px] border border-cyan-500/30 rounded-full orbital-ring" style={{ animationDuration: '10s' }} />
                                <div className="absolute inset-[-60px] border border-purple-500/20 rounded-full orbital-ring" style={{ animationDuration: '20s', animationDirection: 'reverse' }} />
                                <div className="absolute inset-[-80px] border border-green-500/10 rounded-full orbital-ring" style={{ animationDuration: '30s' }} />

                                {/* Enhanced glow with pulse */}
                                <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/30 via-purple-400/30 to-pink-400/30 blur-[60px] rounded-full scale-110 animate-pulse-slow" />

                                {/* Image container */}
                                <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-full p-1.5 bg-gradient-to-br from-cyan-400 via-purple-400 to-pink-400 group cursor-pointer shadow-2xl hover:shadow-cyan-500/50 transition-all duration-500 z-10">
                                    <div className="w-full h-full rounded-full overflow-hidden bg-black ring-4 ring-black/50 relative">
                                        <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
                                        <img
                                            src="/assets/irfan-basha.jpg"
                                            alt="Shaik Irfan Basha"
                                            className="w-full h-full object-cover object-top group-hover:scale-110 transition-transform duration-700 filter contrast-125 hover:contrast-100 mix-blend-screen"
                                            style={{ maskImage: 'radial-gradient(circle, black 75%, transparent 100%)', WebkitMaskImage: 'radial-gradient(circle, black 75%, transparent 100%)' }}
                                        />
                                    </div>

                                    {/* Tech decorations */}
                                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-3 py-1 bg-black/80 backdrop-blur-md border border-cyan-500/50 rounded-full text-[10px] text-cyan-400 font-mono tracking-widest opacity-0 group-hover:opacity-100 transition-all duration-300 transform -translate-y-2 group-hover:translate-y-0">
                                        SYSTEM_ARCHITECT
                                    </div>
                                </div>
                            </div>

                            {/* Enhanced Name Section */}
                            <div className="mb-8">
                                <h2 className="text-3xl md:text-5xl font-black mb-3">
                                    <span className="text-gray-500 uppercase tracking-widest">The Architect</span>
                                </h2>
                                <h3 className="text-5xl md:text-7xl lg:text-8xl font-black mb-6 gradient-text-animated leading-tight">
                                    SHAIK IRFAN BASHA
                                </h3>

                                {/* Enhanced role badges */}
                                <div className="flex flex-wrap justify-center gap-3 mb-8">
                                    {[
                                        { label: 'AI Visionary', icon: Brain, color: 'from-purple-500 to-violet-500' },
                                        { label: 'Full-Stack Architect', icon: Layers, color: 'from-cyan-500 to-blue-500' },
                                        { label: 'ML Engineer', icon: Cpu, color: 'from-green-500 to-emerald-500' }
                                    ].map((role, i) => (
                                        <div key={i} className={`flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r ${role.color} bg-opacity-10 border border-white/20 group hover:scale-105 transition-all duration-300`}>
                                            <role.icon size={18} className="text-white" />
                                            <span className="text-white font-bold tracking-wider text-sm uppercase">{role.label}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Mission Statement - More Prominent */}
                            <div className="max-w-4xl mx-auto mb-10 p-8 rounded-3xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 backdrop-blur-sm">
                                <div className="flex items-center justify-center gap-3 mb-6">
                                    <div className="h-px w-12 bg-gradient-to-r from-transparent to-cyan-500" />
                                    <Heart size={24} className="text-pink-400 animate-pulse" />
                                    <div className="h-px w-12 bg-gradient-to-l from-transparent to-cyan-500" />
                                </div>

                                <p className="text-xl md:text-2xl text-gray-400 font-light leading-relaxed mb-8">
                                    Everything you see in <span className="text-white font-semibold">ALPHA AI</span> was architected with a singular purpose:
                                </p>

                                <blockquote className="text-xl md:text-2xl italic font-light text-white/90 leading-relaxed border-l-2 border-cyan-500/50 pl-8 py-2 relative">
                                    <span className="absolute -top-4 -left-2 text-6xl text-cyan-500/20 font-serif">"</span>
                                    To ensure that the power of Artificial General Intelligence is accessible to every human being, free of barriers.
                                    <span className="absolute -bottom-10 right-0 text-6xl text-cyan-500/20 font-serif rotate-180">"</span>
                                </blockquote>

                                <div className="mt-8 flex items-center justify-center gap-3">
                                    <div className="h-px w-12 bg-gray-800" />
                                    <span className="text-sm text-gray-500 uppercase tracking-widest font-bold">Shaik Irfan Basha • Founder</span>
                                    <div className="h-px w-12 bg-gray-800" />
                                </div>
                            </div>

                            {/* Expertise & Stats */}
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mb-10">
                                {[
                                    { icon: Code, label: 'Languages', value: '15+', color: 'from-blue-500 to-cyan-500' },
                                    { icon: Rocket, label: 'Projects', value: '50+', color: 'from-green-500 to-emerald-500' },
                                    { icon: Users, label: 'Collaborators', value: '100+', color: 'from-purple-500 to-violet-500' },
                                    { icon: Star, label: 'Open Source', value: 'Active', color: 'from-yellow-500 to-orange-500' }
                                ].map((stat, i) => (
                                    <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all group">
                                        <div className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${stat.color} mb-3 group-hover:scale-110 transition-transform`}>
                                            <stat.icon size={20} className="text-white" />
                                        </div>
                                        <div className="text-3xl font-black text-white mb-1">{stat.value}</div>
                                        <div className="text-sm text-gray-500 uppercase tracking-wider">{stat.label}</div>
                                    </div>
                                ))}
                            </div>

                            {/* Enhanced Social Links */}
                            <div className="flex flex-wrap justify-center gap-4 mb-8">
                                <a
                                    href="https://www.linkedin.com/in/shaik-irfan-basha"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-[#0077b5]/20 border-2 border-[#0077b5]/40 text-[#0077b5] hover:bg-[#0077b5]/30 hover:border-[#0077b5]/60 hover:scale-105 transition-all duration-300 font-bold text-lg shadow-xl shadow-[#0077b5]/20"
                                >
                                    <Linkedin size={24} />
                                    Connect on LinkedIn
                                    <ExternalLink size={16} />
                                </a>
                                <a
                                    href="https://github.com/shaik-irfan-basha"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-white/10 border-2 border-white/30 text-white hover:bg-white/20 hover:border-white/50 hover:scale-105 transition-all duration-300 font-bold text-lg shadow-xl"
                                >
                                    <Github size={24} />
                                    View GitHub Profile
                                    <ExternalLink size={16} />
                                </a>
                                <a
                                    href="mailto:muhammadirfanbasha@gmail.com"
                                    className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-green-500/20 border-2 border-green-500/40 text-green-300 hover:bg-green-500/30 hover:border-green-500/60 hover:scale-105 transition-all duration-300 font-bold text-lg shadow-xl shadow-green-500/20"
                                >
                                    <Mail size={24} />
                                    Send Email
                                </a>
                            </div>

                            {/* Main CTA */}
                            <button
                                onClick={() => navigate('/contact')}
                                className="inline-flex items-center gap-4 px-12 py-6 rounded-2xl bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 text-white font-black text-2xl shadow-2xl shadow-purple-500/40 hover:shadow-purple-500/60 hover:scale-105 transition-all duration-300 shine-sweep"
                            >
                                <MessageSquare size={28} />
                                Let's Build Something Amazing
                                <ArrowRight size={24} />
                            </button>
                        </div>
                    </div>
                </section>

                {/* ═══════════════════ ROADMAP & METRICS ═══════════════════ */}
                <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Roadmap */}
                    <div className="space-y-6 stagger-fade-in">
                        {roadmap.map((item, idx) => (
                            <div
                                key={idx}
                                className={`group flex items-start gap-6 p-8 rounded-3xl glass-ultra card-3d hover:border-${item.color}-500/30 transition-all`}
                            >
                                <div className={`p-4 rounded-2xl bg-${item.color}-500/10 border border-${item.color}-500/20 group-hover:scale-110 transition-transform`}>
                                    <item.icon className={`w-8 h-8 text-${item.color}-400`} />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                                    <p className="text-gray-400 text-lg leading-relaxed">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Live Metrics */}
                    <div className="glass-ultra holographic-overlay rounded-3xl p-10 card-3d">
                        <div className="flex items-center gap-3 mb-10">
                            <div className="p-3 rounded-xl bg-gradient-to-r from-purple-500/20 to-pink-500/20">
                                <Award size={24} className="text-purple-400" />
                            </div>
                            <h3 className="text-2xl font-bold">Live Metrics</h3>
                            <div className="ml-auto flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                <span className="text-green-400 text-sm font-semibold">LIVE</span>
                            </div>
                        </div>

                        <div className="space-y-8">
                            {metrics.map((metric, idx) => (
                                <div key={idx}>
                                    <div className="flex justify-between text-sm mb-3">
                                        <span className="text-gray-400 font-semibold uppercase tracking-wider">{metric.label}</span>
                                        <span className="text-white font-bold text-lg">{metric.value}</span>
                                    </div>
                                    <AnimatedProgress value={metric.percent} color={metric.color} delay={idx * 200} />
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* ═══════════════════ FAQ SECTION ═══════════════════ */}
                <section className="mt-32 mb-32">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 mb-6">
                            <MessageSquare size={18} className="text-cyan-400" />
                            <span className="text-sm text-cyan-300 font-bold tracking-wider uppercase">Frequently Asked Questions</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black text-white">
                            Got Questions? <span className="gradient-text-animated">We've Got Answers</span>
                        </h2>
                    </div>

                    <div className="max-w-3xl mx-auto space-y-4">
                        {[
                            {
                                q: "Is ALPHA AI really free?",
                                a: "Yes! 100% free. No hidden costs, no premium tiers, no upgrade prompts. Access to all 10 AI models including GPT-4, Claude, Gemini, and more."
                            },
                            {
                                q: "How do you make money if it's free?",
                                a: "This is a passion project built to democratize AI access. Currently self-funded. Future monetization may include optional donations or enterprise features, but core functionality will always remain free."
                            },
                            {
                                q: "Which AI models are available?",
                                a: "GPT-4, Claude 3.5, Gemini 2.0, Llama 3.3, Grok, DeepSeek, Mistral, Qwen, Yi, and MiniMax. You can switch between them instantly."
                            },
                            {
                                q: "Is my data private and secure?",
                                a: "Absolutely. We use military-grade encryption, zero-knowledge architecture, and never sell your data. Your conversations are yours alone."
                            },
                            {
                                q: "What is JARVIS?",
                                a: "JARVIS is our experimental feature that queries multiple AI models simultaneously and synthesizes their responses into one comprehensive answer. It's like having a team of AI experts working together."
                            },
                            {
                                q: "Can I use this for commercial projects?",
                                a: "Yes! Feel free to use ALPHA AI for personal or commercial projects. Just remember that responses from the AI models are subject to their respective terms of service."
                            }
                        ].map((faq, i) => (
                            <details key={i} className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-500/30 transition-all cursor-pointer">
                                <summary className="flex items-center justify-between text-lg font-bold text-white cursor-pointer select-none">
                                    {faq.q}
                                    <ChevronRight size={20} className="text-gray-400 group-open:rotate-90 transition-transform" />
                                </summary>
                                <p className="mt-4 text-gray-400 leading-relaxed">{faq.a}</p>
                            </details>
                        ))}
                    </div>
                </section>

                {/* ═══════════════════ TECHNOLOGY STACK ═══════════════════ */}
                <section className="mt-32 mb-32">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/20 mb-6">
                            <Code size={18} className="text-purple-400" />
                            <span className="text-sm text-purple-300 font-bold tracking-wider uppercase">Built With</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
                            <span className="gradient-text-animated">Technology Stack</span>
                        </h2>
                        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                            Powered by the latest and greatest in web technology
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {[
                            { name: 'React 18', desc: 'UI Framework', color: 'cyan', gradient: 'from-cyan-500 to-blue-500' },
                            { name: 'TypeScript', desc: 'Type Safety', color: 'blue', gradient: 'from-blue-500 to-indigo-500' },
                            { name: 'Vite', desc: 'Build Tool', color: 'purple', gradient: 'from-purple-500 to-violet-500' },
                            { name: 'Tailwind CSS', desc: 'Styling', color: 'cyan', gradient: 'from-cyan-400 to-blue-400' },
                            { name: 'Supabase', desc: 'Backend & Auth', color: 'green', gradient: 'from-green-500 to-emerald-500' },
                            { name: 'React Router', desc: 'Navigation', color: 'red', gradient: 'from-red-500 to-pink-500' },
                            { name: 'Lucide Icons', desc: 'Icon Library', color: 'orange', gradient: 'from-orange-500 to-yellow-500' },
                            { name: 'OpenRouter', desc: 'AI Gateway', color: 'violet', gradient: 'from-violet-500 to-purple-500' }
                        ].map((tech, i) => (
                            <div key={i} className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-all text-center">
                                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${tech.gradient} mb-4 group-hover:scale-110 transition-transform`}>
                                    <Cpu size={24} className="text-white" />
                                </div>
                                <h3 className="text-lg font-bold text-white mb-1">{tech.name}</h3>
                                <p className="text-sm text-gray-500">{tech.desc}</p>
                            </div>
                        ))}
                    </div>

                    {/* Open Source Credits */}
                    <div className="mt-12 p-8 rounded-3xl bg-gradient-to-br from-white/5 to-white/0 border border-white/10 text-center">
                        <Heart size={32} className="text-pink-400 mx-auto mb-4" />
                        <h3 className="text-2xl font-bold text-white mb-3">Built with Open Source</h3>
                        <p className="text-gray-400 max-w-2xl mx-auto mb-6">
                            This project wouldn't be possible without the amazing open source community.
                            Special thanks to all the maintainers and contributors of the libraries we use.
                        </p>
                        <a
                            href="https://github.com/shaik-irfan-basha"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-all"
                        >
                            <Github size={20} />
                            View on GitHub
                        </a>
                    </div>
                </section>

                {/* ═══════════════════ BOTTOM CTA ═══════════════════ */}
                <section className="mt-20">
                    <div className="relative rounded-[2.5rem] overflow-hidden electric-border">
                        <div className="relative p-12 md:p-16 bg-gradient-to-br from-purple-900/30 via-black/50 to-cyan-900/30 backdrop-blur-xl text-center">
                            <div className="absolute inset-0 aurora-bg opacity-20" />
                            <div className="relative z-10">
                                <Sparkles size={48} className="text-cyan-400 mx-auto mb-6 animate-pulse" />
                                <h3 className="text-4xl md:text-5xl font-black mb-6">
                                    <span className="gradient-text-animated">Ready to Experience the Future?</span>
                                </h3>
                                <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
                                    Join thousands of users already harnessing the power of 10 AI models — completely free.
                                </p>
                                <div className="flex flex-wrap justify-center gap-4">
                                    <button
                                        onClick={() => navigate('/dashboard')}
                                        className="inline-flex items-center gap-3 px-10 py-5 rounded-2xl bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-bold text-xl shadow-2xl shadow-cyan-500/30 hover:shadow-cyan-500/50 hover:scale-105 transition-all duration-500 shine-sweep"
                                    >
                                        <Rocket size={24} />
                                        Start Chatting
                                        <ArrowRight size={20} />
                                    </button>
                                    <button
                                        onClick={() => navigate('/jarvis')}
                                        className="inline-flex items-center gap-3 px-10 py-5 rounded-2xl bg-white/5 border border-white/20 text-white font-bold text-xl hover:bg-white/10 hover:border-white/40 transition-all duration-500"
                                    >
                                        <Brain size={24} />
                                        Try JARVIS
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
