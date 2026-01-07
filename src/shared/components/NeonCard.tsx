import { ReactNode } from 'react';
import { cn } from '@/shared/lib/utils';

interface NeonCardProps {
    children: ReactNode;
    variant?: 'green' | 'blue' | 'purple' | 'aqua' | 'orange' | 'white';
    className?: string;
    hover?: boolean;
}

export default function NeonCard({
    children,
    variant = 'green',
    className,
    hover = true
}: NeonCardProps) {
    const variantStyles = {
        green: 'border-neon-green/30 shadow-[0_0_20px_rgba(0,255,65,0.1)] hover:shadow-[0_0_40px_rgba(0,255,65,0.3)]',
        blue: 'border-neon-blue/30 shadow-[0_0_20px_rgba(0,217,255,0.1)] hover:shadow-[0_0_40px_rgba(0,217,255,0.3)]',
        purple: 'border-neon-purple/30 shadow-[0_0_20px_rgba(176,38,255,0.1)] hover:shadow-[0_0_40px_rgba(176,38,255,0.3)]',
        aqua: 'border-neon-aqua/30 shadow-[0_0_20px_rgba(0,255,255,0.1)] hover:shadow-[0_0_40px_rgba(0,255,255,0.3)]',
        orange: 'border-orange-500/30 shadow-[0_0_20px_rgba(249,115,22,0.1)] hover:shadow-[0_0_40px_rgba(249,115,22,0.3)]',
        white: 'border-white/30 shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_40px_rgba(255,255,255,0.3)]',
    };

    return (
        <div
            className={cn(
                'relative rounded-xl border-2 backdrop-blur-md',
                'bg-gradient-to-br from-cyber-navy/50 to-cyber-black/50',
                'transition-all duration-500 ease-out',
                hover && 'hover:-translate-y-2 cursor-pointer',
                variantStyles[variant],
                className
            )}
        >
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-50 rounded-xl" />
            <div className="relative z-10 p-6">
                {children}
            </div>
        </div>
    );
}
