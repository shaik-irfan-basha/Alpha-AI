import ChatPage from '@/features/chat/ChatPage';
import { llmModels } from '@/shared/lib/models';

export default function ChatDeepSeek() {
    const model = llmModels.find(m => m.id === 'deepseek')!;
    return <ChatPage model={model} />;
}
