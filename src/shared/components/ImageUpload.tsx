import { Image, X, Upload } from 'lucide-react';
import { useState, useRef } from 'react';
import { toast } from 'sonner';

interface ImageUploadProps {
    onImageSelect: (base64: string, file: File) => void;
    maxSizeMB?: number;
}

export default function ImageUpload({ onImageSelect, maxSizeMB = 5 }: ImageUploadProps) {
    const [preview, setPreview] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFile = (file: File) => {
        if (!file.type.startsWith('image/')) {
            toast.error('Please upload an image file');
            return;
        }

        if (file.size > maxSizeMB * 1024 * 1024) {
            toast.error(`Image must be less than ${maxSizeMB}MB`);
            return;
        }

        const reader = new FileReader();
        reader.onloadend = () => {
            const base64 = reader.result as string;
            setPreview(base64);
            onImageSelect(base64, file);
            toast.success('Image uploaded!');
        };
        reader.readAsDataURL(file);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);

        const file = e.dataTransfer.files[0];
        if (file) handleFile(file);
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) handleFile(file);
    };

    const clearImage = () => {
        setPreview(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    if (preview) {
        return (
            <div className="relative group">
                <img
                    src={preview}
                    alt="Upload preview"
                    className="max-w-xs rounded-xl border border-white/10 shadow-lg"
                />
                <button
                    onClick={clearImage}
                    className="absolute top-2 right-2 p-2 rounded-lg bg-red-500/90 hover:bg-red-500 text-white transition-all opacity-0 group-hover:opacity-100"
                    title="Remove image"
                >
                    <X size={16} />
                </button>
            </div>
        );
    }

    return (
        <div
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={`
                relative cursor-pointer rounded-xl border-2 border-dashed p-8 transition-all duration-300
                ${isDragging
                    ? 'border-neon-purple bg-neon-purple/10 scale-105'
                    : 'border-white/20 hover:border-neon-purple/50 hover:bg-white/5'
                }
            `}
        >
            <div className="flex flex-col items-center gap-3 text-center">
                <div className={`
                    p-4 rounded-full transition-all duration-300
                    ${isDragging ? 'bg-neon-purple text-white' : 'bg-white/5 text-gray-400'}
                `}>
                    <Upload size={24} />
                </div>
                <div>
                    <p className="font-orbitron text-sm text-gray-300 mb-1">
                        {isDragging ? 'Drop image here' : 'Upload Image'}
                    </p>
                    <p className="text-xs text-gray-500">
                        Drag & drop or click • Max {maxSizeMB}MB
                    </p>
                </div>
            </div>
            <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleChange}
                className="hidden"
            />
        </div>
    );
}
