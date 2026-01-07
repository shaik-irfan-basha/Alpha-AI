export default function LoadingSpinner() {
    return (
        <div className="flex items-center justify-center">
            <div className="relative w-16 h-16">
                <div className="absolute inset-0 border-4 border-neon-blue/20 rounded-full"></div>
                <div className="absolute inset-0 border-4 border-transparent border-t-neon-blue rounded-full animate-spin"></div>
            </div>
        </div>
    );
}
