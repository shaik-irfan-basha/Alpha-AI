import { useNavigate } from 'react-router-dom';
import { Plus, MessageSquare, PanelLeftClose, PanelLeft, Home, LayoutDashboard, MoreVertical, Trash2, Edit2, X, Check } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { cn } from '@/shared/lib/utils';
import { Theme } from '@/shared/lib/themes';
import { ChatHistory } from '@/shared/lib/api';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";

interface ChatSidebarProps {
    currentModelId: string;
    isOpen: boolean;
    onToggle: () => void;
    theme: Theme;
    history: ChatHistory[];
    currentChatId: string | null;
    onSelectChat: (chatId: string) => void;
    onDeleteChat: (chatId: string) => void;
    onRenameChat: (chatId: string, newTitle: string) => void;
    onNewChat: () => void;
}

export default function ChatSidebar({
    currentModelId,
    isOpen,
    onToggle,
    theme,
    history,
    currentChatId,
    onSelectChat,
    onDeleteChat,
    onRenameChat,
    onNewChat
}: ChatSidebarProps) {
    const navigate = useNavigate();
    const [editingChatId, setEditingChatId] = useState<string | null>(null);
    const [editTitle, setEditTitle] = useState('');
    const editInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (editingChatId && editInputRef.current) {
            editInputRef.current.focus();
        }
    }, [editingChatId]);

    const handleStartRename = (chat: ChatHistory) => {
        setEditingChatId(chat.id);
        setEditTitle(chat.title);
    };

    const handleSubmitRename = (chatId: string) => {
        if (editTitle.trim()) {
            onRenameChat(chatId, editTitle.trim());
        }
        setEditingChatId(null);
    };

    return (
        <div
            className={cn(
                "fixed md:relative inset-y-0 left-0 z-40 border-r border-white/5 transition-all duration-300 flex flex-col font-sans backdrop-blur-xl bg-black/80",
                isOpen ? "w-[280px] translate-x-0" : "w-0 -translate-x-full opacity-0 overflow-hidden",
                theme.sidebarBg,
                theme.text
            )}
        >
            {/* Top Actions */}
            <div className="p-4 flex gap-2">
                <button
                    onClick={onNewChat}
                    className="flex-1 flex items-center gap-2 px-3 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors border border-white/10"
                >
                    <Plus size={16} />
                    <span className="text-sm font-medium">New chat</span>
                </button>
                <button
                    onClick={onToggle}
                    className="p-2 rounded-lg hover:bg-white/10 text-gray-400 transition-colors"
                >
                    <PanelLeftClose size={20} />
                </button>
            </div>

            {/* Navigation Links */}
            <div className="px-2 mb-4 space-y-1">
                <button
                    onClick={() => navigate('/dashboard')}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 text-gray-300 transition-colors"
                >
                    <LayoutDashboard size={18} />
                    <span className="text-sm">Dashboard</span>
                </button>
                <button
                    onClick={() => navigate('/')}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 text-gray-300 transition-colors"
                >
                    <Home size={18} />
                    <span className="text-sm">Home</span>
                </button>
            </div>

            {/* Recent Chats List */}
            <div className="flex-1 overflow-y-auto px-2 scrollbar-thin scrollbar-thumb-white/10">
                <div className="mb-2 px-3 text-[10px] font-bold text-gray-500 uppercase tracking-wider font-orbitron">
                    History
                </div>

                {history.length === 0 ? (
                    <div className="text-center py-8 opacity-50">
                        <MessageSquare size={24} className="mx-auto mb-2 opacity-50" />
                        <p className="text-xs font-orbitron text-gray-500">NO RECENT UPLINKS</p>
                    </div>
                ) : (
                    <div className="space-y-1">
                        {history.map(chat => (
                            <div
                                key={chat.id}
                                className={cn(
                                    "group relative flex items-center gap-2 px-3 py-2 rounded-lg transition-colors cursor-pointer",
                                    currentChatId === chat.id ? "bg-white/10 text-white" : "hover:bg-white/5 text-gray-400 hover:text-gray-200"
                                )}
                            >
                                <MessageSquare size={16} className={cn("flex-shrink-0", currentChatId === chat.id ? "text-neon-blue" : "text-gray-600")} />

                                {editingChatId === chat.id ? (
                                    <div className="flex-1 flex items-center gap-1 min-w-0">
                                        <input
                                            ref={editInputRef}
                                            type="text"
                                            value={editTitle}
                                            onChange={(e) => setEditTitle(e.target.value)}
                                            onKeyDown={(e) => {
                                                if (e.key === 'Enter') handleSubmitRename(chat.id);
                                                if (e.key === 'Escape') setEditingChatId(null);
                                            }}
                                            onBlur={() => handleSubmitRename(chat.id)}
                                            className="flex-1 bg-black/50 border border-neon-blue/50 rounded px-1.5 py-0.5 text-xs text-white outline-none min-w-0"
                                        />
                                        <button onClick={() => handleSubmitRename(chat.id)} className="text-neon-green hover:bg-white/10 rounded p-0.5"><Check size={12} /></button>
                                        <button onClick={() => setEditingChatId(null)} className="text-red-400 hover:bg-white/10 rounded p-0.5"><X size={12} /></button>
                                    </div>
                                ) : (
                                    <>
                                        <span onClick={() => onSelectChat(chat.id)} className="flex-1 text-sm truncate select-none">{chat.title}</span>

                                        <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center">
                                            <DropdownMenu>
                                                <DropdownMenuTrigger className="p-1 rounded-md hover:bg-white/10 text-gray-400 hover:text-white outline-none">
                                                    <MoreVertical size={14} />
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent className="bg-[#1a1a1a] border border-white/10 text-gray-200 min-w-[120px] backdrop-blur-xl">
                                                    <DropdownMenuItem onClick={() => handleStartRename(chat)} className="gap-2 cursor-pointer text-xs font-orbitron hover:bg-white/10 focus:bg-white/10">
                                                        <Edit2 size={12} /> Rename
                                                    </DropdownMenuItem>
                                                    <DropdownMenuItem onClick={() => onDeleteChat(chat.id)} className="gap-2 cursor-pointer text-xs font-orbitron text-red-400 hover:text-red-300 hover:bg-red-900/20 focus:bg-red-900/20">
                                                        <Trash2 size={12} /> Delete
                                                    </DropdownMenuItem>
                                                </DropdownMenuContent>
                                            </DropdownMenu>
                                        </div>
                                    </>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* User Profile / Bottom Section */}
            <div className="p-4 border-t border-white/10 bg-black/20">
                <div className="flex items-center gap-2 px-2 py-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-neon-green animate-pulse"></div>
                    <span className="text-[10px] font-orbitron text-gray-500 uppercase tracking-wider">Secure Connection</span>
                </div>
            </div>
        </div>
    );
}
