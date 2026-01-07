import ChatPage from '@/features/chat/ChatPage';
import { llmModels } from '@/shared/lib/models';

export default function ChatGrok() {
    const model = llmModels.find(m => m.id === 'grok')!;
    return <ChatPage model={model} />;
}
