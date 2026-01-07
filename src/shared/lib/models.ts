export interface LLMModel {
    id: string;
    name: string;
    provider: string;
    description: string;
    color: 'green' | 'blue' | 'purple' | 'aqua' | 'orange' | 'white';
    route: string;
    apiModel: string;
    image: string;
    category: 'reasoning' | 'coding' | 'multimodal' | 'open-source' | 'fast';
    variants: string[];
    features?: {
        vision?: boolean;
        streaming?: boolean;
        maxTokens?: number;
    };
}

// Final 10 LLM Models - Ordered by Power/Popularity
export const llmModels: LLMModel[] = [
    // 1. GPT-4.1 - ChatGPT Logo
    {
        id: 'gpt',
        name: 'GPT-4.1',
        provider: 'OpenAI',
        description: 'Most advanced AI model',
        color: 'green',
        route: '/chat/gpt',
        apiModel: 'openai/gpt-4.1',
        image: 'https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg',
        category: 'reasoning',
        variants: ['openai/gpt-4.1'],
        features: { vision: true, streaming: true, maxTokens: 128000 }
    },
    // 2. Claude 3.5 Sonnet - Claude Logo
    {
        id: 'claude',
        name: 'Claude 3.5 Sonnet',
        provider: 'Anthropic',
        description: 'Advanced reasoning & analysis',
        color: 'orange',
        route: '/chat/claude',
        apiModel: 'anthropic/claude-3.5-sonnet',
        image: 'https://avatars.githubusercontent.com/u/76263028?s=200&v=4',
        category: 'reasoning',
        variants: ['anthropic/claude-3.5-sonnet'],
        features: { vision: true, streaming: true, maxTokens: 200000 }
    },
    // 3. Gemma 2 27B - Gemma Logo
    {
        id: 'gemma',
        name: 'Gemma 2 27B',
        provider: 'Google',
        description: 'Powerful open model',
        color: 'blue',
        route: '/chat/gemma',
        apiModel: 'google/gemma-2-27b-it',
        image: 'https://avatars.githubusercontent.com/u/1342004?s=200&v=4',
        category: 'reasoning',
        variants: ['google/gemma-2-27b-it'],
        features: { vision: false, streaming: true, maxTokens: 8192 }
    },
    // 4. Llama 3.3 70B - Llama Logo
    {
        id: 'llama',
        name: 'Llama 3.3 70B',
        provider: 'Groq',
        description: 'Ultra-fast inference',
        color: 'blue',
        route: '/chat/llama',
        apiModel: 'llama-3.3-70b-versatile',
        image: 'https://avatars.githubusercontent.com/u/130198177?s=200&v=4',
        category: 'open-source',
        variants: ['llama-3.3-70b-versatile'],
        features: { vision: false, streaming: true, maxTokens: 32768 }
    },
    // 5. DeepSeek V3 - DeepSeek Logo
    {
        id: 'deepseek',
        name: 'DeepSeek V3',
        provider: 'DeepSeek',
        description: 'Best for coding',
        color: 'blue',
        route: '/chat/deepseek',
        apiModel: 'deepseek/deepseek-chat',
        image: 'https://avatars.githubusercontent.com/u/148330874?s=200&v=4',
        category: 'coding',
        variants: ['deepseek/deepseek-chat'],
        features: { vision: false, streaming: true, maxTokens: 64000 }
    },
    // 6. Mixtral 8x7B - Mistral Logo
    {
        id: 'mixtral',
        name: 'Mixtral 8x7B',
        provider: 'Mistral',
        description: 'Fast MoE architecture',
        color: 'aqua',
        route: '/chat/mixtral',
        apiModel: 'open-mixtral-8x7b',
        image: 'https://avatars.githubusercontent.com/u/133160912?s=200&v=4',
        category: 'coding',
        variants: ['open-mixtral-8x7b'],
        features: { vision: false, streaming: true, maxTokens: 32768 }
    },
    // 7. Qwen 2.5 72B - Replaces BLOOM (Powerhouse)
    {
        id: 'bloom',
        name: 'Qwen 2.5 72B', // Retain ID but update Name/Model
        provider: 'Alibaba',
        description: 'Ultra-smart coding & reasoning',
        color: 'purple',
        route: '/chat/bloom',
        apiModel: 'qwen/qwen-2.5-72b-instruct',
        image: 'https://avatars.githubusercontent.com/u/141221163?s=200&v=4',
        category: 'reasoning',
        variants: ['qwen/qwen-2.5-72b-instruct'],
        features: { vision: false, streaming: true, maxTokens: 32768 }
    },
    // 8. Gemini 2.0 Flash - Replaces Jamba (Google Flagship)
    {
        id: 'gemini',
        name: 'Gemini 2.0 Flash',
        provider: 'Google',
        description: 'Next-gen multimodal',
        color: 'blue',
        route: '/chat/gemini',
        apiModel: 'google/gemini-2.0-flash-exp:free',
        image: 'https://avatars.githubusercontent.com/u/1342004?s=200&v=4',
        category: 'multimodal',
        variants: ['google/gemini-2.0-flash-exp:free'],
        features: { vision: true, streaming: true, maxTokens: 1000000 }
    },
    // 9. Microsoft Phi-4 - Replaces Qwen VL (Microsoft Power)
    {
        id: 'phi',
        name: 'Microsoft Phi-4',
        provider: 'Microsoft',
        description: 'Strong reasoning model',
        color: 'blue',
        route: '/chat/phi',
        apiModel: 'microsoft/phi-4',
        image: 'https://avatars.githubusercontent.com/u/6154722?s=200&v=4',
        category: 'reasoning',
        variants: ['microsoft/phi-4'],
        features: { vision: false, streaming: true, maxTokens: 4096 }
    },
    // 10. Nemotron 70B - Replaces Falcon (NVIDIA Power)
    {
        id: 'falcon',
        name: 'Nemotron 70B',
        provider: 'NVIDIA',
        description: 'Llama-3.1 tuned by NVIDIA',
        color: 'white',
        route: '/chat/falcon',
        apiModel: 'nvidia/llama-3.1-nemotron-70b-instruct',
        image: 'https://avatars.githubusercontent.com/u/1728152?s=200&v=4',
        category: 'reasoning',
        variants: ['nvidia/llama-3.1-nemotron-70b-instruct'],
        features: { vision: false, streaming: true, maxTokens: 32768 }
    }
];
