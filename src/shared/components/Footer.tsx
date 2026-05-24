import { Github, Linkedin, Mail } from 'lucide-react';

export default function Footer() {
    return (
        <footer className="relative mt-20 border-t border-neon-green/20 bg-cyber-black/50 backdrop-blur-md">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Brand */}
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <img
                                src="/assets/alpha-lion-logo-side-hq.png"
                                alt="ALPHA AI Logo"
                                className="w-12 h-12 object-contain drop-shadow-[0_0_5px_rgba(56,189,248,0.5)] mix-blend-screen"
                            />
                            <h3 className="text-xl font-audiowide font-bold neon-text">ALPHA AI</h3>
                        </div>
                        <p className="text-gray-400 text-sm">
                            Unified Intelligence Platform powered by the world's top 10 LLMs.
                        </p>
                    </div>

                    {/* Creator Info */}
                    <div>
                        <h4 className="text-lg font-orbitron font-bold text-neon-blue mb-4">Created By</h4>
                        <p className="text-gray-300 font-semibold mb-2">Shaik Irfan Basha</p>
                        <div className="flex gap-4">
                            <a
                                href="mailto:muhammadirfanbasha@gmail.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-neon-green transition-colors"
                                aria-label="Email"
                            >
                                <Mail size={20} />
                            </a>
                            <a
                                href="https://github.com/shaik-irfan-basha"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-neon-green transition-colors"
                                aria-label="GitHub"
                            >
                                <Github size={20} />
                            </a>
                            <a
                                href="https://www.linkedin.com/in/shaik-irfan-basha"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-neon-green transition-colors"
                                aria-label="LinkedIn"
                            >
                                <Linkedin size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-orbitron font-bold text-neon-purple mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <a href="/about" className="text-gray-400 hover:text-neon-green transition-colors">
                                    About ALPHA AI
                                </a>
                            </li>
                            <li>
                                <a href="/contact" className="text-gray-400 hover:text-neon-green transition-colors">
                                    Contact Us
                                </a>
                            </li>
                            <li>
                                <a href="/dashboard" className="text-gray-400 hover:text-neon-green transition-colors">
                                    Dashboard
                                </a>
                            </li>
                            <li>
                                <a href="/jarvis" className="text-gray-400 hover:text-neon-green transition-colors">
                                    JARVIS Superchat
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-8 pt-8 border-t border-neon-green/10 text-center">
                    <p className="text-gray-500 text-sm">
                        © 2025 ALPHA AI. Created by Shaik Irfan Basha. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
