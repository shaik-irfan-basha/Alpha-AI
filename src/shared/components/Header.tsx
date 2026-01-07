
import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, User, LogOut, Settings, LayoutDashboard } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';
import NeonButton from './NeonButton';
import { cn } from '@/shared/lib/utils';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/shared/ui/avatar";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/shared/ui/alert-dialog";

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [showLogoutDialog, setShowLogoutDialog] = useState(false);
    const { user, signOut } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    // Scroll effect detection
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const isActive = (path: string) => location.pathname === path;

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Dashboard', path: '/dashboard' },
        { name: 'JARVIS', path: '/jarvis' },
        { name: 'About', path: '/about' },
        { name: 'Contact', path: '/contact' },
    ];

    const handleLogout = async () => {
        await signOut();
        setShowLogoutDialog(false);
        navigate('/');
    };

    return (
        <>
            <header
                className={cn(
                    "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b",
                    isScrolled
                        ? "bg-black/80 backdrop-blur-xl border-white/10 py-3 shadow-[0_0_20px_rgba(0,0,0,0.5)]"
                        : "bg-transparent border-transparent py-6"
                )}
            >
                <div className="w-full px-6 md:px-12 flex items-center justify-between">

                    {/* Logo & Brand */}
                    <Link to="/" className="flex items-center gap-3 group">
                        <div className="relative">
                            <div className="absolute inset-0 bg-neon-blue/30 blur-md rounded-full group-hover:animate-pulse"></div>
                            <img
                                src="/assets/alpha-lion-symbol-hq.png"
                                alt="ALPHA Logo"
                                className="w-12 h-12 object-contain relative z-10 mix-blend-screen transition-transform duration-500 group-hover:scale-110"
                            />
                        </div>
                        <span className="font-audiowide font-bold text-2xl tracking-wider">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ff9d] to-[#00bfff]">ALPHA</span>{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00bfff] to-[#a855f7]">AI</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={cn(
                                    "font-audiowide text-sm tracking-wide transition-all duration-300 relative group uppercase",
                                    isActive(link.path) ? "text-white" : "text-gray-400 hover:text-white"
                                )}
                            >
                                {link.name}
                                <span className={cn(
                                    "absolute -bottom-1 left-0 w-full h-0.5 bg-gradient-to-r from-neon-green to-neon-blue transform scale-x-0 transition-transform duration-300 group-hover:scale-x-100",
                                    isActive(link.path) && "scale-x-100"
                                )}></span>
                            </Link>
                        ))}
                    </nav>

                    {/* Auth Actions */}
                    <div className="hidden md:flex items-center gap-4">
                        {user ? (
                            <div className="flex items-center gap-4">
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <button className="relative group flex items-center gap-3 pl-1 pr-6 py-1 rounded-full bg-black/40 border border-white/5 hover:border-cyan-500/50 transition-all duration-300">
                                            {/* Tech decoration lines */}
                                            <div className="absolute inset-0 rounded-full border border-white/5 group-hover:border-cyan-500/30 transition-colors pointer-events-none" />
                                            <div className="absolute -inset-px rounded-full bg-gradient-to-r from-cyan-500/0 via-cyan-500/30 to-purple-500/0 opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-500" />

                                            {/* Avatar Container */}
                                            <div className="relative">
                                                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-500 to-purple-500 animate-spin-slow opacity-0 group-hover:opacity-100 blur-[2px]" />
                                                <Avatar key={user.email} className="h-10 w-10 border-2 border-white/10 group-hover:border-transparent relative z-10 transition-all duration-300">
                                                    <AvatarImage
                                                        src={user.user_metadata?.picture || user.user_metadata?.avatar_url || `https://api.dicebear.com/9.x/avataaars/svg?seed=${user.email || 'default'}`}
                                                        alt={user.user_metadata?.full_name || user.email || 'User'}
                                                        className="object-cover"
                                                    />
                                                    <AvatarFallback className="bg-cyan-950 text-cyan-400 font-bold font-mono">
                                                        {(user.user_metadata?.full_name || user.user_metadata?.name || user.email)?.charAt(0)?.toUpperCase() || 'U'}
                                                    </AvatarFallback>
                                                </Avatar>
                                                {/* Status Dot */}
                                                <div className="absolute bottom-0 right-0 h-3 w-3 bg-black rounded-full flex items-center justify-center z-20">
                                                    <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.8)]" />
                                                </div>
                                            </div>

                                            {/* User Info */}
                                            <div className="flex flex-col items-start text-left relative z-10">
                                                <span className="text-sm font-bold text-gray-200 group-hover:text-cyan-400 transition-colors font-orbitron tracking-wide shadow-black drop-shadow-md">
                                                    {user.user_metadata?.full_name || user.user_metadata?.name || user.email?.split('@')[0]}
                                                </span>
                                                <div className="flex items-center gap-2">
                                                    <span className="text-[9px] text-gray-500 group-hover:text-cyan-600 font-mono uppercase tracking-[0.2em] transition-colors">
                                                        ID: {user.id.slice(0, 4)}...
                                                    </span>
                                                </div>
                                            </div>

                                            {/* Animated Corner accent */}
                                            <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white/20 rounded-tr-sm opacity-0 group-hover:opacity-100 transition-opacity" />
                                            <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white/20 rounded-bl-sm opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end" className="w-56 bg-[#0a0a0a] border-white/10 text-gray-200">
                                        <DropdownMenuLabel>My Account</DropdownMenuLabel>
                                        <DropdownMenuSeparator className="bg-white/10" />
                                        <DropdownMenuItem onClick={() => navigate('/dashboard')} className="cursor-pointer hover:bg-white/10 hover:text-white focus:bg-white/10 focus:text-white">
                                            <LayoutDashboard className="w-4 h-4 mr-2 text-neon-blue" />
                                            Dashboard
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => navigate('/profile')} className="cursor-pointer hover:bg-white/10 hover:text-white focus:bg-white/10 focus:text-white">
                                            <User className="w-4 h-4 mr-2 text-neon-purple" />
                                            Profile
                                        </DropdownMenuItem>
                                        <DropdownMenuItem onClick={() => navigate('/settings')} className="cursor-pointer hover:bg-white/10 hover:text-white focus:bg-white/10 focus:text-white">
                                            <Settings className="w-4 h-4 mr-2 text-neon-green" />
                                            Settings
                                        </DropdownMenuItem>
                                        <DropdownMenuSeparator className="bg-white/10" />
                                        <DropdownMenuItem onClick={() => setShowLogoutDialog(true)} className="cursor-pointer hover:bg-red-500/10 hover:text-red-400 focus:bg-red-500/10 focus:text-red-400">
                                            <LogOut className="w-4 h-4 mr-2" />
                                            Log out
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        ) : (
                            <>
                                <NeonButton
                                    variant="cyan"
                                    size="sm"
                                    onClick={() => navigate('/login')}
                                    className="min-w-[100px] font-audiowide tracking-wider"
                                >
                                    LOGIN
                                </NeonButton>
                                <NeonButton
                                    variant="green"
                                    size="sm"
                                    onClick={() => navigate('/signup')}
                                    className="min-w-[110px] font-audiowide tracking-wider"
                                >
                                    SIGN UP
                                </NeonButton>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Toggle */}
                    <button
                        className="md:hidden p-2 text-white hover:text-neon-green transition-colors"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X /> : <Menu />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="absolute top-full left-0 w-full bg-black/95 backdrop-blur-xl border-b border-white/10 p-6 md:hidden animate-in slide-in-from-top-4 fade-in duration-300">
                        <nav className="flex flex-col gap-4">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className="text-lg font-audiowide text-gray-300 hover:text-neon-green transition-colors"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="h-px bg-white/10 my-2"></div>
                            {user ? (
                                <>
                                    <div className="flex items-center gap-3 p-2 rounded-lg bg-white/5">
                                        <Avatar className="h-8 w-8 border-2 border-neon-green">
                                            <AvatarImage src={user.user_metadata?.picture || user.user_metadata?.avatar_url || `https://api.dicebear.com/9.x/avataaars/svg?seed=${user.email}`} />
                                            <AvatarFallback className="font-audiowide">{(user.user_metadata?.full_name || user.user_metadata?.name || user.email)?.charAt(0)?.toUpperCase() || 'U'}</AvatarFallback>
                                        </Avatar>
                                        <span className="text-sm font-bold text-white">{user.user_metadata?.full_name || user.user_metadata?.display_name || user.email}</span>
                                    </div>
                                    <button
                                        onClick={() => { setShowLogoutDialog(true); setIsMobileMenuOpen(false); }}
                                        className="text-left text-red-400 font-audiowide hover:text-red-300 transition-colors"
                                    >
                                        LOG OUT
                                    </button>
                                </>
                            ) : (
                                <div className="flex flex-col gap-3">
                                    <NeonButton variant="cyan" fullWidth onClick={() => { navigate('/login'); setIsMobileMenuOpen(false); }}>LOGIN</NeonButton>
                                    <NeonButton variant="green" fullWidth onClick={() => { navigate('/signup'); setIsMobileMenuOpen(false); }}>SIGN UP</NeonButton>
                                </div>
                            )}
                        </nav>
                    </div>
                )}
            </header>

            {/* Logout Confirmation Dialog */}
            <AlertDialog open={showLogoutDialog} onOpenChange={setShowLogoutDialog}>
                <AlertDialogContent className="bg-[#0a0a0a] border border-white/10 text-white">
                    <AlertDialogHeader>
                        <AlertDialogTitle className="font-audiowide text-neon-blue">Confirm Logout</AlertDialogTitle>
                        <AlertDialogDescription className="text-gray-400">
                            Are you sure you want to end your session? You will need to login again to access ALPHA AI.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel className="bg-white/5 border-white/10 text-white hover:bg-white/10 hover:text-white">Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleLogout} className="bg-red-600 hover:bg-red-700 text-white border-0">Log Out</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    );
}
