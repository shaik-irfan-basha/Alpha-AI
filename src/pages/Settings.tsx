import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    Settings as SettingsIcon, Bell, Shield, Database,
    Trash2, Download, AlertTriangle, ChevronRight,
    Volume2, Save, Eye, Key, Globe, MessageSquare, Brain, Clock
} from 'lucide-react';
import ParticleBackground from '@/shared/components/ParticleBackground';
import Header from '@/shared/components/Header';
import Footer from '@/shared/components/Footer';
import { Switch } from '@/shared/ui/switch';
import { Label } from '@/shared/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/ui/tabs";
import { Slider } from "@/shared/ui/slider";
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

// Settings Section Component
const SettingsSection = ({ icon: Icon, title, description, children, variant = 'default' }: {
    icon: any;
    title: string;
    description?: string;
    children: React.ReactNode;
    variant?: 'default' | 'danger';
}) => (
    <div className={`p-8 rounded-[2rem] glass-ultra holographic-overlay transition-all duration-500 hover:scale-[1.01] ${variant === 'danger'
        ? 'border-red-500/20 hover:border-red-500/40' // Keep red for danger, but use glass styles implicitly
        : '' // Default handled by glass-ultra
        }`}>
        {/* Danger Variant Glow Override */}
        {variant === 'danger' && <div className="absolute inset-0 bg-red-500/5 pointer-events-none rounded-[2rem]" />}

        <div className="flex items-start gap-5 mb-8 relative z-10">
            <div className={`p-4 rounded-2xl shadow-lg transform transition-transform duration-500 hover:rotate-12 ${variant === 'danger'
                ? 'bg-gradient-to-br from-red-500 to-orange-600 text-white shadow-red-500/20'
                : 'bg-gradient-to-br from-neon-blue to-neon-purple text-white shadow-neon-blue/20'
                }`}>
                <Icon size={24} />
            </div>
            <div className="flex-1">
                <h3 className={`text-xl font-bold mb-1 ${variant === 'danger' ? 'text-red-400' : 'text-white'
                    }`}>{title}</h3>
                {description && <p className="text-sm text-gray-400 font-medium">{description}</p>}
            </div>
        </div>
        <div className="space-y-6 relative z-10">
            {children}
        </div>
    </div>
);

// Toggle Row Component
const ToggleRow = ({ label, description, checked, onChange, disabled = false }: {
    label: string;
    description?: string;
    checked: boolean;
    onChange: (checked: boolean) => void;
    disabled?: boolean;
}) => (
    <div className="flex items-center justify-between py-3 border-b border-white/5 last:border-0">
        <div className="flex-1 pr-4">
            <p className={`font-medium ${disabled ? 'text-gray-500' : 'text-white'}`}>{label}</p>
            {description && <p className="text-xs text-gray-500 mt-0.5">{description}</p>}
        </div>
        <Switch checked={checked} onCheckedChange={onChange} disabled={disabled} />
    </div>
);

// Load settings from localStorage
const loadSettings = () => {
    try {
        const saved = localStorage.getItem('alphaai_settings');
        return saved ? JSON.parse(saved) : null;
    } catch {
        return null;
    }
};

export default function Settings() {
    const { user, signOut } = useAuth();
    const navigate = useNavigate();

    // Load saved settings or use defaults
    const savedSettings = loadSettings();

    // Notification Settings - FUNCTIONAL: affects toast notifications
    const [soundEnabled, setSoundEnabled] = useState(savedSettings?.soundEnabled ?? true);
    const [notifyNewFeatures, setNotifyNewFeatures] = useState(savedSettings?.notifyNewFeatures ?? true);

    // Privacy Settings - FUNCTIONAL: affects app behavior
    const [saveHistory, setSaveHistory] = useState(savedSettings?.saveHistory ?? true);
    const [showOnlineStatus, setShowOnlineStatus] = useState(savedSettings?.showOnlineStatus ?? true);

    // Voice Settings - FUNCTIONAL: affects text-to-speech
    const [voiceEnabled, setVoiceEnabled] = useState(savedSettings?.voiceEnabled ?? true);
    const [voiceSpeed, setVoiceSpeed] = useState([savedSettings?.voiceSpeed ?? 1.0]);
    const [autoSpeak, setAutoSpeak] = useState(savedSettings?.autoSpeak ?? false);

    // Chat Settings - FUNCTIONAL: affects chat behavior
    const [autoSaveChats, setAutoSaveChats] = useState(savedSettings?.autoSaveChats ?? true);
    const [streamResponses, setStreamResponses] = useState(savedSettings?.streamResponses ?? true);
    const [showTimestamps, setShowTimestamps] = useState(savedSettings?.showTimestamps ?? true);

    // Dialog states
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [clearDataDialogOpen, setClearDataDialogOpen] = useState(false);
    const [clearHistoryDialogOpen, setClearHistoryDialogOpen] = useState(false);
    const [hasChanges, setHasChanges] = useState(false);

    // Track changes
    useEffect(() => {
        setHasChanges(true);
    }, [soundEnabled, notifyNewFeatures, saveHistory, showOnlineStatus,
        voiceEnabled, voiceSpeed, autoSpeak, autoSaveChats, streamResponses, showTimestamps]);

    // Save settings to localStorage
    const handleSave = () => {
        const settings = {
            soundEnabled,
            notifyNewFeatures,
            saveHistory,
            showOnlineStatus,
            voiceEnabled,
            voiceSpeed: voiceSpeed[0],
            autoSpeak,
            autoSaveChats,
            streamResponses,
            showTimestamps,
            savedAt: new Date().toISOString()
        };

        localStorage.setItem('alphaai_settings', JSON.stringify(settings));
        setHasChanges(false);

        // Apply settings immediately
        if (soundEnabled) {
            toast.success('Settings saved successfully!');
        } else {
            // Silent save indicator
            const indicator = document.createElement('div');
            indicator.className = 'fixed bottom-8 left-1/2 -translate-x-1/2 px-4 py-2 bg-neon-green/20 text-neon-green rounded-lg z-50';
            indicator.textContent = '✓ Saved';
            document.body.appendChild(indicator);
            setTimeout(() => indicator.remove(), 2000);
        }
    };

    // Export all user data
    const handleExportData = () => {
        const settings = loadSettings();
        const chatHistory = localStorage.getItem('chat_history');
        const hiddenRunIds = localStorage.getItem('hiddenRunIds');

        const data = {
            exportInfo: {
                exportedAt: new Date().toISOString(),
                userEmail: user?.email,
                userId: user?.id
            },
            settings: settings || {},
            chatHistory: chatHistory ? JSON.parse(chatHistory) : [],
            hiddenRunIds: hiddenRunIds ? JSON.parse(hiddenRunIds) : []
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `alphaai-backup-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);

        toast.success('Data exported successfully!');
    };

    // Clear all local data
    const handleClearData = () => {
        // Keep user session, clear everything else
        const keysToKeep = ['supabase.auth.token'];
        const allKeys = Object.keys(localStorage);

        allKeys.forEach(key => {
            if (!keysToKeep.some(k => key.includes(k))) {
                localStorage.removeItem(key);
            }
        });

        setClearDataDialogOpen(false);
        toast.success('All local data cleared!');

        // Reset state to defaults
        setSoundEnabled(true);
        setNotifyNewFeatures(true);
        setSaveHistory(true);
        setShowOnlineStatus(true);
        setVoiceEnabled(true);
        setVoiceSpeed([1.0]);
        setAutoSpeak(false);
        setAutoSaveChats(true);
        setStreamResponses(true);
        setShowTimestamps(true);
    };

    // Clear chat history only
    const handleClearHistory = () => {
        localStorage.removeItem('chat_history');
        localStorage.removeItem('hiddenRunIds');
        setClearHistoryDialogOpen(false);
        toast.success('Chat history cleared!');
    };

    // Test voice settings
    const testVoice = () => {
        if ('speechSynthesis' in window) {
            const utterance = new SpeechSynthesisUtterance('Hello! This is a voice test from ALPHA AI.');
            utterance.rate = voiceSpeed[0];
            window.speechSynthesis.speak(utterance);
        } else {
            toast.error('Speech synthesis not supported in this browser');
        }
    };

    const handleDeleteAccount = async () => {
        setDeleteDialogOpen(false);
        toast.error('Account deletion requires manual verification. Please contact support at support@alphaai.app');
    };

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

            <main className="relative z-10 pt-24 pb-20">
                <div className="container mx-auto px-4 max-w-4xl">
                    {/* Header */}
                    <div className="text-center mb-16 relative">
                        {/* Header decorative glow */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-neon-purple/20 rounded-full blur-[100px] pointer-events-none" />

                        <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-black/40 border border-neon-purple/30 mb-8 backdrop-blur-xl shadow-[0_0_20px_rgba(168,85,247,0.2)] animate-pulse-slow">
                            <SettingsIcon size={18} className="text-neon-purple animate-spin-slow" />
                            <span className="text-sm text-neon-purple font-mono font-bold tracking-[0.2em]">SYSTEM CONFIGURATION</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">
                            <span className="gradient-text-animated filter drop-shadow-[0_0_20px_rgba(168,85,247,0.4)]">Settings</span>
                        </h1>
                        <p className="text-gray-400 text-lg md:text-xl max-w-xl mx-auto font-light leading-relaxed">
                            Configure your <span className="text-neon-purple font-semibold">ALPHA AI</span> neural interface parameters.
                        </p>
                    </div>

                    {/* Tabs */}
                    <Tabs defaultValue="general" className="space-y-8">
                        <TabsList className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-transparent h-auto p-0 mb-8">
                            {[
                                { value: 'general', icon: SettingsIcon, label: 'General' },
                                { value: 'privacy', icon: Shield, label: 'Privacy' },
                                { value: 'voice', icon: Volume2, label: 'Voice' },
                                { value: 'data', icon: Database, label: 'Data' },
                            ].map((tab) => (
                                <TabsTrigger
                                    key={tab.value}
                                    value={tab.value}
                                    className="flex items-center justify-center gap-3 px-4 py-4 rounded-2xl bg-white/5 border border-white/5 data-[state=active]:bg-neon-purple/10 data-[state=active]:border-neon-purple/50 data-[state=active]:text-neon-purple transition-all data-[state=active]:shadow-[0_0_20px_rgba(168,85,247,0.2)] hover:bg-white/10"
                                >
                                    <tab.icon size={18} />
                                    <span className="hidden md:inline font-bold tracking-wide">{tab.label}</span>
                                </TabsTrigger>
                            ))}
                        </TabsList>

                        {/* General Tab */}
                        <TabsContent value="general" className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
                            <SettingsSection icon={Bell} title="Notifications" description="Control how you receive updates">
                                <ToggleRow
                                    label="Sound Effects"
                                    description="Play sounds for notifications and confirmations"
                                    checked={soundEnabled}
                                    onChange={setSoundEnabled}
                                />
                                <ToggleRow
                                    label="New Feature Announcements"
                                    description="Get notified when we add new AI models or features"
                                    checked={notifyNewFeatures}
                                    onChange={setNotifyNewFeatures}
                                />
                            </SettingsSection>

                            <SettingsSection icon={MessageSquare} title="Chat Behavior" description="Customize your chat experience">
                                <ToggleRow
                                    label="Auto-Save Chats"
                                    description="Automatically save chat conversations to history"
                                    checked={autoSaveChats}
                                    onChange={setAutoSaveChats}
                                />
                                <ToggleRow
                                    label="Stream Responses"
                                    description="Show AI responses as they generate (typing effect)"
                                    checked={streamResponses}
                                    onChange={setStreamResponses}
                                />
                                <ToggleRow
                                    label="Show Timestamps"
                                    description="Display time for each message"
                                    checked={showTimestamps}
                                    onChange={setShowTimestamps}
                                />
                            </SettingsSection>
                        </TabsContent>

                        {/* Privacy Tab */}
                        <TabsContent value="privacy" className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
                            <SettingsSection icon={Shield} title="Privacy Controls" description="Manage your data and visibility">
                                <ToggleRow
                                    label="Save Chat History"
                                    description="Store conversations locally for later access"
                                    checked={saveHistory}
                                    onChange={setSaveHistory}
                                />
                                <ToggleRow
                                    label="Show Online Status"
                                    description="Display green indicator when you're active"
                                    checked={showOnlineStatus}
                                    onChange={setShowOnlineStatus}
                                />
                            </SettingsSection>

                            <SettingsSection icon={Eye} title="Current Session" description="Your active session information">
                                <div className="p-4 rounded-xl bg-white/5 border border-white/10">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-3 h-3 rounded-full bg-neon-green animate-pulse" />
                                            <div>
                                                <p className="text-white font-medium">Active Session</p>
                                                <p className="text-xs text-gray-500">
                                                    {user?.email} • Logged in via {user?.app_metadata?.provider || 'email'}
                                                </p>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => signOut()}
                                            className="px-3 py-1.5 rounded-lg bg-red-500/10 text-red-400 text-sm hover:bg-red-500/20 transition-colors"
                                        >
                                            Sign Out
                                        </button>
                                    </div>
                                </div>
                            </SettingsSection>
                        </TabsContent>

                        {/* Voice Tab */}
                        <TabsContent value="voice" className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
                            <SettingsSection icon={Volume2} title="Voice Settings" description="Configure text-to-speech">
                                <ToggleRow
                                    label="Enable Voice Features"
                                    description="Enable voice input and text-to-speech output"
                                    checked={voiceEnabled}
                                    onChange={setVoiceEnabled}
                                />
                                <ToggleRow
                                    label="Auto-Speak Responses"
                                    description="Automatically read AI responses aloud"
                                    checked={autoSpeak}
                                    onChange={setAutoSpeak}
                                    disabled={!voiceEnabled}
                                />

                                <div className={`py-4 ${!voiceEnabled ? 'opacity-50 pointer-events-none' : ''}`}>
                                    <div className="flex items-center justify-between mb-3">
                                        <Label className="text-gray-300">Speech Rate: {voiceSpeed[0].toFixed(1)}x</Label>
                                        <button
                                            onClick={testVoice}
                                            className="px-3 py-1.5 rounded-lg bg-neon-blue/10 text-neon-blue text-sm hover:bg-neon-blue/20 transition-colors"
                                        >
                                            Test Voice
                                        </button>
                                    </div>
                                    <Slider
                                        value={voiceSpeed}
                                        onValueChange={setVoiceSpeed}
                                        min={0.5}
                                        max={2}
                                        step={0.1}
                                        className="w-full"
                                    />
                                    <div className="flex justify-between text-xs text-gray-500 mt-1">
                                        <span>Slow (0.5x)</span>
                                        <span>Fast (2x)</span>
                                    </div>
                                </div>
                            </SettingsSection>
                        </TabsContent>

                        {/* Data Tab */}
                        <TabsContent value="data" className="space-y-6 animate-in fade-in slide-in-from-bottom-4">
                            <SettingsSection icon={Database} title="Data Management" description="Export or clear your data">
                                <div className="space-y-3">
                                    <button
                                        onClick={handleExportData}
                                        className="w-full flex items-center justify-between p-4 rounded-xl bg-neon-blue/10 border border-neon-blue/20 hover:border-neon-blue/40 transition-all text-left"
                                    >
                                        <div className="flex items-center gap-3">
                                            <Download size={20} className="text-neon-blue" />
                                            <div>
                                                <p className="text-white font-medium">Export All Data</p>
                                                <p className="text-xs text-gray-500">Download settings and chat history as JSON</p>
                                            </div>
                                        </div>
                                        <ChevronRight size={16} className="text-neon-blue" />
                                    </button>

                                    <button
                                        onClick={() => setClearHistoryDialogOpen(true)}
                                        className="w-full flex items-center justify-between p-4 rounded-xl bg-orange-500/10 border border-orange-500/20 hover:border-orange-500/40 transition-all text-left"
                                    >
                                        <div className="flex items-center gap-3">
                                            <Clock size={20} className="text-orange-400" />
                                            <div>
                                                <p className="text-orange-400 font-medium">Clear Chat History</p>
                                                <p className="text-xs text-gray-500">Remove all saved conversations</p>
                                            </div>
                                        </div>
                                        <ChevronRight size={16} className="text-orange-400" />
                                    </button>
                                </div>
                            </SettingsSection>

                            <SettingsSection icon={AlertTriangle} title="Danger Zone" description="Irreversible actions" variant="danger">
                                <button
                                    onClick={() => setClearDataDialogOpen(true)}
                                    className="w-full flex items-center justify-between p-4 rounded-xl bg-red-500/10 border border-red-500/20 hover:border-red-500/40 transition-all text-left"
                                >
                                    <div className="flex items-center gap-3">
                                        <Trash2 size={20} className="text-red-400" />
                                        <div>
                                            <p className="text-red-400 font-medium">Clear All Local Data</p>
                                            <p className="text-xs text-gray-500">Reset all settings and cached data</p>
                                        </div>
                                    </div>
                                    <ChevronRight size={16} className="text-red-400" />
                                </button>

                                <button
                                    onClick={() => setDeleteDialogOpen(true)}
                                    className="w-full flex items-center justify-between p-4 rounded-xl bg-red-500/10 border border-red-500/20 hover:border-red-500/40 transition-all text-left"
                                >
                                    <div className="flex items-center gap-3">
                                        <AlertTriangle size={20} className="text-red-400" />
                                        <div>
                                            <p className="text-red-400 font-medium">Delete Account</p>
                                            <p className="text-xs text-gray-500">Permanently delete your account</p>
                                        </div>
                                    </div>
                                    <ChevronRight size={16} className="text-red-400" />
                                </button>
                            </SettingsSection>
                        </TabsContent>
                    </Tabs>

                    {/* Save Button */}
                    {hasChanges && (
                        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 animate-in slide-in-from-bottom-4">
                            <button
                                onClick={handleSave}
                                className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-neon-purple to-neon-blue text-white font-bold shadow-2xl shadow-neon-purple/30 hover:shadow-neon-purple/50 transition-all hover:scale-105"
                            >
                                <Save size={20} />
                                Save Changes
                            </button>
                        </div>
                    )}
                </div>
            </main>

            <Footer />

            {/* Clear History Dialog */}
            <AlertDialog open={clearHistoryDialogOpen} onOpenChange={setClearHistoryDialogOpen}>
                <AlertDialogContent className="bg-cyber-black border border-orange-500/20 text-white">
                    <AlertDialogHeader>
                        <AlertDialogTitle className="font-audiowide text-orange-400">Clear Chat History?</AlertDialogTitle>
                        <AlertDialogDescription className="text-gray-400">
                            This will permanently delete all your saved chat conversations. This action cannot be undone.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel className="bg-white/5 border-white/10 text-white hover:bg-white/10">Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleClearHistory} className="bg-orange-600 hover:bg-orange-700 text-white border-0">
                            Clear History
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

            {/* Clear Data Dialog */}
            <AlertDialog open={clearDataDialogOpen} onOpenChange={setClearDataDialogOpen}>
                <AlertDialogContent className="bg-cyber-black border border-red-500/20 text-white">
                    <AlertDialogHeader>
                        <AlertDialogTitle className="font-audiowide text-red-400">Clear All Data?</AlertDialogTitle>
                        <AlertDialogDescription className="text-gray-400">
                            This will reset all settings to defaults and clear all cached data. Your account will remain intact.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel className="bg-white/5 border-white/10 text-white hover:bg-white/10">Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleClearData} className="bg-red-600 hover:bg-red-700 text-white border-0">
                            Clear All Data
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>

            {/* Delete Account Dialog */}
            <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
                <AlertDialogContent className="bg-cyber-black border border-red-500/20 text-white">
                    <AlertDialogHeader>
                        <AlertDialogTitle className="font-audiowide text-red-400">Delete Account?</AlertDialogTitle>
                        <AlertDialogDescription className="text-gray-400">
                            This action cannot be undone. All your data will be permanently deleted.
                        </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                        <AlertDialogCancel className="bg-white/5 border-white/10 text-white hover:bg-white/10">Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={handleDeleteAccount} className="bg-red-600 hover:bg-red-700 text-white border-0">
                            Delete Account
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
