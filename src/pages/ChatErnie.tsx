import ChatPage from '@/features/chat/ChatPage';
import { llmModels } from '@/shared/lib/models';

export default function ChatErnie() {
    const model = llmModels.find(m => m.id === 'ernie')!;
    return <ChatPage model={model} />;
}
