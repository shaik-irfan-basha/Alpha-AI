import { useParams, Navigate } from 'react-router-dom';
import { llmModels } from '@/shared/lib/models';
import ChatPage from '@/features/chat/ChatPage';

export default function ChatDynamic() {
    const { id } = useParams();
    // Normalize ID to match model IDs
    const model = llmModels.find(m => m.id === id);

    if (!model) {
        return <Navigate to="/dashboard" replace />;
    }

    return <ChatPage model={model} />;
}
