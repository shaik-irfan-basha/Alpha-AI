import { useState } from 'react';

interface TypingIndicatorProps {
    modelName?: string;
}

export default function TypingIndicator({ modelName }: TypingIndicatorProps) {
    return (
        <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/5 border border-white/10 w-fit">
            <div className="flex gap-1.5">
                <div className="w-2 h-2 rounded-full bg-neon-purple typing-dot"></div>
                <div className="w-2 h-2 rounded-full bg-neon-purple typing-dot"></div>
                <div className="w-2 h-2 rounded-full bg-neon-purple typing-dot"></div>
            </div>
            <span className="text-xs text-gray-400 font-orbitron">
                {modelName || 'AI'} is thinking...
            </span>
        </div>
    );
}
