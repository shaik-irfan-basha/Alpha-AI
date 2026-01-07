import { Bot, User } from 'lucide-react';

interface ChatMessageProps {
    role: 'user' | 'assistant';
    content: string;
    modelName?: string;
    color?: 'green' | 'blue' | 'purple' | 'aqua';
}

export default function ChatMessage({ role, content, modelName, color = 'green' }: ChatMessageProps) {
    const colorClasses = {
        green: 'border-neon-green/30 bg-neon-green/5',
        blue: 'border-neon-blue/30 bg-neon-blue/5',
        purple: 'border-neon-purple/30 bg-neon-purple/5',
        aqua: 'border-neon-aqua/30 bg-neon-aqua/5',
    };

    return (
        <div className={`flex gap-4 mb-4 ${role === 'user' ? 'justify-end' : 'justify-start'}`}>
            {role === 'assistant' && (
                <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${colorClasses[color]}`}>
                    <Bot size={20} className="text-neon-green" />
                </div>
            )}

            <div className={`max-w-[70%] ${role === 'user' ? 'order-first' : ''}`}>
                {modelName && (
                    <p className="text-xs text-gray-400 mb-1 font-orbitron">{modelName}</p>
                )}
                <div className={`rounded-lg p-4 border-2 backdrop-blur-sm ${role === 'user'
                        ? 'bg-neon-blue/10 border-neon-blue/30'
                        : colorClasses[color]
                    }`}>
                    <p className="text-gray-200 whitespace-pre-wrap">{content}</p>
                </div>
            </div>

            {role === 'user' && (
                <div className="w-10 h-10 rounded-full flex items-center justify-center border-2 border-neon-blue/30 bg-neon-blue/5">
                    <User size={20} className="text-neon-blue" />
                </div>
            )}
        </div>
    );
}
