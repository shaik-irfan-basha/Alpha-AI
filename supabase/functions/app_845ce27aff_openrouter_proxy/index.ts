// @ts-nocheck
import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': '*',
};

// Load balancer: rotates between 4 OpenRouter keys for 4x free tier capacity
let requestCount = 0;

function getOpenRouterKey(): string {
    const envKeys = Deno.env.get('OPENROUTER_API_KEY');
    if (!envKeys) return '';

    // Support comma-separated keys for load balancing
    const keys = envKeys.split(',').map(k => k.trim()).filter(Boolean);

    if (keys.length === 0) return '';

    // Round-robin or Random selection
    // Random is better for stateless serverless functions where global state might reset
    const randomIndex = Math.floor(Math.random() * keys.length);
    return keys[randomIndex];
}

// Correct OpenRouter model IDs (verified working)
const MODEL_MAP: Record<string, string> = {
    // Direct API models - mapped to OpenRouter fallback IDs
    'openai/gpt-4o': 'openai/gpt-4o',
    'google/gemini-2.0-flash-exp': 'google/gemini-pro-1.5', // Fallback
    'google/gemini-pro-1.5': 'google/gemini-pro-1.5',
    'meta-llama/llama-3.3-70b-versatile': 'meta-llama/llama-3.1-70b-instruct', // Fallback
    'meta-llama/llama-3.3-70b-instruct': 'meta-llama/llama-3.3-70b-instruct',

    // OpenRouter models - correct IDs
    'deepseek/deepseek-chat': 'deepseek/deepseek-chat',
    'mistralai/mistral-large-latest': 'mistralai/mistral-large-2411',
    'mistralai/mistral-large-2411': 'mistralai/mistral-large-2411',
    'minimax/minimax-01': 'minimax/minimax-01',
    'minimax/minimax-m2.1': 'minimax/minimax-01',
    'anthropic/claude-3.5-sonnet': 'anthropic/claude-3-haiku', // Free tier
    'anthropic/claude-3-haiku': 'anthropic/claude-3-haiku',
    'x-ai/grok-2-1212': 'x-ai/grok-4-fast',
    'x-ai/grok-4': 'x-ai/grok-4-fast',
    'x-ai/grok-3': 'x-ai/grok-4-fast',
    'x-ai/grok-4-fast': 'x-ai/grok-4-fast',
    'qwen/qwen-2.5-72b-instruct': 'qwen/qwen-2.5-72b-instruct',
    '01-ai/yi-large': '01-ai/yi-large-turbo',
    'nvidia/llama-3.1-nemotron-70b-instruct': 'nvidia/llama-3.1-nemotron-70b-instruct',

    // Legacy/Frontend ID mappings
    'mistralai/mistral-7b-instruct': 'mistralai/mistral-large-2411',
};

// Smart routing: use direct APIs when possible, OpenRouter for rest
function getProvider(model: string): { provider: string; apiModel: string } {
    // Normalize model ID
    const normalizedModel = MODEL_MAP[model] || model;

    // Gemini - use direct Google API (1500 free/day)
    if (model.includes('gemini')) {
        return { provider: 'gemini', apiModel: 'gemini-2.0-flash-exp' };
    }

    // GPT - use direct OpenAI API
    if (model.includes('gpt')) {
        return { provider: 'openai', apiModel: 'gpt-4o' };
    }

    // Llama - use Groq (ultra fast, 30 RPM free)
    if (model.includes('llama')) {
        return { provider: 'groq', apiModel: 'llama-3.3-70b-versatile' };
    }

    // DeepSeek - use direct DeepSeek API
    if (model.includes('deepseek')) {
        return { provider: 'deepseek', apiModel: 'deepseek-chat' };
    }



    // Everything else via OpenRouter with load balancing (Claude, Mistral, Grok, Qwen, Yi, MiniMax)
    return { provider: 'openrouter', apiModel: normalizedModel };
}

async function callGemini(apiKey: string, messages: any[]) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${apiKey}`;

    const contents = messages
        .filter(m => m.role !== 'system')
        .map(msg => ({
            role: msg.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: msg.content }]
        }));

    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contents })
    });

    if (!response.ok) {
        const err = await response.text();
        throw new Error(`Gemini: ${err}`);
    }
    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response';
}

async function callOpenAI(apiKey: string, messages: any[]) {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            model: 'gpt-4o',
            messages,
            temperature: 0.7,
            max_tokens: 2000
        })
    });

    if (!response.ok) {
        const err = await response.text();
        throw new Error(`OpenAI: ${err}`);
    }
    const data = await response.json();
    return data.choices?.[0]?.message?.content || 'No response';
}

async function callGroq(apiKey: string, messages: any[]) {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            model: 'llama-3.3-70b-versatile',
            messages,
            temperature: 0.7,
            max_tokens: 2000
        })
    });

    if (!response.ok) {
        const err = await response.text();
        throw new Error(`Groq: ${err}`);
    }
    const data = await response.json();
    return data.choices?.[0]?.message?.content || 'No response';
}

async function callDeepSeek(apiKey: string, messages: any[]) {
    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            model: 'deepseek-chat',
            messages,
            temperature: 0.7,
            max_tokens: 2000
        })
    });

    if (!response.ok) {
        const err = await response.text();
        throw new Error(`DeepSeek: ${err}`);
    }
    const data = await response.json();
    return data.choices?.[0]?.message?.content || 'No response';
}

async function callOpenRouter(apiKey: string, model: string, messages: any[]) {
    // Map to correct model ID
    const mappedModel = MODEL_MAP[model] || model;

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json',
            'HTTP-Referer': 'https://alphaai.app',
            'X-Title': 'ALPHA AI',
        },
        body: JSON.stringify({
            model: mappedModel,
            messages,
            temperature: 0.7,
            max_tokens: 2000
        })
    });

    if (!response.ok) {
        const err = await response.json().catch(() => ({ error: { message: response.statusText } }));
        throw new Error(`OpenRouter: ${err.error?.message || response.statusText}`);
    }
    const data = await response.json();
    return data.choices?.[0]?.message?.content || 'No response';
}



function getGeminiKey(): string {
    const envKeys = Deno.env.get('GEMINI_API_KEY');
    if (!envKeys) return '';
    const keys = envKeys.split(',').map(k => k.trim()).filter(Boolean);
    if (keys.length === 0) return '';
    return keys[Math.floor(Math.random() * keys.length)];
}

function getOpenAIKey(): string {
    const envKeys = Deno.env.get('OPENAI_API_KEY');
    if (!envKeys) return '';
    const keys = envKeys.split(',').map(k => k.trim()).filter(Boolean);
    if (keys.length === 0) return '';
    return keys[Math.floor(Math.random() * keys.length)];
}

Deno.serve(async (req) => {
    const requestId = crypto.randomUUID().slice(0, 8);

    if (req.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: corsHeaders });
    }

    try {
        const { model, messages } = await req.json();

        if (!model || !messages) {
            return new Response(
                JSON.stringify({ error: 'Missing model or messages' }),
                { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
            );
        }

        const { provider, apiModel } = getProvider(model);
        console.log(`[${requestId}] ${provider}/${apiModel}`);

        let content: string;

        try {
            switch (provider) {
                case 'gemini': {
                    const envKeys = Deno.env.get('GEMINI_API_KEY');
                    const keys = envKeys ? envKeys.split(',').map(k => k.trim()).filter(Boolean) : [];
                    if (keys.length === 0) throw new Error('GEMINI_API_KEY not set in Supabase Secrets');

                    // Retry Logic: Shuffle and try keys until one works
                    const shuffled = [...keys].sort(() => 0.5 - Math.random());
                    let lastError;
                    let success = false;

                    for (const key of shuffled) {
                        try {
                            content = await callGemini(key, messages);
                            success = true;
                            break;
                        } catch (err: any) {
                            console.error(`Gemini key failed: ${err.message}`);
                            lastError = err;
                            // Reset loop to try next key
                        }
                    }
                    if (!success) throw lastError;
                    break;
                }

                case 'openai': {
                    const key = getOpenAIKey();
                    if (!key) throw new Error('OPENAI_API_KEY not set in Supabase Secrets');
                    content = await callOpenAI(key, messages);
                    break;
                }

                case 'groq': {
                    const envKeys = Deno.env.get('GROQ_API_KEY');
                    const keys = envKeys ? envKeys.split(',').map(k => k.trim()).filter(Boolean) : [];
                    if (keys.length === 0) throw new Error('GROQ_API_KEY not set in Supabase Secrets');

                    // Retry Logic
                    const shuffled = [...keys].sort(() => 0.5 - Math.random());
                    let lastError;
                    let success = false;

                    for (const key of shuffled) {
                        try {
                            content = await callGroq(key, messages);
                            success = true;
                            break;
                        } catch (err: any) {
                            console.error(`Groq key failed: ${err.message}`);
                            lastError = err;
                        }
                    }
                    if (!success) throw lastError;
                    break;
                }

                case 'deepseek': {
                    const envKeys = Deno.env.get('DEEPSEEK_API_KEY');
                    const keys = envKeys ? envKeys.split(',').map(k => k.trim()).filter(Boolean) : [];
                    if (keys.length === 0) throw new Error('DEEPSEEK_API_KEY not set in Supabase Secrets');

                    // Retry Logic
                    const shuffled = [...keys].sort(() => 0.5 - Math.random());
                    let lastError;
                    let success = false;

                    for (const key of shuffled) {
                        try {
                            content = await callDeepSeek(key, messages);
                            success = true;
                            break;
                        } catch (err: any) {
                            console.error(`DeepSeek key failed: ${err.message}`);
                            lastError = err;
                        }
                    }
                    if (!success) throw lastError;
                    break;
                }

                default: {
                    const key = getOpenRouterKey();
                    if (!key) throw new Error('OPENROUTER_API_KEY not set in Supabase Secrets');
                    content = await callOpenRouter(key, model, messages);
                    break;
                }
            }
        } catch (apiError: any) {
            console.error(`[${requestId}] Error:`, apiError.message);

            // Clean up error message (remove raw JSON dumps)
            let cleanError = apiError.message;
            if (cleanError.includes('{')) {
                try {
                    const json = JSON.parse(cleanError.substring(cleanError.indexOf('{')));

                    // Standard Error Format (Google, DeepSeek, OpenAI)
                    if (json.error?.message) cleanError = json.error.message;

                    // Status Code Checks
                    if (json.error?.code === 429 || json.error?.code === 'invalid_request_error' && json.error?.message?.includes('Balance')) {
                        if (json.error?.message?.includes('Balance')) cleanError = 'Insufficient Balance (Quota)';
                        else cleanError = 'Rate limit exceeded';
                    }
                } catch { }
            }

            // Text-based fallback checks
            if (cleanError.includes('429') || cleanError.includes('quota')) cleanError = 'Rate limit exceeded (Quota)';
            if (cleanError.includes('Balance')) cleanError = 'Insufficient Balance (Quota)';
            if (cleanError.includes('User not found')) cleanError = 'Invalid API Key (Check Supabase Secrets)';


            // Return 200 so client sees the error message
            return new Response(
                JSON.stringify({ error: cleanError }),
                { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
            );
        }

        return new Response(
            JSON.stringify({ content }),
            { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );

    } catch (error: any) {
        console.error(`[${requestId}] Error:`, error.message);
        return new Response(
            JSON.stringify({ error: error.message || 'Internal server error' }),
            { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
    }
});