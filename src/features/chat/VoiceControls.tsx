import { Mic, MicOff, Volume2, VolumeX } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { toast } from 'sonner';

interface VoiceControlsProps {
    onTranscript: (text: string) => void;
    isEnabled?: boolean;
    autoSpeak?: boolean;
}

export default function VoiceControls({ onTranscript, isEnabled = true, autoSpeak = false }: VoiceControlsProps) {
    const [isListening, setIsListening] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const recognitionRef = useRef<any>(null);
    const synthRef = useRef<SpeechSynthesis | null>(null);

    useEffect(() => {
        // Initialize Web Speech API
        if (typeof window !== 'undefined') {
            const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
            if (SpeechRecognition) {
                recognitionRef.current = new SpeechRecognition();
                recognitionRef.current.continuous = false;
                recognitionRef.current.interimResults = false;
                recognitionRef.current.lang = 'en-US';

                recognitionRef.current.onresult = (event: any) => {
                    const transcript = event.results[0][0].transcript;
                    onTranscript(transcript);
                    setIsListening(false);
                };

                recognitionRef.current.onerror = (event: any) => {
                    console.error('Speech recognition error:', event.error);
                    toast.error('Voice input failed. Please try again.');
                    setIsListening(false);
                };

                recognitionRef.current.onend = () => {
                    setIsListening(false);
                };
            }

            synthRef.current = window.speechSynthesis;
        }

        return () => {
            if (recognitionRef.current) {
                recognitionRef.current.stop();
            }
            if (synthRef.current) {
                synthRef.current.cancel();
            }
        };
    }, [onTranscript]);

    const toggleListening = () => {
        if (!recognitionRef.current) {
            toast.error('Voice input not supported in your browser');
            return;
        }

        if (isListening) {
            recognitionRef.current.stop();
        } else {
            recognitionRef.current.start();
            setIsListening(true);
            toast.info('Listening...');
        }
    };

    const speak = (text: string) => {
        if (!synthRef.current) {
            toast.error('Text-to-speech not supported');
            return;
        }

        // Cancel any ongoing speech
        synthRef.current.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = 0.9;
        utterance.pitch = 1;
        utterance.volume = 1;

        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);

        synthRef.current.speak(utterance);
    };

    const stopSpeaking = () => {
        if (synthRef.current) {
            synthRef.current.cancel();
            setIsSpeaking(false);
        }
    };

    if (!isEnabled) return null;

    return (
        <div className="flex items-center gap-2">
            {/* Voice Input Button */}
            <button
                onClick={toggleListening}
                disabled={!recognitionRef.current}
                className={`p-2 rounded-lg transition-all duration-300 ${isListening
                        ? 'bg-red-500 hover:bg-red-600 text-white animate-pulse'
                        : 'bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white'
                    }`}
                title={isListening ? 'Stop listening' : 'Start voice input'}
            >
                {isListening ? <MicOff size={18} /> : <Mic size={18} />}
            </button>

            {/* Voice Output Button */}
            <button
                onClick={isSpeaking ? stopSpeaking : undefined}
                disabled={!synthRef.current}
                className={`p-2 rounded-lg transition-all duration-300 ${isSpeaking
                        ? 'bg-neon-purple hover:bg-neon-purple/80 text-white animate-pulse'
                        : 'bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white'
                    }`}
                title={isSpeaking ? 'Stop speaking' : 'Text-to-speech available'}
            >
                {isSpeaking ? <VolumeX size={18} /> : <Volume2 size={18} />}
            </button>
        </div>
    );
}

// Export the speak function for use in other components
export const useSpeech = () => {
    const speak = (text: string) => {
        if (typeof window !== 'undefined' && window.speechSynthesis) {
            window.speechSynthesis.cancel();
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.rate = 0.9;
            utterance.pitch = 1;
            utterance.volume = 1;
            window.speechSynthesis.speak(utterance);
        }
    };

    const stop = () => {
        if (typeof window !== 'undefined' && window.speechSynthesis) {
            window.speechSynthesis.cancel();
        }
    };

    return { speak, stop };
};
