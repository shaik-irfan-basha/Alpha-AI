
import React from 'react';
import { cn } from '@/shared/lib/utils';

export interface NeonButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'cyan' | 'green' | 'purple' | 'blue' | 'red';
    size?: 'sm' | 'md' | 'lg';
    fullWidth?: boolean;
    children: React.ReactNode;
}

const NeonButton = React.forwardRef<HTMLButtonElement, NeonButtonProps>(
    ({ className, variant = 'cyan', size = 'md', fullWidth = false, children, ...props }, ref) => {

        const baseStyles = "relative inline-flex items-center justify-center font-bold tracking-wider uppercase transition-all duration-300 border rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black disabled:opacity-50 disabled:cursor-not-allowed group overflow-hidden";

        const variants = {
            cyan: "border-[#00f3ff] text-[#00f3ff] hover:bg-[#00f3ff] hover:text-black shadow-[0_0_10px_rgba(0,243,255,0.3)] hover:shadow-[0_0_20px_rgba(0,243,255,0.6)]",
            green: "border-[#00ff41] text-[#00ff41] hover:bg-[#00ff41] hover:text-black shadow-[0_0_10px_rgba(0,255,65,0.3)] hover:shadow-[0_0_20px_rgba(0,255,65,0.6)]",
            purple: "border-[#bc13fe] text-[#bc13fe] hover:bg-[#bc13fe] hover:text-white shadow-[0_0_10px_rgba(188,19,254,0.3)] hover:shadow-[0_0_20px_rgba(188,19,254,0.6)]",
            blue: "border-[#0066ff] text-[#0066ff] hover:bg-[#0066ff] hover:text-white shadow-[0_0_10px_rgba(0,102,255,0.3)] hover:shadow-[0_0_20px_rgba(0,102,255,0.6)]",
            red: "border-[#ff003c] text-[#ff003c] hover:bg-[#ff003c] hover:text-white shadow-[0_0_10px_rgba(255,0,60,0.3)] hover:shadow-[0_0_20px_rgba(255,0,60,0.6)]",
        };

        const sizes = {
            sm: "px-4 py-1.5 text-xs",
            md: "px-6 py-2.5 text-sm",
            lg: "px-8 py-4 text-base",
        };

        return (
            <button
                ref={ref}
                className={cn(
                    baseStyles,
                    variants[variant],
                    sizes[size],
                    fullWidth ? "w-full" : "",
                    "active:scale-95",
                    className
                )}
                {...props}
            >
                {/* Scanline effect */}
                <div className="absolute inset-0 w-full h-full bg-gradient-to-b from-transparent via-white/10 to-transparent -translate-y-full group-hover:animate-shimmer opacity-30"></div>

                <span className="relative z-10 flex items-center justify-center gap-2">
                    {children}
                </span>
            </button>
        );
    }
);

NeonButton.displayName = "NeonButton";

export default NeonButton;
