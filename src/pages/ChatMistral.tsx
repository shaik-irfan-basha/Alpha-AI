import ChatPage from '@/features/chat/ChatPage';
import { llmModels } from '@/shared/lib/models';

export default function ChatMistral() {
    const model = llmModels.find(m => m.id === 'mistral')!;
    return <ChatPage model={model} />;
}
