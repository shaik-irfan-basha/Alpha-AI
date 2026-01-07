
import Header from '@/shared/components/Header';
import ParticleBackground from '@/shared/components/ParticleBackground';
import { Shield, Lock, Eye, Server, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Privacy() {
    const navigate = useNavigate();

    const sections = [
        {
            icon: Eye,
            title: "1. Information We Collect",
            content: "We collect only minimal information necessary to provide our services, such as email addresses for account creation. We do NOT store your chat history or personal prompts on our servers permanently."
        },
        {
            icon: Server,
            title: "2. How We Use Your Information",
            content: "We use your information to facilitate access to the AI models and to maintain the security of the platform."
        },
        {
            icon: Lock,
            title: "3. Data Security",
            content: "We implement enterprise-grade security measures to protect your data from unauthorized access. All communications are encrypted using AES-256 encryption."
        },
        {
            icon: Shield,
            title: "4. Your Rights",
            content: "You have the right to access, modify, or delete your personal data at any time. Contact us to exercise these rights."
        }
    ];

    return (
        <div className="min-h-screen bg-[#030303] text-white font-sans overflow-x-hidden cursor-glow-container">
            <ParticleBackground />
            <Header />

            {/* ULTRA MORPHING BLOB BACKGROUNDS */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
                <div className="morphing-blob morphing-blob-1" />
                <div className="morphing-blob morphing-blob-2" />
            </div>

            {/* Floating particles */}
            <div className="fixed inset-0 pointer-events-none z-[1]">
                {Array.from({ length: 12 }).map((_, i) => (
                    <div
                        key={i}
                        className="floating-particle"
                        style={{
                            left: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 8}s`,
                            animationDuration: `${7 + Math.random() * 5}s`,
                            width: `${2 + Math.random() * 3}px`,
                            height: `${2 + Math.random() * 3}px`,
                            background: `rgba(6, 182, 212, ${0.4 + Math.random() * 0.3})`,
                        }}
                    />
                ))}
            </div>

            {/* Aurora background */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden z-[2]">
                <div className="absolute inset-0 aurora-bg opacity-20" />
            </div>

            <main className="relative z-10 pt-32 pb-16 px-4 max-w-4xl mx-auto">
                {/* Back Button */}
                <button
                    onClick={() => navigate(-1)}
                    className="group flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors"
                >
                    <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
                    Back
                </button>

                {/* Hero */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center justify-center p-4 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 mb-6">
                        <Shield size={40} className="text-cyan-400" />
                    </div>
                    <h1 className="text-5xl md:text-6xl font-audiowide mb-4">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Privacy</span> Policy
                    </h1>
                    <p className="text-gray-400 text-lg">Last Updated: January 1, 2026</p>
                    <p className="text-gray-300 mt-4 max-w-2xl mx-auto leading-relaxed">
                        Welcome to ALPHA AI. We respect your privacy and are committed to protecting your personal data.
                    </p>
                </div>

                {/* Sections */}
                <div className="space-y-8">
                    {sections.map((section, idx) => (
                        <div
                            key={idx}
                            className="group p-8 rounded-3xl glass-premium hover:bg-white/[0.06] transition-all duration-500 electric-border"
                        >
                            <div className="flex items-start gap-6">
                                <div className="p-3 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/20">
                                    <section.icon size={24} className="text-cyan-400" />
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold text-white mb-4 font-audiowide">{section.title}</h2>
                                    <p className="text-gray-300 leading-relaxed">{section.content}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}
