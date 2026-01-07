import ChatPage from '@/features/chat/ChatPage';
import { llmModels } from '@/shared/lib/models';

export default function ChatClaude() {
    const model = llmModels.find(m => m.id === 'claude')!;
    return <ChatPage model={model} />;
}
