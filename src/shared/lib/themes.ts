import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export type Theme = {
    id: string;
    bg: string;
    sidebarBg: string;
    text: string;
    accent: string;
    inputBg: string;
    inputBorder: string;
    inputRadius: string;
    font: string; // 'font-sans', 'font-serif', 'font-mono'
    messageUserBg: string;
    messageAssistantBg: string;
    buttonVariant: 'green' | 'blue' | 'purple' | 'aqua' | 'orange' | 'white';
    // New Advanced Styling Props
    layoutType: 'default' | 'centered' | 'full-width';
    navbarStyle: 'sidebar' | 'floating' | 'minimal';
    inputStyle: 'pill' | 'rectangle' | 'minimal' | 'modern-pill';
    bubbleStyle: 'rounded' | 'square' | 'bubble' | 'minimal'; // 'minimal' = no bg for assistant
    avatarStyle: 'circle' | 'rounded-square' | 'hidden';
    welcomeMessageStyle: 'default' | 'centered-large' | 'minimal';
};

export const themes: Record<string, Theme> = {
    openai: {
        id: 'openai',
        bg: 'bg-[#212121]',
        sidebarBg: 'bg-[#171717]',
        text: 'text-gray-100',
        accent: 'text-white',
        inputBg: 'bg-[#2f2f2f]',
        inputBorder: 'border-white/10',
        inputRadius: 'rounded-[26px]',
        font: 'font-sans',
        messageUserBg: 'bg-[#2f2f2f]',
        messageAssistantBg: 'bg-transparent',
        buttonVariant: 'white',
        layoutType: 'centered',
        navbarStyle: 'sidebar',
        inputStyle: 'pill',
        bubbleStyle: 'minimal',
        avatarStyle: 'circle',
        welcomeMessageStyle: 'centered-large'
    },
    anthropic: {
        id: 'anthropic',
        bg: 'bg-[#2d2b29]', // Warm dark specific to Claude
        sidebarBg: 'bg-[#1f1d1b]',
        text: 'text-[#eaddcd]',
        accent: 'text-[#d97757]', // Claude orange
        inputBg: 'bg-[#3d3a37]',
        inputBorder: 'border-[#d97757]/20',
        inputRadius: 'rounded-xl',
        font: 'font-serif', // Claude characteristic
        messageUserBg: 'bg-[#3d3a37]',
        messageAssistantBg: 'bg-transparent',
        buttonVariant: 'orange',
        layoutType: 'centered',
        navbarStyle: 'sidebar',
        inputStyle: 'rectangle',
        bubbleStyle: 'minimal',
        avatarStyle: 'hidden', // Claude often just uses names or very minimal icons
        welcomeMessageStyle: 'centered-large' // "Coffee and Claude time?"
    },
    google: {
        id: 'google',
        bg: 'bg-[#131314]', // Gemini Dark
        sidebarBg: 'bg-[#1e1f20]',
        text: 'text-gray-100',
        accent: 'text-[#4dabf7]', // Google Blue
        inputBg: 'bg-[#1e1f20]',
        inputBorder: 'border-transparent',
        inputRadius: 'rounded-full',
        font: 'font-sans', // Google Sans (using default sans for now)
        messageUserBg: 'bg-[#282a2c]',
        messageAssistantBg: 'bg-transparent',
        buttonVariant: 'blue',
        layoutType: 'full-width',
        navbarStyle: 'sidebar',
        inputStyle: 'modern-pill',
        bubbleStyle: 'bubble',
        avatarStyle: 'circle',
        welcomeMessageStyle: 'default' // "Hi User, Happy New Year" style
    },
    xai: {
        id: 'xai',
        bg: 'bg-[#000000]', // Pitch black
        sidebarBg: 'bg-[#0a0a0a]',
        text: 'text-gray-100',
        accent: 'text-white',
        inputBg: 'bg-[#1a1a1a]', // Dark gray input
        inputBorder: 'border-white/10',
        inputRadius: 'rounded-[20px]', // Distinct curvature
        font: 'font-mono', // Techy feel
        messageUserBg: 'bg-[#1a1a1a]',
        messageAssistantBg: 'bg-transparent',
        buttonVariant: 'white',
        layoutType: 'centered',
        navbarStyle: 'minimal',
        inputStyle: 'pill',
        bubbleStyle: 'minimal',
        avatarStyle: 'hidden',
        welcomeMessageStyle: 'minimal'
    },
    deepseek: {
        id: 'deepseek',
        bg: 'bg-[#151718]', // DeepSeek specific dark blue-grey
        sidebarBg: 'bg-[#101213]',
        text: 'text-[#e8e6e3]',
        accent: 'text-[#4d8cff]', // DeepSeek Blue
        inputBg: 'bg-[#2b2d31]',
        inputBorder: 'border-transparent',
        inputRadius: 'rounded-2xl',
        font: 'font-sans',
        messageUserBg: 'bg-[#2b2d31]',
        messageAssistantBg: 'bg-transparent',
        buttonVariant: 'blue',
        layoutType: 'centered',
        navbarStyle: 'sidebar',
        inputStyle: 'rectangle', // Looks more like a contained rectangle in screenshot
        bubbleStyle: 'minimal',
        avatarStyle: 'circle',
        welcomeMessageStyle: 'default'
    },
    meta: {
        id: 'meta',
        bg: 'bg-[#0f1117]', // Dark blue-grey
        sidebarBg: 'bg-[#0b0c10]',
        text: 'text-gray-100',
        accent: 'text-blue-500',
        inputBg: 'bg-[#1a1d26]',
        inputBorder: 'border-blue-500/20',
        inputRadius: 'rounded-full',
        font: 'font-sans',
        messageUserBg: 'bg-blue-600',
        messageAssistantBg: 'bg-transparent',
        buttonVariant: 'blue',
        layoutType: 'centered',
        navbarStyle: 'floating',
        inputStyle: 'pill',
        bubbleStyle: 'bubble',
        avatarStyle: 'circle',
        welcomeMessageStyle: 'default'
    },
    default: {
        id: 'default',
        bg: 'bg-[#0f0f13]',
        sidebarBg: 'bg-black/40',
        text: 'text-gray-200',
        accent: 'text-neon-green',
        inputBg: 'bg-white/5',
        inputBorder: 'border-neon-green/30',
        inputRadius: 'rounded-lg',
        font: 'font-orbitron',
        messageUserBg: 'bg-neon-green/10',
        messageAssistantBg: 'bg-transparent',
        buttonVariant: 'green',
        layoutType: 'default',
        navbarStyle: 'sidebar',
        inputStyle: 'minimal',
        bubbleStyle: 'rounded',
        avatarStyle: 'rounded-square',
        welcomeMessageStyle: 'default'
    }
};

export const getThemeForProvider = (provider: string): Theme => {
    const p = provider.toLowerCase();
    if (p.includes('openai') || p.includes('gpt')) return themes.openai;
    if (p.includes('anthropic') || p.includes('claude')) return themes.anthropic;
    if (p.includes('google') || p.includes('gemini')) return themes.google;
    if (p.includes('meta') || p.includes('llama')) return themes.meta;
    if (p.includes('xai') || p.includes('grok')) return themes.xai;
    if (p.includes('deepseek')) return themes.deepseek;

    // Fallbacks
    if (p.includes('mistral')) return { ...themes.default, font: 'font-sans', accent: 'text-yellow-400', buttonVariant: 'orange' };

    return themes.default;
};
