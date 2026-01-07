import ChatPage from '@/features/chat/ChatPage';
import { llmModels } from '@/shared/lib/models';

export default function ChatGemini() {
    const model = llmModels.find(m => m.id === 'gemini')!;
    return <ChatPage model={model} />;
}
