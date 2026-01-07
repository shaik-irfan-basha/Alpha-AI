import ChatPage from '@/features/chat/ChatPage';
import { llmModels } from '@/shared/lib/models';

export default function ChatQwen() {
    const model = llmModels.find(m => m.id === 'qwen')!;
    return <ChatPage model={model} />;
}
