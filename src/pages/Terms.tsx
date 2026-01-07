
import Header from '@/shared/components/Header';
import ParticleBackground from '@/shared/components/ParticleBackground';
import { FileText, CheckCircle, AlertCircle, Scale, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Terms() {
    const navigate = useNavigate();

    const sections = [
        {
            icon: CheckCircle,
            title: "1. Acceptance of Terms",
            content: "By accessing ALPHA AI, you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, you may not use our services."
        },
        {
            icon: Scale,
            title: "2. Usage Guidelines",
            content: "You agree not to use ALPHA AI for any illegal or harmful activities. We reserve the right to terminate accounts that violate this policy."
        },
        {
            icon: AlertCircle,
            title: "3. Disclaimer",
            content: "ALPHA AI is provided \"as is\" without any warranties. We are not responsible for the accuracy of AI-generated content. Always verify critical information independently."
        },
        {
            icon: FileText,
            title: "4. Modifications",
            content: "We reserve the right to modify these terms at any time. Continued use of ALPHA AI after changes constitutes acceptance of the new terms."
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
                            background: `rgba(168, 85, 247, ${0.4 + Math.random() * 0.3})`,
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
                    <div className="inline-flex items-center justify-center p-4 rounded-2xl bg-purple-500/10 border border-purple-500/20 mb-6">
                        <FileText size={40} className="text-purple-400" />
                    </div>
                    <h1 className="text-5xl md:text-6xl font-audiowide mb-4">
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">Terms</span> of Service
                    </h1>
                    <p className="text-gray-400 text-lg">Last Updated: January 1, 2026</p>
                </div>

                {/* Sections */}
                <div className="space-y-8">
                    {sections.map((section, idx) => (
                        <div
                            key={idx}
                            className="group p-8 rounded-3xl glass-premium hover:bg-white/[0.06] transition-all duration-500 electric-border"
                        >
                            <div className="flex items-start gap-6">
                                <div className="p-3 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/20">
                                    <section.icon size={24} className="text-purple-400" />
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
