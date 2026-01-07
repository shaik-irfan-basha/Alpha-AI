import { useNavigate } from 'react-router-dom';
import NeonCard from './NeonCard';
import NeonButton from './NeonButton';
import { LLMModel } from '@/shared/lib/models';

interface LLMCardProps {
    model: LLMModel;
}

export default function LLMCard({ model }: LLMCardProps) {
    const navigate = useNavigate();

    return (
        <NeonCard variant={model.color} className="h-full">
            <div className="flex flex-col h-full">
                <div className="mb-4 flex items-center justify-between gap-3">
                    <div>
                        <h3 className="text-xl font-audiowide font-bold mb-1 neon-text">
                            {model.name}
                        </h3>
                        <p className="text-xs text-gray-400">{model.provider}</p>
                    </div>
                    {model.image ? (
                        <div className="w-12 h-12 rounded-full overflow-hidden bg-white/5 p-1 border border-white/10 shrink-0">
                            <img src={model.image} alt={model.name} className="w-full h-full object-contain" />
                        </div>
                    ) : (
                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-neon-green to-neon-blue flex items-center justify-center font-bold text-cyber-black">
                            {model.name.substring(0, 1)}
                        </div>
                    )}
                </div>

                <p className="text-gray-300 mb-6 flex-grow">
                    {model.description}
                </p>

                <NeonButton
                    variant={
                        model.color === 'aqua' ? 'cyan' :
                            model.color === 'orange' ? 'red' :
                                model.color === 'white' ? 'purple' :
                                    (model.color as 'green' | 'blue' | 'purple' | 'red' | 'cyan')
                    }
                    size="sm"
                    onClick={() => navigate(model.route)}
                    className="w-full"
                >
                    Start Chat
                </NeonButton>
            </div>
        </NeonCard>
    );
}
