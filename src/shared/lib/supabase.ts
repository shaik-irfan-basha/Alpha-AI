import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://xmtszojxlomobclrniuk.supabase.co';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhtdHN6b2p4bG9tb2JjbHJuaXVrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjMxMDc3MDgsImV4cCI6MjA3ODY4MzcwOH0.UbynpIs5IhyTBF4spp_tXNp0LUCIIQqGXdznUgZzP78';

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
    auth: {
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: true,
    },
});

// Database types
export interface Profile {
    id: string;
    email: string;
    full_name?: string;
    avatar_url?: string;
    created_at: string;
    updated_at: string;
}

export interface Chat {
    id: string;
    user_id: string;
    model_id: string;
    title: string;
    created_at: string;
    updated_at: string;
}

export interface Message {
    id: string;
    chat_id: string;
    role: 'user' | 'assistant';
    content: string;
    created_at: string;
}

export interface JarvisRun {
    id: string;
    user_id: string;
    prompt: string;
    model_responses: Record<string, string>;
    synthesis: string;
    created_at: string;
}

export interface UserSettings {
    id: string;
    user_id: string;
    theme: 'dark' | 'light';
    notifications_enabled: boolean;
    created_at: string;
    updated_at: string;
}
