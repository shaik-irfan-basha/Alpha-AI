// @ts-nocheck
import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': '*',
};

// --- API CLIENTS ---

async function callGemini(apiKey: string, prompt: string) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${apiKey}`;
    const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }]
        })
    });
    if (!response.ok) throw new Error(`Gemini Error: ${response.statusText}`);
    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response';
}

async function callOpenAI(apiKey: string, prompt: string) {
    const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            model: 'gpt-4o',
            messages: [{ role: 'user', content: prompt }],
            temperature: 0.7,
            max_tokens: 2000
        })
    });
    if (!response.ok) throw new Error(`OpenAI Error: ${response.statusText}`);
    const data = await response.json();
    return data.choices?.[0]?.message?.content || 'No response';
}

async function callGroq(apiKey: string, prompt: string, model: string = 'llama-3.3-70b-versatile') {
    // Map model IDs to Groq format
    let groqModel = model;
    if (model.includes('llama-3.3')) groqModel = 'llama-3.3-70b-versatile';
    else if (model.includes('llama-3.1') && model.includes('8b')) groqModel = 'llama-3.1-8b-instant';
    else if (model.includes('llama-3.1')) groqModel = 'llama-3.1-70b-versatile';
    else if (model.includes('llama')) groqModel = 'llama-3.3-70b-versatile';

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            model: groqModel,
            messages: [{ role: 'user', content: prompt }],
            temperature: 0.7,
            max_tokens: 2000
        })
    });
    if (!response.ok) throw new Error(`Groq Error: ${response.statusText}`);
    const data = await response.json();
    return data.choices?.[0]?.message?.content || 'No response';
}

async function callDeepSeek(apiKey: string, prompt: string) {
    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            model: 'deepseek-chat',
            messages: [{ role: 'user', content: prompt }],
            temperature: 0.7,
            max_tokens: 2000
        })
    });
    if (!response.ok) throw new Error(`DeepSeek Error: ${response.statusText}`);
    const data = await response.json();
    return data.choices?.[0]?.message?.content || 'No response';
}

// Helper to get and clean OpenRouter keys
function getOpenRouterKeys(): string[] {
    const envKeys = Deno.env.get('OPENROUTER_API_KEY');
    if (!envKeys) return [];
    // Split by comma, trim, and remove any accidental quotes
    return envKeys.split(',').map(k => k.trim().replace(/['"]/g, '')).filter(k => k.length > 10);
}

async function callOpenRouter(prompt: string, model: string) {
    const keys = getOpenRouterKeys();
    if (keys.length === 0) throw new Error('OPENROUTER_API_KEY not configured');

    // Shuffle keys for randomness check
    const shuffledKeys = keys.sort(() => Math.random() - 0.5);

    let lastError;

    for (const apiKey of shuffledKeys) {
        try {
            console.log(`Trying OpenRouter key: ${apiKey.slice(0, 8)}... for model ${model}`);
            const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${apiKey}`,
                    'Content-Type': 'application/json',
                    'HTTP-Referer': 'https://alphaai.app',
                    'X-Title': 'ALPHA AI JARVIS',
                },
                body: JSON.stringify({
                    model: model,
                    messages: [{ role: 'user', content: prompt }],
                    temperature: 0.7,
                    max_tokens: 1000
                })
            });

            if (response.status === 402 || response.status === 401 || response.status === 429) {
                // Rate limit/No Credits/Unauthorized - Try next key
                console.warn(`Key ${apiKey.slice(0, 8)} failed: ${response.status}. Retrying...`);
                lastError = new Error(`OpenRouter ${response.status}: Payment/Limit/Auth`);
                continue;
            }

            if (!response.ok) {
                const errorText = await response.text();
                try {
                    const errBody = JSON.parse(errorText);
                    throw new Error(`OpenRouter Error: ${errBody.error?.message || response.statusText}`);
                } catch (parseErr) {
                    // If JSON parse failed, throw the original text
                    // check if parseErr is the one we threw above or actual parse error
                    if (parseErr instanceof Error && parseErr.message.startsWith('OpenRouter Error:')) {
                        throw parseErr;
                    }
                    throw new Error(`OpenRouter Error: ${response.status} ${errorText}`);
                }
            }

            const data = await response.json();
            return data.choices?.[0]?.message?.content || 'No response';

        } catch (err: any) {
            console.error(`Key attempt failed: ${err.message}`);
            lastError = err;
            // Don't retry on 404 (Model not found) or 400 (Bad Request)
            if (err.message.includes('404') || err.message.includes('Bad Request')) throw err;
        }
    }

    throw lastError || new Error('All OpenRouter keys failed');
}

async function callAI21(apiKey: string, prompt: string, model: string = 'j2-mid') {
    const response = await fetch('https://api.ai21.com/studio/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            model: model,
            messages: [{ role: 'user', content: prompt }],
            temperature: 0.7,
            max_tokens: 1024
        })
    });
    if (!response.ok) throw new Error(`AI21 Error: ${response.statusText}`);
    const data = await response.json();
    return data.choices?.[0]?.message?.content || 'No response';
}

async function callMistral(apiKey: string, prompt: string, model: string = 'open-mixtral-8x7b') {
    const response = await fetch('https://api.mistral.ai/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Authorization': `Bearer ${apiKey}`,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            model: model,
            messages: [{ role: 'user', content: prompt }],
            temperature: 0.7,
            max_tokens: 2000
        })
    });
    if (!response.ok) throw new Error(`Mistral Error: ${response.statusText}`);
    const data = await response.json();
    return data.choices?.[0]?.message?.content || 'No response';
}

// --- MAIN HANDLER ---

Deno.serve(async (req) => {
    const requestId = crypto.randomUUID().slice(0, 8);

    if (req.method === 'OPTIONS') {
        return new Response(null, { status: 204, headers: corsHeaders });
    }

    try {
        // 1. Auth Check
        const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
        const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
        const supabase = createClient(supabaseUrl, supabaseServiceKey);

        const authHeader = req.headers.get('Authorization');
        if (!authHeader) {
            return new Response(JSON.stringify({ error: 'Auth required' }), { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
        }
        const token = authHeader.replace('Bearer ', '');
        const { data: { user }, error: authError } = await supabase.auth.getUser(token);
        if (authError || !user) {
            return new Response(JSON.stringify({ error: 'Unauthorized' }), { status: 401, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
        }

        // 2. Parse Body
        const { prompt, models } = await req.json();
        if (!prompt || !models || !Array.isArray(models)) {
            return new Response(JSON.stringify({ error: 'Invalid body' }), { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });
        }

        console.log(`[${requestId}] JARVIS: Processing ${models.length} models`);

        // 3. Prepare Keys
        const geminiEnvKeys = Deno.env.get('GEMINI_API_KEY');
        const geminiKeys = geminiEnvKeys ? geminiEnvKeys.split(',').map(k => k.trim()).filter(Boolean) : [];
        const openaiEnvKeys = Deno.env.get('OPENAI_API_KEY');
        const openaiKeys = openaiEnvKeys ? openaiEnvKeys.split(',').map(k => k.trim()).filter(Boolean) : [];
        const groqKey = Deno.env.get('GROQ_API_KEY');

        // OpenRouter Rotation Logic
        const orEnvKeys = Deno.env.get('OPENROUTER_API_KEY');
        const orKeys = orEnvKeys ? orEnvKeys.split(',').map(k => k.trim()).filter(Boolean) : [];

        const groqEnvKeys = Deno.env.get('GROQ_API_KEY');
        const groqKeys = groqEnvKeys ? groqEnvKeys.split(',').map(k => k.trim()).filter(Boolean) : [];

        const deepseekEnvKeys = Deno.env.get('DEEPSEEK_API_KEY');
        const deepseekKeys = deepseekEnvKeys ? deepseekEnvKeys.split(',').map(k => k.trim()).filter(Boolean) : [];

        const huggingfaceKey = Deno.env.get('HUGGINGFACE_API_KEY');
        const mistralKey = Deno.env.get('MISTRAL_API_KEY');
        const ai21Key = Deno.env.get('AI21_API_KEY');

        // 4. Execute Parallel Requests with Staggering
        // We define a smart router function
        const executeModel = async (modelId: string, index: number) => {
            // Add staggering to avoid rate limits (250ms delay per index)
            await new Promise(resolve => setTimeout(resolve, index * 250));

            try {
                // Direct Routes
                if (modelId.includes('gemini') && geminiKeys.length > 0) {
                    // Retry Logic for Gemini (429 handling)
                    const shuffled = [...geminiKeys].sort(() => 0.5 - Math.random());
                    let lastError;

                    for (const key of shuffled) {
                        try {
                            return { model: modelId, content: await callGemini(key, prompt), success: true };
                        } catch (err: any) {
                            console.error(`Gemini key failed: ${err.message}`);
                            lastError = err;
                            // Reset loop to try next key
                        }
                    }
                    if (lastError) throw lastError;
                }
                if ((modelId.includes('gpt') || modelId.includes('openai')) && openaiKeys.length > 0) {
                    // Retry Logic: Shuffle and try keys until one works
                    const shuffled = [...openaiKeys].sort(() => 0.5 - Math.random());
                    let lastError;

                    for (const key of shuffled) {
                        try {
                            return { model: modelId, content: await callOpenAI(key, prompt), success: true };
                        } catch (err: any) {
                            console.error(`OpenAI key failed: ${err.message}`);
                            lastError = err;
                            // Reset loop to try next key
                        }
                    }
                    // If all failed, throw the last error
                    if (lastError) throw lastError;
                }
                if (modelId.includes('llama') && !modelId.includes('nemotron') && !modelId.includes('nvidia')) {
                    // Keys now global

                    if (groqKeys.length > 0) {
                        const shuffled = [...groqKeys].sort(() => 0.5 - Math.random());
                        let lastError;

                        for (const key of shuffled) {
                            try {
                                return { model: modelId, content: await callGroq(key, prompt, modelId), success: true };
                            } catch (err: any) {
                                console.error(`Groq key failed: ${err.message}`);
                                lastError = err;
                            }
                        }
                        if (lastError) console.error(`All Groq keys failed, falling back to OpenRouter: ${lastError.message}`);
                    }
                }

                // Direct DeepSeek API
                if (modelId.includes('deepseek')) {
                    if (deepseekKeys.length > 0) {
                        const shuffled = [...deepseekKeys].sort(() => 0.5 - Math.random());
                        let lastError;

                        for (const key of shuffled) {
                            try {
                                return { model: modelId, content: await callDeepSeek(key, prompt), success: true };
                            } catch (err: any) {
                                console.error(`DeepSeek key failed: ${err.message}`);
                                lastError = err;
                            }
                        }
                        // If all keys failed, throw instead of falling through to OpenRouter
                        if (lastError) throw lastError;
                    } else {
                        throw new Error('DEEPSEEK_API_KEY not configured');
                    }
                }

                // Falcon 180B routed to OpenRouter automatically


                // Direct Mistral API for Mixtral
                if (modelId.includes('mixtral') || modelId.includes('mistral')) {
                    if (mistralKey) {
                        try {
                            return { model: modelId, content: await callMistral(mistralKey, prompt, modelId), success: true };
                        } catch (err: any) {
                            console.error(`Mistral call failed: ${err.message}`);
                            return { model: modelId, content: `Mistral Error: ${err.message}`, success: false };
                        }
                    } else {
                        return { model: modelId, content: 'MISTRAL_API_KEY not configured', success: false };
                    }
                }

                // Models use OpenRouter free tier/paid tier - pass directly
                let orModelId = modelId;

                // Load Balance OpenRouter Keys (Random selection from pool) is handled inside callOpenRouter
                // We just call it directly now
                try {
                    return { model: modelId, content: await callOpenRouter(prompt, orModelId), success: true };
                } catch (err: any) {
                    throw err; // Let catch block handle formatting
                }

            } catch (err: any) {
                console.error(`[${requestId}] Failed ${modelId}: ${err.message}`);

                // Clean up error message (remove raw JSON dumps)
                let cleanError = err.message;
                if (cleanError.includes('{')) {
                    try {
                        const json = JSON.parse(cleanError.substring(cleanError.indexOf('{')));
                        if (json.error?.message) cleanError = json.error.message;
                    } catch { }
                }
                if (cleanError.includes('429')) cleanError = 'Rate limit exceeded (Quota)';

                // Return descriptive error for UI (lowercase 'error' for frontend detection)
                return { model: modelId, content: `API error: ${cleanError}`, success: false };
            }
        };

        const modelPromises = models.map((m, i) => executeModel(m, i));
        const results = await Promise.all(modelPromises);

        // 5. Synthesis (Smart Fallback)
        let synthesis = 'Synthesis unavailable.';
        const successful = results.filter(r => r.success);

        if (successful.length > 0) {
            const synthPrompt = `Synthesize these AI responses into one clear answer for: "${prompt}"\n\nResponses:\n${successful.map(r => `[${r.model}]: ${r.content}`).join('\n\n')}`;

            // 1. Try Llama 3.3 (Groq) First (Fastest & Working)
            if (groqKeys.length > 0) {
                try {
                    const key = groqKeys[Math.floor(Math.random() * groqKeys.length)];
                    synthesis = await callGroq(key, synthPrompt);
                    console.log('Synthesis generated by Llama 3.3');
                } catch (e) { console.error('Groq synthesis failed', e); }
            }

            // 2. Try DeepSeek (Second Best)
            if (synthesis === 'Synthesis unavailable.' && deepseekKeys.length > 0) {
                try {
                    const key = deepseekKeys[Math.floor(Math.random() * deepseekKeys.length)];
                    synthesis = await callDeepSeek(key, synthPrompt);
                    console.log('Synthesis generated by DeepSeek');
                } catch (e) { console.error('DeepSeek synthesis failed', e); }
            }

            // 3. Try OpenRouter (Mistral)
            if (synthesis === 'Synthesis unavailable.' && orKeys.length > 0) {
                try {
                    // Use Mistral Large
                    const key = orKeys[Math.floor(Math.random() * orKeys.length)];
                    synthesis = await callOpenRouter(key, 'mistralai/mistral-large-2411', synthPrompt);
                } catch (e) { console.error('OpenRouter synthesis failed', e); }
            }

            // 3. Try Gemini (Fallback)
            if (synthesis === 'Synthesis unavailable.' && geminiKeys.length > 0) {
                try {
                    const key = geminiKeys[Math.floor(Math.random() * geminiKeys.length)];
                    synthesis = await callGemini(key, synthPrompt + "\n\nProvide a concise synthesis.");
                } catch (e) { console.error('Gemini synthesis failed', e); }
            }

            // 4. Try Groq (Llama)
            if (synthesis === 'Synthesis unavailable.' && groqKeys.length > 0) {
                try {
                    const key = groqKeys[Math.floor(Math.random() * groqKeys.length)];
                    synthesis = await callGroq(key, synthPrompt);
                } catch (e) { console.error('Groq synthesis failed', e); }
            }
        }

        // 6. DB Log (Async)
        const responsesMap = results.reduce((acc, r) => ({ ...acc, [r.model]: r.content }), {});
        supabase.from('app_845ce27aff_jarvis_runs').insert({
            user_id: user.id,
            prompt,
            model_responses: responsesMap,
            synthesis
        }).then(({ error }) => { if (error) console.error('DB Insert Error', error) });

        return new Response(
            JSON.stringify({ responses: results, synthesis }),
            { status: 200, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );

    } catch (err: any) {
        return new Response(
            JSON.stringify({ error: err.message }),
            { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
    }
});