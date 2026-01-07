import ChatPage from '@/features/chat/ChatPage';
import { llmModels } from '@/shared/lib/models';

export default function ChatLlama() {
    const model = llmModels.find(m => m.id === 'llama')!;
    return <ChatPage model={model} />;
}
