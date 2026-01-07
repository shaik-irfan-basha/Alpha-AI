export default function SkeletonCard() {
    return (
        <div className="bg-cyber-navy/30 border border-neon-blue/20 rounded-lg p-6 animate-pulse">
            <div className="h-12 w-12 bg-neon-blue/20 rounded-lg mb-4"></div>
            <div className="h-6 bg-neon-blue/20 rounded w-3/4 mb-3"></div>
            <div className="h-4 bg-neon-blue/10 rounded w-full mb-2"></div>
            <div className="h-4 bg-neon-blue/10 rounded w-5/6"></div>
        </div>
    );
}
