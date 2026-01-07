import { useState, useRef, useEffect } from 'react';
import Header from '@/shared/components/Header';
import Footer from '@/shared/components/Footer';
import ParticleBackground from '@/shared/components/ParticleBackground';
import { Mail, MessageSquare, MapPin, Send, Github, Linkedin, Twitter, Zap, Globe, Sparkles, ArrowRight, Radio, Satellite, Wifi, Signal, CheckCircle, Clock } from 'lucide-react';
import { useToast } from '@/shared/hooks/use-toast';

// Glowing Input Component
const GlowingInput = ({ label, type = 'text', placeholder, rows, name }: { label: string; type?: string; placeholder: string; rows?: number; name: string }) => {
    const [isFocused, setIsFocused] = useState(false);
    const isTextarea = type === 'textarea';
    const Component = isTextarea ? 'textarea' : 'input';

    return (
        <div className="space-y-3 group">
            <label className={`text-sm font-bold uppercase tracking-[0.15em] transition-colors duration-300 ${isFocused ? 'text-cyan-400' : 'text-gray-500'}`}>
                {label}
            </label>
            <div className={`relative rounded-2xl transition-all duration-300 ${isFocused ? 'shadow-[0_0_30px_rgba(6,182,212,0.2)]' : ''}`}>
                <Component
                    type={type}
                    name={name}
                    placeholder={placeholder}
                    rows={rows}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    className={`w-full bg-white/5 border-2 ${isFocused ? 'border-cyan-500/50 bg-white/10' : 'border-white/10 hover:border-white/20'} rounded-2xl p-5 text-white text-lg placeholder:text-gray-600 focus:outline-none transition-all duration-300 ${isTextarea ? 'resize-none' : ''}`}
                />
                {isFocused && (
                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 via-transparent to-purple-500/5 rounded-2xl pointer-events-none" />
                )}
            </div>
        </div>
    );
};

// Animated status dots
const StatusDots = () => (
    <div className="flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" style={{ animationDelay: '0.2s' }} />
        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" style={{ animationDelay: '0.4s' }} />
    </div>
);

export default function Contact() {
    const { toast } = useToast();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [signalStrength, setSignalStrength] = useState(0);

    const [submitSuccess, setSubmitSuccess] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setSignalStrength(prev => (prev + 1) % 101);
        }, 50);
        return () => clearInterval(interval);
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitSuccess(false);

        const form = e.target as HTMLFormElement;
        const data = new FormData(form);

        try {
            const response = await fetch("https://formspree.io/f/xojvorqd", {
                method: "POST",
                body: data,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                setSubmitSuccess(true);
                toast({
                    title: "✨ Transmission Successful",
                    description: "Your signal has been received by the ALPHA network.",
                });
                form.reset();
                // Reset success state after 5 seconds
                setTimeout(() => setSubmitSuccess(false), 5000);
            } else {
                throw new Error('Transmission failed');
            }
        } catch (error) {
            toast({
                title: "⚠️ Signal Lost",
                description: "Unable to transmit. Please verify your connection.",
                variant: "destructive"
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    const contactCards = [
        {
            icon: Mail,
            title: "Direct Signal",
            subtitle: "Priority channel for partnerships",
            content: "muhammadirfanbasha@gmail.com",
            link: "mailto:muhammadirfanbasha@gmail.com",
            gradient: 'from-green-500 to-emerald-500',
            hoverBorder: 'hover:border-green-500/50',
        },
        {
            icon: MessageSquare,
            title: "Social Uplink",
            subtitle: "Follow the architect's journey",
            content: null,
            socials: [
                { icon: Linkedin, label: 'LinkedIn', href: 'https://linkedin.com/in/shaik-irfan-basha', color: 'hover:bg-[#0077b5]/20 hover:border-[#0077b5]/50' },
                { icon: Github, label: 'GitHub', href: 'https://github.com/shaik-irfan-basha', color: 'hover:bg-white/20 hover:border-white/50' },
            ],
            gradient: 'from-blue-500 to-cyan-500',
            hoverBorder: 'hover:border-blue-500/50',
        },
        {
            icon: MapPin,
            title: "Base of Operations",
            subtitle: "Developer Headquarters",
            content: "Midthur, Kurnool, Andhra Pradesh, India - 518405",
            gradient: 'from-purple-500 to-violet-500',
            hoverBorder: 'hover:border-purple-500/50',
        },
    ];

    return (
        <div className="min-h-screen bg-[#030303] text-white font-sans overflow-x-hidden selection:bg-neon-green/30 cursor-glow-container">
            <ParticleBackground />
            <Header />

            {/* EXTREME FUTURISTIC BACKGROUND LAYERS */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden z-[0]">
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

                <div className="absolute inset-0 aurora-bg opacity-30" />
            </div>

            {/* ULTRA MORPHING BLOB BACKGROUNDS */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden z-[1] opacity-50">
                <div className="morphing-blob morphing-blob-1" />
                <div className="morphing-blob morphing-blob-2" />
                <div className="morphing-blob morphing-blob-3" />
            </div>

            <main className="relative z-10 pt-32 pb-20 px-4 max-w-7xl mx-auto">

                {/* ═══════════════════ HERO SECTION ═══════════════════ */}
                <section className="text-center mb-20 relative">
                    {/* Decorative Elements */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-cyan-500/10 rounded-full orbital-ring pointer-events-none" />
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] border border-purple-500/10 rounded-full orbital-ring pointer-events-none" style={{ animationDirection: 'reverse', animationDuration: '15s' }} />

                    {/* Animated satellite icon */}
                    <div className="relative inline-flex mb-10 group">
                        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/30 to-purple-500/30 blur-3xl rounded-full scale-150 animate-pulse" />
                        <div className="relative p-6 rounded-3xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 border border-cyan-500/30 group-hover:scale-110 transition-transform duration-500">
                            <Satellite className="w-12 h-12 text-cyan-400 animate-bounce-slow" />
                        </div>
                        {/* Signal waves */}
                        <div className="absolute -right-6 top-1/2 -translate-y-1/2">
                            <Signal className="w-8 h-8 text-cyan-500/80 animate-ping" style={{ animationDuration: '2s' }} />
                        </div>
                    </div>

                    <h1 className="text-6xl md:text-8xl font-black mb-6 leading-tight drop-shadow-[0_0_30px_rgba(6,182,212,0.3)]">
                        <span className="text-white">Initiate </span>
                        <span className="gradient-text-animated">Uplink</span>
                    </h1>

                    <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto mb-10 font-light tracking-wide">
                        Establish a direct <span className="text-cyan-400 font-semibold">neural connection</span> with the architect.
                    </p>

                    {/* Status bar */}
                    <div className="inline-flex items-center gap-6 px-8 py-4 rounded-full glass-premium electric-border mb-4 bg-black/40 backdrop-blur-xl">
                        <div className="flex items-center gap-2">
                            <StatusDots />
                            <span className="text-green-400 font-bold text-sm uppercase tracking-widest glow-text">Network Online</span>
                        </div>
                        <div className="h-6 w-px bg-white/10" />
                        <div className="flex items-center gap-2">
                            <Wifi size={16} className="text-cyan-400 animate-pulse" />
                            <span className="text-cyan-300 text-sm font-mono tracking-wider">Signal: {signalStrength}%</span>
                        </div>
                    </div>
                </section>

                {/* ═══════════════════ AVAILABILITY INFO ═══════════════════ */}
                <section className="mb-16">
                    <div className="grid md:grid-cols-2 gap-6">
                        {/* Office Hours */}
                        <div className="p-8 rounded-[2rem] glass-ultra holographic-overlay card-3d group relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="flex items-center gap-4 mb-6 relative z-10">
                                <div className="p-4 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500 shadow-lg shadow-cyan-500/20 group-hover:scale-110 transition-transform duration-500">
                                    <Clock size={24} className="text-white" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-white">Temporal Availability</h3>
                                    <p className="text-cyan-400/60 text-xs font-mono uppercase tracking-wider">Sync Windows</p>
                                </div>
                            </div>
                            <div className="space-y-4 relative z-10">
                                <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 group-hover:border-cyan-500/30 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                                        <span className="text-gray-200 font-medium">Mon - Fri</span>
                                    </div>
                                    <span className="text-cyan-300 font-mono">09:00 - 19:00 IST</span>
                                </div>
                                <div className="flex items-center justify-between p-4 rounded-xl bg-white/5 border border-white/5 group-hover:border-yellow-500/30 transition-colors">
                                    <div className="flex items-center gap-3">
                                        <div className="w-2 h-2 rounded-full bg-yellow-500" />
                                        <span className="text-gray-200 font-medium">Weekends</span>
                                    </div>
                                    <span className="text-yellow-300 font-mono">Asynchronous</span>
                                </div>
                            </div>
                        </div>

                        {/* Response Time */}
                        <div className="p-8 rounded-[2rem] glass-ultra holographic-overlay card-3d group relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="flex items-center gap-4 mb-6 relative z-10">
                                <div className="p-4 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-500 shadow-lg shadow-green-500/20 group-hover:scale-110 transition-transform duration-500">
                                    <MessageSquare size={24} className="text-white" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-bold text-white">Response Latency</h3>
                                    <p className="text-green-400/60 text-xs font-mono uppercase tracking-wider">Expected Delay</p>
                                </div>
                            </div>
                            <div className="flex items-end gap-2 mb-2 relative z-10">
                                <span className="text-5xl font-black text-white leading-none">&lt; 24</span>
                                <span className="text-xl font-bold text-green-400 mb-1">Hours</span>
                            </div>
                            <div className="w-full h-1.5 bg-white/10 rounded-full mb-4 overflow-hidden">
                                <div className="h-full bg-gradient-to-r from-green-400 to-emerald-600 w-[95%] animate-pulse" />
                            </div>
                            <p className="text-gray-400 text-sm relative z-10 flex items-center gap-2">
                                <Sparkles size={14} className="text-green-400" />
                                Priority given to <span className="text-white font-semibold">Partnership</span> inquiries.
                            </p>
                        </div>
                    </div>
                </section>

                {/* ═══════════════════ CONTACT GRID ═══════════════════ */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                    {/* Left: Contact Cards */}
                    <div className="space-y-6 stagger-fade-in">
                        {contactCards.map((card, idx) => (
                            <div
                                key={idx}
                                className={`group relative p-8 rounded-3xl glass-ultra overflow-hidden card-3d ${card.hoverBorder} transition-all`}
                            >
                                {/* Gradient overlay */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

                                {/* Header */}
                                <div className="flex items-start justify-between mb-6">
                                    <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${card.gradient} group-hover:scale-110 transition-transform duration-500 shadow-xl`}>
                                        <card.icon size={24} className="text-white" />
                                    </div>
                                    {idx === 1 && (
                                        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20">
                                            <Wifi size={12} className="text-green-500 animate-pulse" />
                                            <span className="text-green-400 text-xs font-bold uppercase tracking-wider">Online</span>
                                        </div>
                                    )}
                                </div>

                                <h3 className="text-2xl font-bold mb-2">{card.title}</h3>
                                <p className="text-gray-500 mb-4">{card.subtitle}</p>

                                {card.content && (
                                    card.link ? (
                                        <a href={card.link} className="text-white text-lg hover:text-cyan-400 transition-colors break-all group-hover:underline">
                                            {card.content}
                                        </a>
                                    ) : (
                                        <p className="text-gray-300 text-lg">{card.content}</p>
                                    )
                                )}

                                {card.socials && (
                                    <div className="flex flex-wrap gap-3">
                                        {card.socials.map((social, i) => (
                                            <a
                                                key={i}
                                                href={social.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={`flex items-center gap-2 px-5 py-3 rounded-full bg-white/5 border border-white/10 ${social.color} transition-all duration-300 group/social`}
                                            >
                                                <social.icon size={18} />
                                                <span className="font-semibold">{social.label}</span>
                                            </a>
                                        ))}
                                    </div>
                                )}

                                {/* Decoration */}
                                <div className={`absolute bottom-0 left-0 w-0 h-1.5 bg-gradient-to-r ${card.gradient} group-hover:w-full transition-all duration-700 rounded-full`} />
                            </div>
                        ))}
                    </div>

                    {/* Right: Contact Form */}
                    <div className="relative">
                        <div className="relative rounded-[2.5rem] overflow-hidden electric-border">
                            <div className="relative p-10 md:p-12 bg-gradient-to-br from-gray-900/80 via-black/90 to-gray-900/80 backdrop-blur-xl">
                                {/* Background effects */}
                                <div className="absolute inset-0 holographic-overlay" />
                                <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/10 rounded-full blur-[100px]" />
                                <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-500/10 rounded-full blur-[100px]" />

                                {/* Header */}
                                <div className="relative z-10 flex items-center gap-4 mb-10">
                                    <div className="p-3 rounded-xl bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30">
                                        <Send size={24} className="text-cyan-400" />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold">Transmission Form</h3>
                                        <p className="text-gray-500 text-sm">Secure neural channel</p>
                                    </div>
                                </div>

                                <form
                                    action="https://formspree.io/f/xojvorqd"
                                    method="POST"
                                    onSubmit={handleSubmit}
                                    className="relative z-10 space-y-6"
                                >
                                    <GlowingInput label="Identity" name="name" placeholder="Enter your name" />
                                    <GlowingInput label="Frequency (Email)" name="email" type="email" placeholder="your@email.com" />
                                    <GlowingInput label="Subject" name="subject" placeholder="Partnership / Inquiry / Protocol" />
                                    <GlowingInput label="Payload" name="message" type="textarea" placeholder="Type your message here..." rows={5} />

                                    <button
                                        type="submit"
                                        disabled={isSubmitting || submitSuccess}
                                        className={`w-full py-5 rounded-2xl text-white font-bold text-xl shadow-2xl transition-all duration-500 hover:scale-[1.02] disabled:cursor-not-allowed flex items-center justify-center gap-3 shine-sweep ${submitSuccess
                                            ? 'bg-gradient-to-r from-green-600 via-emerald-600 to-green-600 shadow-green-500/30'
                                            : 'bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 bg-[length:200%_100%] shadow-purple-500/30 hover:shadow-purple-500/50 disabled:opacity-50'
                                            }`}
                                        style={{ backgroundPosition: isSubmitting ? '100% 0%' : '0% 0%' }}
                                    >
                                        {submitSuccess ? (
                                            <>
                                                <CheckCircle size={24} className="text-white" />
                                                TRANSMISSION SENT!
                                            </>
                                        ) : isSubmitting ? (
                                            <>
                                                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                TRANSMITTING...
                                            </>
                                        ) : (
                                            <>
                                                <Radio size={20} />
                                                SEND TRANSMISSION
                                                <ArrowRight size={18} />
                                            </>
                                        )}
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ═══════════════════ BOTTOM CTA ═══════════════════ */}
                <section className="mt-20 text-center glass-premium rounded-3xl p-12">
                    <Zap size={48} className="text-yellow-500 mx-auto mb-6 animate-pulse" />
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">Need Immediate Support?</h2>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-8">
                        For urgent matters, reach out directly via email or social channels. Response time is typically within 24 hours.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        {['Quick Response', 'Secure Channel', 'Direct Access'].map((tag, i) => (
                            <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10">
                                <div className="w-2 h-2 rounded-full bg-green-500" />
                                <span className="text-gray-300 text-sm">{tag}</span>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
            <Footer />
        </div>
    );
}
