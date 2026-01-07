import ChatPage from '@/features/chat/ChatPage';
import { llmModels } from '@/shared/lib/models';

export default function ChatGPT5() {
    const model = llmModels.find(m => m.id === 'gpt5')!;
    return <ChatPage model={model} />;
}
