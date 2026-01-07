import ChatPage from '@/features/chat/ChatPage';
import { llmModels } from '@/shared/lib/models';

export default function ChatGLM() {
    const model = llmModels.find(m => m.id === 'glm')!;
    return <ChatPage model={model} />;
}
