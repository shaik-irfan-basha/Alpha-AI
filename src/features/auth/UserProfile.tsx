import { User, Camera, Save, X, Loader2 } from 'lucide-react';
import { useState, useRef } from 'react';
import { toast } from 'sonner';
import { supabase } from '@/shared/lib/supabase';

interface UserProfileProps {
    user: any;
    onProfileUpdate?: (avatarUrl: string, displayName: string) => void;
}

export default function UserProfile({ user, onProfileUpdate }: UserProfileProps) {
    const [isEditing, setIsEditing] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const [displayName, setDisplayName] = useState(user?.user_metadata?.display_name || user?.user_metadata?.full_name || user?.user_metadata?.name || user?.email?.split('@')[0] || 'User');
    const [avatarUrl, setAvatarUrl] = useState(
        user?.user_metadata?.picture ||      // Google OAuth primary
        user?.user_metadata?.avatar_url ||   // GitHub/custom
        user?.user_metadata?.avatar ||       // Some providers
        ''
    );
    const fileInputRef = useRef<HTMLInputElement>(null);

    const compressImage = (file: File): Promise<{ dataUrl: string; blob: Blob }> => {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = (event) => {
                const img = new Image();
                img.src = event.target?.result as string;
                img.onload = () => {
                    const canvas = document.createElement('canvas');
                    const MAX_WIDTH = 300; // Resize to 300px width
                    const scaleSize = MAX_WIDTH / img.width;
                    canvas.width = MAX_WIDTH;
                    canvas.height = img.height * scaleSize;

                    const ctx = canvas.getContext('2d');
                    if (!ctx) {
                        reject(new Error('Canvas context not available'));
                        return;
                    }

                    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

                    const dataUrl = canvas.toDataURL('image/jpeg', 0.7); // 70% quality JPEG
                    canvas.toBlob((blob) => {
                        if (blob) resolve({ dataUrl, blob });
                        else reject(new Error('Compression failed'));
                    }, 'image/jpeg', 0.7);
                };
                img.onerror = reject;
            };
            reader.onerror = reject;
        });
    };

    const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (file.size > 5 * 1024 * 1024) {
            toast.error('Image must be less than 5MB');
            return;
        }

        setIsUploading(true);
        try {
            // 1. Client-side compression
            const { dataUrl, blob } = await compressImage(file);

            // 2. Try Supabase Storage Upload
            try {
                const fileName = `${user.id}/${Date.now()}.jpg`;
                const { error: uploadError } = await supabase.storage
                    .from('avatars')
                    .upload(fileName, blob, { upsert: true });

                if (uploadError) throw uploadError;

                const { data: { publicUrl } } = supabase.storage
                    .from('avatars')
                    .getPublicUrl(fileName);

                setAvatarUrl(publicUrl);
                toast.success('Avatar uploaded to cloud!');
            } catch (storageError) {
                console.warn('Storage upload failed, falling back to metadata:', storageError);
                // 3. Fallback: Use compressed Data URL (typically < 20KB)
                setAvatarUrl(dataUrl);
                toast.info('Using local optimized image (Cloud storage unavailable)');
            }
        } catch (error) {
            console.error('Image processing error:', error);
            toast.error('Failed to process image');
        } finally {
            setIsUploading(false);
        }
    };

    const handleSave = () => {
        if (onProfileUpdate) {
            onProfileUpdate(avatarUrl, displayName);
            toast.success('Profile updated!');
        }
        setIsEditing(false);
    };

    const getInitials = () => {
        const name = user?.user_metadata?.full_name || user?.user_metadata?.name || displayName;
        if (name) {
            return name.charAt(0).toUpperCase();
        }
        return user?.email?.charAt(0).toUpperCase() || 'U';
    };

    if (isEditing) {
        return (
            <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
                <div className="bg-[#0A0A0A] border border-white/10 rounded-2xl p-8 max-w-md w-full relative overflow-hidden">
                    {/* Background Glow */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-neon-purple/20 blur-[50px] pointer-events-none"></div>

                    <h2 className="text-2xl font-audiowide text-white mb-6 relative z-10">Edit Profile</h2>

                    {/* Avatar Section */}
                    <div className="flex flex-col items-center mb-6 relative z-10">
                        <div className="relative group">
                            <div className="w-32 h-32 rounded-full overflow-hidden bg-gradient-to-br from-neon-blue to-purple-600 flex items-center justify-center border-4 border-white/10 shadow-xl relative">
                                {isUploading ? (
                                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-20">
                                        <Loader2 className="w-8 h-8 text-white animate-spin" />
                                    </div>
                                ) : null}

                                {avatarUrl ? (
                                    <img src={avatarUrl} alt="Profile" className="w-full h-full object-cover" />
                                ) : (
                                    <span className="text-5xl font-audiowide text-white">{getInitials()}</span>
                                )}
                            </div>
                            <button
                                onClick={() => fileInputRef.current?.click()}
                                disabled={isUploading}
                                className="absolute bottom-0 right-0 p-3 rounded-full bg-neon-purple hover:bg-neon-purple/80 text-white transition-all duration-300 shadow-lg border border-white/20 disabled:opacity-50 disabled:cursor-not-allowed group-hover:scale-110"
                                title="Upload Photo"
                            >
                                <Camera size={20} />
                            </button>
                            <input
                                ref={fileInputRef}
                                type="file"
                                accept="image/*"
                                onChange={handleImageUpload}
                                className="hidden"
                            />
                        </div>
                        {avatarUrl && (
                            <button
                                onClick={() => setAvatarUrl('')}
                                className="mt-3 text-xs text-red-400 hover:text-red-300 transition-colors uppercase tracking-widest font-orbitron"
                            >
                                Remove photo
                            </button>
                        )}
                        <p className="text-[10px] text-gray-500 mt-2 font-mono">Max 5MB • Auto-compressed</p>
                    </div>

                    {/* Display Name */}
                    <div className="mb-6 relative z-10">
                        <label className="block text-sm font-orbitron text-gray-400 mb-2">Display Name</label>
                        <input
                            type="text"
                            value={displayName}
                            onChange={(e) => setDisplayName(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-neon-purple transition-colors font-sans"
                            placeholder="Enter your name"
                        />
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-3 relative z-10">
                        <button
                            onClick={() => setIsEditing(false)}
                            className="flex-1 px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-colors flex items-center justify-center gap-2 font-orbitron text-sm"
                        >
                            <X size={16} />
                            Cancel
                        </button>
                        <button
                            onClick={handleSave}
                            disabled={isUploading}
                            className="flex-1 px-4 py-3 rounded-xl bg-neon-purple hover:bg-neon-purple/80 text-white transition-colors flex items-center justify-center gap-2 font-orbitron text-sm shadow-lg shadow-neon-purple/20"
                        >
                            <Save size={16} />
                            Save Profile
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    // Display Mode
    return (
        <button
            onClick={() => setIsEditing(true)}
            className="w-10 h-10 rounded-2xl flex-shrink-0 overflow-hidden bg-gradient-to-br from-neon-blue to-purple-600 flex items-center justify-center shadow-lg hover:scale-105 transition-transform duration-300 border border-white/10"
            title="Edit profile"
        >
            {avatarUrl ? (
                <img
                    src={avatarUrl}
                    alt="Profile"
                    className="w-full h-full object-cover"
                    onError={() => setAvatarUrl('')}
                />
            ) : (
                <span className="font-audiowide font-bold text-white text-sm">{getInitials()}</span>
            )}
        </button>
    );
}
