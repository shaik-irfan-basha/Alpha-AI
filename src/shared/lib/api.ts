import { supabase } from './supabase';

interface Message {
    role: 'user' | 'assistant' | 'system';
    content: string;
}

interface ChatCompletionResponse {
    content: string;
    usage?: {
        prompt_tokens: number;
        completion_tokens: number;
        total_tokens: number;
    };
}

interface JarvisResponse {
    responses: Array<{
        model: string;
        content: string;
        success: boolean;
    }>;
    synthesis: string;
}

interface ChatMessage {
    id: string;
    role: string;
    content: string;
    created_at: string;
}

export interface ChatHistory {
    id: string;
    title: string;
    created_at: string;
    model_id?: string;
    app_845ce27aff_messages: ChatMessage[];
}

export async function sendChatMessage(
    model: string,
    messages: Message[]
): Promise<string> {
    try {
        const { data: { session } } = await supabase.auth.getSession();

        if (!session) {
            throw new Error('Please sign in to continue');
        }

        const { data, error } = await supabase.functions.invoke('app_845ce27aff_openrouter_proxy', {
            body: { model, messages },
            headers: {
                Authorization: `Bearer ${session.access_token}`,
            },
        });

        if (error) {
            console.error('Supabase function error:', error);
            throw new Error(error.message || 'Edge function failed');
        }

        if (!data) {
            throw new Error('No response received from AI');
        }

        // Check if response contains an error
        if (data.error) {
            throw new Error(data.error);
        }

        const response = data as ChatCompletionResponse;
        if (!response.content) {
            throw new Error('Empty response from AI model');
        }

        return response.content;
    } catch (error) {
        console.error('sendChatMessage error:', error);
        if (error instanceof Error) {
            throw error;
        }
        throw new Error('Unable to get response. Please try again.');
    }
}

export async function sendJarvisMessage(
    prompt: string,
    models: string[]
): Promise<JarvisResponse> {
    try {
        const { data: { session } } = await supabase.auth.getSession();

        if (!session) {
            throw new Error('Please sign in to continue');
        }

        const { data, error } = await supabase.functions.invoke('app_845ce27aff_jarvis_query', {
            body: { prompt, models },
            headers: {
                Authorization: `Bearer ${session.access_token}`,
            },
        });

        if (error) {
            throw new Error('Unable to process JARVIS query. Please try again.');
        }

        return data as JarvisResponse;
    } catch (error) {
        if (error instanceof Error) {
            throw new Error(error.message);
        }
        throw new Error('Unable to process JARVIS query. Please try again.');
    }
}

export async function getChatHistory(modelId: string): Promise<ChatHistory[]> {
    try {
        const { data: { session } } = await supabase.auth.getSession();

        if (!session) {
            return [];
        }

        const { data, error } = await supabase
            .from('app_845ce27aff_chats')
            .select(`
        id,
        title,
        created_at,
        app_845ce27aff_messages (
          id,
          role,
          content,
          created_at
        )
      `)
            .eq('user_id', session.user.id)
            .eq('model_id', modelId)
            .order('created_at', { ascending: false })
            .limit(10);

        if (error) {
            return [];
        }

        return (data || []) as ChatHistory[];
    } catch (error) {
        return [];
    }
}

export async function getAllRecentChats(): Promise<ChatHistory[]> {
    try {
        const { data: { session } } = await supabase.auth.getSession();

        if (!session) {
            return [];
        }

        const { data, error } = await supabase
            .from('app_845ce27aff_chats')
            .select(`
        id,
        title,
        created_at,
        model_id,
        app_845ce27aff_messages (
          id,
          role,
          content,
          created_at
        )
      `)
            .eq('user_id', session.user.id)
            .order('created_at', { ascending: false })
            .limit(6);

        if (error) {
            return [];
        }

        return (data || []) as ChatHistory[];
    } catch (error) {
        return [];
    }
}

export async function saveChatMessage(
    chatId: string | null,
    modelId: string,
    userMessage: string,
    assistantMessage: string
): Promise<string> {
    try {
        const { data: { session } } = await supabase.auth.getSession();

        if (!session) {
            throw new Error('Please sign in to continue');
        }

        let finalChatId = chatId;

        if (!finalChatId) {
            const { data: newChat, error: chatError } = await supabase
                .from('app_845ce27aff_chats')
                .insert({
                    user_id: session.user.id,
                    model_id: modelId,
                    title: userMessage.substring(0, 50) + (userMessage.length > 50 ? '...' : ''),
                })
                .select()
                .single();

            if (chatError) {
                throw chatError;
            }

            finalChatId = newChat.id;
        }

        const { error: messagesError } = await supabase
            .from('app_845ce27aff_messages')
            .insert([
                {
                    chat_id: finalChatId,
                    role: 'user',
                    content: userMessage,
                },
                {
                    chat_id: finalChatId,
                    role: 'assistant',
                    content: assistantMessage,
                },
            ]);

        if (messagesError) {
            throw messagesError;
        }

        return finalChatId;
    } catch (error) {
        throw new Error('Unable to save message. Please try again.');
    }
}

interface JarvisRun {
    id: string;
    user_id: string;
    prompt: string;
    model_responses: Record<string, string>;
    synthesis: string;
    created_at: string;
}

export async function getJarvisHistory(): Promise<JarvisRun[]> {
    try {
        const { data: { session } } = await supabase.auth.getSession();

        if (!session) {
            return [];
        }

        const { data, error } = await supabase
            .from('app_845ce27aff_jarvis_runs')
            .select('*')
            .eq('user_id', session.user.id)
            .order('created_at', { ascending: false })
            .limit(10);

        if (error) {
            return [];
        }

        return (data || []) as JarvisRun[];
    } catch (error) {
        return [];
    }
}

export async function deleteJarvisRun(runId: string): Promise<void> {
    try {
        const { error, count } = await supabase
            .from('app_845ce27aff_jarvis_runs')
            .delete({ count: 'exact' })
            .eq('id', runId);

        if (error) {
            console.error('Supabase Delete Error:', error);
            throw error;
        }

        if (count === 0) {
            console.warn('Delete operation returned 0 rows affected. Possible RLS issue or ID mismatch.');
            throw new Error('Database refused deletion (0 rows affected). Check RLS policies.');
        }
    } catch (error: any) {
        console.error('Error deleting Jarvis run:', error);
        throw new Error(error.message || 'Unable to delete Jarvis history item.');
    }
}

export async function updateJarvisPrompt(runId: string, newPrompt: string): Promise<void> {
    try {
        const { error } = await supabase
            .from('app_845ce27aff_jarvis_runs')
            .update({ prompt: newPrompt })
            .eq('id', runId);

        if (error) throw error;
    } catch (error) {
        console.error('Error updating Jarvis prompt:', error);
        throw new Error('Unable to update Jarvis history item.');
    }
}

export async function deleteChat(chatId: string): Promise<void> {
    try {
        const { error, count } = await supabase
            .from('app_845ce27aff_chats')
            .delete({ count: 'exact' })
            .eq('id', chatId);

        if (error) throw error;

        if (count === 0) {
            throw new Error('Database refused deletion (0 rows affected).');
        }
    } catch (error: any) {
        console.error('Error deleting chat:', error);
        throw new Error(error.message || 'Unable to delete chat.');
    }
}

export async function updateChatTitle(chatId: string, title: string): Promise<void> {
    try {
        const { error } = await supabase
            .from('app_845ce27aff_chats')
            .update({ title })
            .eq('id', chatId);

        if (error) throw error;
    } catch (error) {
        console.error('Error updating chat title:', error);
        throw new Error('Unable to update chat title.');
    }
}
