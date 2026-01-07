
import { useNavigate } from 'react-router-dom';
import Header from '@/shared/components/Header';
import ParticleBackground from '@/shared/components/ParticleBackground';
import { Home, ArrowLeft, AlertTriangle, Zap } from 'lucide-react';
import NeonButton from '@/shared/components/NeonButton';

export default function NotFoundPage() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-[#030303] text-white font-sans overflow-hidden cursor-glow-container">
            <ParticleBackground />
            <Header />

            {/* ULTRA MORPHING BLOB BACKGROUNDS */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
                <div className="morphing-blob morphing-blob-1" />
                <div className="morphing-blob morphing-blob-2" />
            </div>

            {/* Floating particles */}
            <div className="fixed inset-0 pointer-events-none z-[1]">
                {Array.from({ length: 15 }).map((_, i) => (
                    <div
                        key={i}
                        className="floating-particle"
                        style={{
                            left: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random() * 8}s`,
                            animationDuration: `${7 + Math.random() * 5}s`,
                            width: `${2 + Math.random() * 3}px`,
                            height: `${2 + Math.random() * 3}px`,
                            background: `rgba(239, 68, 68, ${0.4 + Math.random() * 0.3})`,
                        }}
                    />
                ))}
            </div>

            {/* Aurora background */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden z-[2]">
                <div className="absolute inset-0 aurora-bg opacity-20" />
            </div>

            <main className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-4">
                <div className="space-y-8 max-w-xl animate-in fade-in zoom-in duration-700">
                    {/* Glitch 404 Effect */}
                    <div className="relative">
                        <h1
                            className="text-[12rem] md:text-[16rem] font-audiowide font-black leading-none text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-orange-500 to-red-500 animate-gradient-xy glitch-text"
                            data-text="404"
                        >
                            404
                        </h1>
                        <div className="absolute inset-0 bg-red-500/10 blur-[100px] rounded-full" />
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center justify-center gap-3">
                            <AlertTriangle size={24} className="text-red-500 animate-pulse" />
                            <h2 className="text-3xl md:text-4xl font-bold text-white font-audiowide">
                                SYSTEM <span className="text-red-500">ERROR</span>
                            </h2>
                            <AlertTriangle size={24} className="text-red-500 animate-pulse" />
                        </div>
                        <p className="text-xl text-gray-400 max-w-md mx-auto leading-relaxed">
                            The neural pathway you're seeking has been <span className="text-red-400">disconnected</span> or never existed in this dimension.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
                        <NeonButton
                            variant="green"
                            onClick={() => navigate('/')}
                            className="group min-w-[200px] py-4"
                        >
                            <Home size={20} className="mr-2" />
                            Return Home
                            <Zap size={16} className="ml-2 group-hover:animate-pulse" />
                        </NeonButton>
                        <NeonButton
                            variant="purple"
                            onClick={() => navigate(-1)}
                            className="group min-w-[200px] py-4"
                        >
                            <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" />
                            Go Back
                        </NeonButton>
                    </div>

                    {/* Decorative scan line */}
                    <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-5">
                        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(255,255,255,0.03)_2px,rgba(255,255,255,0.03)_4px)]" />
                    </div>
                </div>
            </main>
        </div>
    );
}
