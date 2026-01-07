import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, Github, Chrome, Eye, EyeOff } from 'lucide-react';
import ParticleBackground from '@/shared/components/ParticleBackground';
import Header from '@/shared/components/Header';
import NeonButton from '@/shared/components/NeonButton';
import NeonCard from '@/shared/components/NeonCard';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

export default function Login() {
    const { signIn, signInWithOAuth } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [rememberMe, setRememberMe] = useState(true);

    // Load saved email if remember me was checked
    useEffect(() => {
        const savedEmail = localStorage.getItem('alphaai_remember_email');
        if (savedEmail) setEmail(savedEmail);
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            const { error } = await signIn(email, password);

            if (error) {
                toast.error('Invalid email or password. Please try again.');
            } else {
                // Save email if remember me is checked
                if (rememberMe) {
                    localStorage.setItem('alphaai_remember_email', email);
                } else {
                    localStorage.removeItem('alphaai_remember_email');
                }
                toast.success('Welcome back to ALPHA AI!');
            }
        } catch (error) {
            toast.error('Unable to sign in. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleOAuthLogin = async (provider: 'google' | 'github' | 'azure') => {
        try {
            await signInWithOAuth(provider);
        } catch (error) {
            // Check for specific network/DNS errors which indicate bad config
            if (error instanceof Error && error.message.includes('network')) {
                toast.error('Connection Error: Please check Supabase configuration.');
            } else {
                toast.error(`Unable to sign in with ${provider}.`);
            }
        }
    };

    return (
        <div className="min-h-screen relative bg-[#030303] cursor-glow-container">
            <ParticleBackground />
            <Header />

            {/* ULTRA FUTURISTIC BACKGROUND LAYERS */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden z-[0]">
                {/* Cyber Grid Floor */}
                <div className="absolute inset-0 opacity-20" style={{
                    backgroundImage: `linear-gradient(90deg, rgba(56, 189, 248, 0.05) 1px, transparent 1px), linear-gradient(rgba(56, 189, 248, 0.05) 1px, transparent 1px)`,
                    backgroundSize: '40px 40px',
                    transform: 'perspective(1000px) rotateX(60deg) translateY(100px)',
                    transformOrigin: 'center bottom'
                }} />

                {/* Scan Lines Overlay */}
                <div className="absolute inset-0 z-[100] opacity-10 pointer-events-none" style={{
                    backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(56, 189, 248, 0.03) 2px, rgba(56, 189, 248, 0.03) 4px)',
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
            </div>

            <main className="relative z-10 pt-32 pb-20">
                <div className="container mx-auto px-4">
                    <div className="max-w-md mx-auto">
                        <NeonCard variant="blue">
                            <div className="text-center mb-8">
                                <div className="flex flex-col items-center justify-center mb-4">
                                    <img
                                        src="/assets/alpha-lion-symbol-hq.png"
                                        alt="ALPHA AI"
                                        className="h-32 w-32 object-contain mix-blend-screen drop-shadow-[0_0_15px_rgba(56,189,248,0.5)]"
                                    />
                                    <h1 className="text-4xl font-audiowide font-bold mt-2 gradient-text">
                                        ALPHA AI
                                    </h1>
                                </div>
                                <h2 className="text-xl text-gray-400 font-orbitron">
                                    Welcome Back
                                </h2>
                            </div>

                            {/* OAuth Buttons */}
                            <div className="space-y-3 mb-6">
                                <NeonButton
                                    type="button"
                                    variant="green"
                                    size="lg"
                                    className="w-full"
                                    onClick={() => handleOAuthLogin('google')}
                                >
                                    <Chrome size={20} className="mr-2" />
                                    Continue with Google
                                </NeonButton>

                                <NeonButton
                                    type="button"
                                    variant="purple"
                                    size="lg"
                                    className="w-full"
                                    onClick={() => handleOAuthLogin('github')}
                                >
                                    <Github size={20} className="mr-2" />
                                    Continue with GitHub
                                </NeonButton>

                                <NeonButton
                                    type="button"
                                    variant="blue"
                                    size="lg"
                                    className="w-full"
                                    onClick={() => handleOAuthLogin('azure')}
                                >
                                    <svg className="w-5 h-5 mr-2" viewBox="0 0 23 23" fill="currentColor">
                                        <path d="M0 0h10.931v10.931H0zm12.069 0H23v10.931H12.069zM0 12.069h10.931V23H0zm12.069 0H23V23H12.069z" />
                                    </svg>
                                    Continue with Microsoft
                                </NeonButton>
                            </div>

                            <div className="relative mb-6">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-neon-blue/30"></div>
                                </div>
                                <div className="relative flex justify-center text-sm">
                                    <span className="px-4 bg-cyber-navy text-gray-400">Or continue with email</span>
                                </div>
                            </div>



                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <Label htmlFor="email" className="text-neon-green mb-2 block">
                                        Email Address
                                    </Label>
                                    <div className="relative">
                                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                        <Input
                                            id="email"
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            className="pl-10 bg-cyber-navy/50 border-neon-blue/30 text-white focus:border-neon-blue"
                                            placeholder="your@email.com"
                                            required
                                            disabled={loading}
                                        />
                                    </div>
                                </div>

                                <div>
                                    <Label htmlFor="password" className="text-neon-green mb-2 block">
                                        Password
                                    </Label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                                        <Input
                                            id="password"
                                            type={showPassword ? "text" : "password"}
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            className="pl-10 pr-10 bg-cyber-navy/50 border-neon-blue/30 text-white focus:border-neon-blue"
                                            placeholder="••••••••"
                                            required
                                            disabled={loading}
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setShowPassword(!showPassword)}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                                        >
                                            {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                        </button>
                                    </div>
                                </div>

                                {/* Remember Me & Forgot Password */}
                                <div className="flex items-center justify-between">
                                    <label className="flex items-center gap-2 cursor-pointer group">
                                        <input
                                            type="checkbox"
                                            checked={rememberMe}
                                            onChange={(e) => setRememberMe(e.target.checked)}
                                            className="w-4 h-4 rounded border-neon-blue/30 bg-cyber-navy/50 text-neon-blue focus:ring-neon-blue/50"
                                        />
                                        <span className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors">Remember me</span>
                                    </label>
                                    <button
                                        type="button"
                                        className="text-sm text-gray-500 hover:text-neon-blue transition-colors"
                                        onClick={() => toast.info('Password reset link will be sent to your email')}
                                    >
                                        Forgot password?
                                    </button>
                                </div>

                                <NeonButton
                                    type="submit"
                                    variant="blue"
                                    size="lg"
                                    className="w-full"
                                    disabled={loading}
                                >
                                    {loading ? 'Signing in...' : 'Sign In'}
                                </NeonButton>
                            </form>

                            <div className="mt-6 text-center">
                                <p className="text-gray-400">
                                    Don't have an account?{' '}
                                    <Link to="/signup" className="text-neon-green hover:text-neon-blue transition-colors">
                                        Sign up
                                    </Link>
                                </p>
                            </div>
                        </NeonCard>
                    </div>
                </div>
            </main>
        </div>
    );
}
