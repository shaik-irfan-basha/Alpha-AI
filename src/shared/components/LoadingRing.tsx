export default function LoadingRing({ size = 'md', className = '' }: { size?: 'sm' | 'md' | 'lg', className?: string }) {
    const sizeClasses = {
        sm: 'w-8 h-8',
        md: 'w-16 h-16',
        lg: 'w-24 h-24'
    };

    return (
        <div className={`flex items-center justify-center ${className}`}>
            <div className={`relative ${sizeClasses[size]}`}>
                <div className="absolute inset-0 border-4 border-neon-green/20 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-transparent border-t-neon-green rounded-full animate-spin"></div>
                <div className="absolute inset-2 border-4 border-transparent border-t-neon-blue rounded-full animate-spin-slow"></div>
            </div>
        </div>
    );
}
