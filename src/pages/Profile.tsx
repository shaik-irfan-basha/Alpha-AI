import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    User, Mail, Calendar, Edit2, Camera, LogOut,
    Settings, ChevronRight, Copy, Check, Globe, MessageSquare, Brain, Sparkles,
    Share2, Download, FileText, BarChart3, Clock
} from 'lucide-react';
import ParticleBackground from '@/shared/components/ParticleBackground';
import Header from '@/shared/components/Header';
import Footer from '@/shared/components/Footer';
import { Input } from '@/shared/ui/input';
import { Label } from '@/shared/ui/label';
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
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

export default function Profile() {
    const { user, signOut, updateProfile } = useAuth();
    const navigate = useNavigate();

    // State
    const [name, setName] = useState('User');
    const [email, setEmail] = useState('');
    const [avatarUrl, setAvatarUrl] = useState('');
    const [loading, setLoading] = useState(false);
    const [joinDate, setJoinDate] = useState('2024');
    const [logoutOpen, setLogoutOpen] = useState(false);
    const [copied, setCopied] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [editName, setEditName] = useState('');
    const [editAvatarUrl, setEditAvatarUrl] = useState('');

    // Initialize data from user - PROPERLY HANDLE OAUTH PICTURE
    useEffect(() => {
        if (user) {
            // Get name from various possible OAuth fields
            const displayName = user.user_metadata?.full_name
                || user.user_metadata?.name
                || user.user_metadata?.display_name
                || user.email?.split('@')[0]
                || 'User';
            setName(displayName);
            setEditName(displayName);
            setEmail(user.email || '');

            // IMPORTANT: Get avatar from OAuth - Google uses 'picture', others may use 'avatar_url'
            const oauthPicture = user.user_metadata?.picture  // Google OAuth
                || user.user_metadata?.avatar_url             // Custom/uploaded
                || user.user_metadata?.avatar                 // Some providers
                || '';
            setAvatarUrl(oauthPicture);
            setEditAvatarUrl(oauthPicture);

            setJoinDate(new Date(user.created_at).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }));
        }
    }, [user]);

    const handleUpdate = async () => {
        setLoading(true);
        try {
            await updateProfile({
                display_name: editName,
                avatar_url: editAvatarUrl
            });
            setName(editName);
            setAvatarUrl(editAvatarUrl);
            setIsEditing(false);
            toast.success('Profile updated successfully!');
        } catch (error) {
            toast.error('Error updating profile');
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const copyUserId = () => {
        if (user?.id) {
            navigator.clipboard.writeText(user.id);
            setCopied(true);
            toast.success('User ID copied to clipboard');
            setTimeout(() => setCopied(false), 2000);
        }
    };

    // Get provider info
    const getProvider = () => {
        const provider = user?.app_metadata?.provider;
        if (provider === 'google') return { name: 'Google', color: 'text-red-400' };
        if (provider === 'github') return { name: 'GitHub', color: 'text-white' };
        return { name: 'Email', color: 'text-neon-blue' };
    };

    const providerInfo = getProvider();

    // Share profile link
    const handleShareProfile = () => {
        const profileUrl = `${window.location.origin}/profile`;
        navigator.clipboard.writeText(profileUrl);
        toast.success('Profile link copied to clipboard!');
    };

    // Download vCard
    const handleDownloadVCard = () => {
        const vCardData = `BEGIN:VCARD
VERSION:3.0
FN:${name}
EMAIL:${email}
NOTE:ALPHA AI User - Joined ${joinDate}
URL:${window.location.origin}
END:VCARD`;

        const blob = new Blob([vCardData], { type: 'text/vcard' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${name.replace(/\s+/g, '_')}_contact.vcf`;
        a.click();
        URL.revokeObjectURL(url);
        toast.success('vCard downloaded!');
    };

    // Export profile data
    const handleExportData = () => {
        const data = {
            profile: {
                name,
                email,
                userId: user?.id,
                joinDate,
                provider: providerInfo.name
            },
            settings,
            exportDate: new Date().toISOString()
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `alphaai_profile_export_${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);
        toast.success('Profile data exported!');
    };

    // Get settings info
    const settings = JSON.parse(localStorage.getItem('alphaai_settings') || '{}');

    return (
        <div className="min-h-screen relative bg-[#030303] text-white font-sans overflow-x-hidden selection:bg-neon-green/30 cursor-glow-container">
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
            <div className="fixed inset-0 pointer-events-none overflow-hidden z-[1] opacity-50">
                <div className="morphing-blob morphing-blob-1" />
                <div className="morphing-blob morphing-blob-2" />
                <div className="morphing-blob morphing-blob-3" />
            </div>

            <main className="relative z-10 pt-20 pb-20">
                {/* Cover Photo Area with Animated Gradient */}
                <div className="h-72 md:h-80 w-full relative overflow-hidden electric-border-bottom">
                    <div className="absolute inset-0 bg-gradient-to-r from-neon-purple/30 via-neon-blue/20 to-neon-green/30 animate-gradient-x" />
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072')] bg-cover bg-center opacity-40 mix-blend-overlay scale-110 animate-pulse-slow" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-[#030303]/60 to-transparent" />
                    <div className="absolute inset-0 holographic-overlay opacity-50" />
                </div>

                <div className="container mx-auto px-4 -mt-32 relative">
                    <div className="flex flex-col md:flex-row items-end gap-8 mb-8">
                        {/* Floating Avatar with Glow Effect */}
                        <div className="relative group">
                            {/* Orbital Rings */}
                            <div className="absolute inset-[-20px] border border-neon-green/30 rounded-full orbital-ring" style={{ animationDuration: '15s' }} />
                            <div className="absolute inset-[-40px] border border-neon-blue/20 rounded-full orbital-ring" style={{ animationDuration: '25s', animationDirection: 'reverse' }} />

                            <div className="absolute -inset-4 bg-gradient-to-br from-neon-green via-neon-blue to-neon-purple rounded-full blur-xl opacity-50 group-hover:opacity-100 transition-opacity animate-pulse" />

                            <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-full p-1.5 bg-gradient-to-br from-neon-green via-neon-blue to-neon-purple shadow-2xl z-10">
                                <div className="w-full h-full rounded-full overflow-hidden bg-black relative ring-4 ring-black/50">
                                    {avatarUrl ? (
                                        <img
                                            src={avatarUrl}
                                            alt={name}
                                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                            onError={(e) => {
                                                e.currentTarget.style.display = 'none';
                                            }}
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-neon-blue/20 to-neon-purple/20">
                                            <span className="text-5xl font-black font-mono text-white">
                                                {name.charAt(0).toUpperCase()}
                                            </span>
                                        </div>
                                    )}

                                    {/* Hover Edit Overlay */}
                                    <button
                                        onClick={() => setIsEditing(true)}
                                        className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all duration-300 cursor-pointer backdrop-blur-sm"
                                    >
                                        <div className="flex items-center gap-2 text-white font-bold tracking-widest uppercase text-sm">
                                            <Camera size={20} className="text-neon-blue" />
                                            <span>Initialize Edit</span>
                                        </div>
                                    </button>
                                </div>
                            </div>

                            {/* Online Status Indicator */}
                            {settings.showOnlineStatus !== false && (
                                <div className="absolute bottom-4 right-4 z-20 w-8 h-8 rounded-full border-4 border-black shadow-[0_0_20px_rgba(34,197,94,0.6)] bg-black flex items-center justify-center">
                                    <div className="w-4 h-4 bg-neon-green rounded-full animate-pulse shadow-[0_0_10px_#22c55e]" />
                                </div>
                            )}
                        </div>

                        {/* User Basic Info */}
                        <div className="flex-1 pb-4">
                            <div className="flex items-center gap-3 mb-2">
                                <h1 className="text-4xl md:text-5xl font-black text-white gradient-text-animated">
                                    {name}
                                </h1>
                                <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 border border-white/10">
                                    <Globe size={14} className={providerInfo.color} />
                                    <span className="text-xs text-gray-400">{providerInfo.name}</span>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-4 text-gray-400 text-sm md:text-base">
                                <span className="flex items-center gap-2">
                                    <Mail size={16} className="text-neon-blue" />
                                    {email}
                                </span>
                                <span className="hidden md:flex items-center gap-2">
                                    <Calendar size={16} className="text-neon-purple" />
                                    Joined {joinDate}
                                </span>
                            </div>

                            {/* User ID */}
                            <div className="mt-3 flex items-center gap-2">
                                <span className="text-xs text-gray-600 font-mono">ID: {user?.id?.slice(0, 8)}...</span>
                                <button onClick={copyUserId} className="text-gray-500 hover:text-white transition-colors">
                                    {copied ? <Check size={14} className="text-neon-green" /> : <Copy size={14} />}
                                </button>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="pb-4 flex flex-wrap gap-3">
                            <button
                                onClick={() => setIsEditing(true)}
                                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-neon-blue/50 hover:bg-neon-blue/10 transition-all text-gray-300 hover:text-white"
                            >
                                <Edit2 size={16} />
                                <span className="hidden md:inline">Edit Profile</span>
                            </button>
                            <button
                                onClick={() => navigate('/settings')}
                                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-neon-purple/50 hover:bg-neon-purple/10 transition-all text-gray-300 hover:text-white"
                            >
                                <Settings size={16} />
                                <span className="hidden md:inline">Settings</span>
                            </button>
                            <button
                                onClick={handleShareProfile}
                                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-neon-green/50 hover:bg-neon-green/10 transition-all text-gray-300 hover:text-white"
                                title="Share Profile"
                            >
                                <Share2 size={16} />
                                <span className="hidden lg:inline">Share</span>
                            </button>
                            <button
                                onClick={handleDownloadVCard}
                                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-500/50 hover:bg-cyan-500/10 transition-all text-gray-300 hover:text-white"
                                title="Download vCard"
                            >
                                <Download size={16} />
                                <span className="hidden lg:inline">vCard</span>
                            </button>
                            <button
                                onClick={handleExportData}
                                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-yellow-500/50 hover:bg-yellow-500/10 transition-all text-gray-300 hover:text-white"
                                title="Export Data"
                            >
                                <FileText size={16} />
                                <span className="hidden lg:inline">Export</span>
                            </button>
                        </div>
                    </div>

                    {/* Quick Actions Card */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        <div className="p-8 rounded-[2rem] glass-ultra holographic-overlay card-3d">
                            <h3 className="text-xl font-bold mb-6 text-white flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-neon-blue/20">
                                    <MessageSquare size={20} className="text-neon-blue" />
                                </div>
                                Execute Protocols
                            </h3>
                            <div className="space-y-2">
                                <button
                                    onClick={() => navigate('/dashboard')}
                                    className="w-full flex items-center justify-between p-3 hover:bg-white/5 rounded-xl text-gray-300 hover:text-white transition-all group"
                                >
                                    <span className="flex items-center gap-3">
                                        <Brain size={16} />
                                        Start New Chat
                                    </span>
                                    <ChevronRight size={16} className="text-neon-blue opacity-0 group-hover:opacity-100 transition-opacity" />
                                </button>
                                <button
                                    onClick={() => navigate('/jarvis')}
                                    className="w-full flex items-center justify-between p-3 hover:bg-neon-purple/10 rounded-xl text-gray-300 hover:text-neon-purple transition-all group"
                                >
                                    <span className="flex items-center gap-3">
                                        <Sparkles size={16} />
                                        Open JARVIS
                                    </span>
                                    <ChevronRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                </button>
                                <button
                                    onClick={() => setLogoutOpen(true)}
                                    className="w-full flex items-center justify-between p-3 hover:bg-red-500/10 rounded-xl text-red-400 transition-all group"
                                >
                                    <span className="flex items-center gap-3">
                                        <LogOut size={16} />
                                        Sign Out
                                    </span>
                                    <ChevronRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                </button>
                            </div>
                        </div>

                        {/* Account Info */}
                        <div className="p-8 rounded-[2rem] glass-ultra holographic-overlay card-3d">
                            <h3 className="text-xl font-bold mb-6 text-white flex items-center gap-3">
                                <div className="p-2 rounded-lg bg-neon-purple/20">
                                    <User size={20} className="text-neon-purple" />
                                </div>
                                Account Status
                            </h3>
                            <div className="space-y-4">
                                <div className="flex justify-between items-center py-3 border-b border-white/5">
                                    <span className="text-gray-400 font-mono text-sm uppercase tracking-wider">Plan Access</span>
                                    <div className="px-3 py-1 rounded-full bg-gradient-to-r from-neon-purple/20 to-neon-blue/20 border border-neon-purple/30 text-neon-blue font-bold text-xs uppercase tracking-wider">
                                        Pro Max
                                    </div>
                                </div>
                                <div className="flex justify-between items-center py-3 border-b border-white/5">
                                    <span className="text-gray-400 font-mono text-sm uppercase tracking-wider">Authentication</span>
                                    <span className="text-white font-bold">{providerInfo.name}</span>
                                </div>
                                <div className="flex justify-between items-center py-3 border-b border-white/5">
                                    <span className="text-gray-400 font-mono text-sm uppercase tracking-wider">Inception Date</span>
                                    <span className="text-white font-mono">{joinDate}</span>
                                </div>
                                <div className="flex justify-between items-center py-3">
                                    <span className="text-gray-400 font-mono text-sm uppercase tracking-wider">System Status</span>
                                    <span className="flex items-center gap-2 text-neon-green font-bold text-sm uppercase tracking-wider glow-text">
                                        <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
                                        Operational
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />

            {/* Edit Profile Dialog */}
            <AlertDialog open={isEditing} onOpenChange={setIsEditing}>
                <AlertDialogContent className="bg-cyber-black border border-neon-blue/20 text-white max-w-lg">
                    <AlertDialogHeader>
                        <AlertDialogTitle className="font-audiowide text-neon-blue flex items-center gap-2">
                            <Edit2 size={20} />
                            Edit Profile
                        </AlertDialogTitle>
                    </AlertDialogHeader>

                    <div className="space-y-6 py-4">
                        <div className="space-y-2">
                            <Label className="text-gray-300">Display Name</Label>
                            <Input
                                value={editName}
                                onChange={(e) => setEditName(e.target.value)}
                                className="bg-white/5 border-white/10 focus:border-neon-blue"
                                placeholder="Your display name"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label className="text-gray-300">Avatar URL</Label>
                            <Input
                                value={editAvatarUrl}
                                onChange={(e) => setEditAvatarUrl(e.target.value)}
                                className="bg-white/5 border-white/10 focus:border-neon-blue"
                                placeholder="https://example.com/avatar.jpg"
                            />
                            <p className="text-xs text-gray-500">Leave empty to use your OAuth provider's profile picture</p>
                        </div>

                        {editAvatarUrl && (
                            <div className="flex justify-center">
                                <img
                                    src={editAvatarUrl}
                                    alt="Preview"
                                    className="w-20 h-20 rounded-full object-cover border-2 border-neon-blue/50"
                                    onError={(e) => e.currentTarget.style.display = 'none'}
                                />
                            </div>
                        )}
                    </div>

                    <AlertDialogFooter>
                        <AlertDialogCancel className="bg-white/5 border-white/10 text-white hover:bg-white/10">
                            Cancel
                        </AlertDialogCancel>
                        <AlertDialogAction
                            onClick={handleUpdate}
                            disabled={loading}
                            className="bg-neon-blue hover:bg-neon-blue/80 text-white border-0"
                        >
                            {loading ? 'Saving...' : 'Save Changes'}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

            {/* Logout Confirmation Dialog */}
            <AlertDialog open={logoutOpen} onOpenChange={setLogoutOpen}>
                <AlertDialogContent className="bg-cyber-black border border-neon-blue/20 text-white">
                    <AlertDialogHeader>
                        <AlertDialogTitle className="font-audiowide text-neon-blue">Confirm Logout</AlertDialogTitle>
                        <AlertDialogDescription className="text-gray-400">
                            Are you sure you want to sign out of ALPHA AI?
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel className="bg-transparent border-neon-blue/20 text-gray-300 hover:bg-neon-blue/10 hover:text-white">
                            Cancel
                        </AlertDialogCancel>
                        <AlertDialogAction
                            onClick={() => signOut()}
                            className="bg-neon-blue/20 text-neon-blue border border-neon-blue hover:bg-neon-blue hover:text-cyber-black"
                        >
                            Logout
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
