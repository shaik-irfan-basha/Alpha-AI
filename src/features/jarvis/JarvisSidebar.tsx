import { MessageSquare, Plus, Trash2, X, Check, MoreVertical, Edit2, PanelLeftClose } from 'lucide-react';
import { format } from 'date-fns';
import { useState, useRef, useEffect } from 'react';
import { cn } from '@/shared/lib/utils';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";

interface JarvisRun {
    id: string;
    prompt: string;
    created_at: string;
    synthesis?: string;
}

interface JarvisSidebarProps {
    isOpen: boolean;
    onToggle: () => void;
    history: JarvisRun[];
    onSelectRun: (run: JarvisRun) => void;
    onNewChat: () => void;
    currentRunId: string | null;
    onDeleteRun: (runId: string) => void;
    onRenameRun: (runId: string, newTitle: string) => void;
}

export default function JarvisSidebar({
    isOpen,
    onToggle,
    history,
    onSelectRun,
    onNewChat,
    currentRunId,
    onDeleteRun,
    onRenameRun
}: JarvisSidebarProps) {
    const [editingRunId, setEditingRunId] = useState<string | null>(null);
    const [editAddress, setEditAddress] = useState('');
    const editInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (editingRunId && editInputRef.current) {
            editInputRef.current.focus();
        }
    }, [editingRunId]);

    const handleStartRename = (run: JarvisRun, e: React.MouseEvent) => {
        e.stopPropagation();
        setEditingRunId(run.id);
        setEditAddress(run.prompt);
    };

    const handleSubmitRename = (runId: string) => {
        if (editAddress.trim()) {
            onRenameRun(runId, editAddress.trim());
        }
        setEditingRunId(null);
    };

    // Group history by date labels
    const groupedHistory = history.reduce((groups, run) => {
        const date = new Date(run.created_at);
        const today = new Date();
        const yesterday = new Date(today);
        yesterday.setDate(yesterday.getDate() - 1);

        let label = 'Older';
        if (date.toDateString() === today.toDateString()) {
            label = 'Today';
        } else if (date.toDateString() === yesterday.toDateString()) {
            label = 'Yesterday';
        } else if (date > new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)) {
            label = 'Previous 7 Days';
        }

        if (!groups[label]) groups[label] = [];
        groups[label].push(run);
        return groups;
    }, {} as Record<string, JarvisRun[]>);

    return (
        <>
            {/* Mobile Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 md:hidden"
                    onClick={onToggle}
                />
            )}

            {/* Sidebar Container */}
            <div className={cn(
                "fixed md:relative inset-y-0 left-0 z-40 bg-black/80 backdrop-blur-xl border-r border-white/10 flex flex-col transition-all duration-300 ease-in-out overflow-hidden",
                isOpen ? "w-[280px] translate-x-0" : "w-0 -translate-x-full opacity-0"
            )}>
                <div className="p-4 border-b border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-neon-purple font-audiowide text-sm">
                        <div className="w-2 h-2 rounded-full bg-neon-purple animate-pulse"></div>
                        <span>ARCHIVES</span>
                    </div>
                    <button
                        onClick={onToggle}
                        className="md:hidden p-2 text-gray-400 hover:text-white"
                    >
                        <X size={18} />
                    </button>
                </div>

                {/* Top Actions */}
                <div className="p-4 flex gap-2">
                    <button
                        onClick={() => {
                            onNewChat();
                            if (window.innerWidth < 768) onToggle();
                        }}
                        className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-white/5 hover:bg-neon-purple/20 border border-white/10 hover:border-neon-purple/50 rounded-lg transition-all duration-300 group"
                    >
                        <Plus size={16} className="text-neon-purple group-hover:scale-110 transition-transform" />
                        <span className="font-orbitron text-sm text-gray-300 group-hover:text-white">NEW LINK</span>
                    </button>
                    <button
                        onClick={onToggle}
                        className="p-2 rounded-lg hover:bg-white/10 text-gray-400 hover:text-white transition-colors border border-transparent hover:border-white/5"
                        title="Close Sidebar"
                    >
                        <PanelLeftClose size={20} />
                    </button>
                </div>

                {/* History List - Data Log Style */}
                <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-neon-purple/20 scrollbar-track-transparent">
                    <div className="px-3 pb-4 space-y-6">
                        {Object.entries(groupedHistory).map(([label, runs]) => (
                            <div key={label}>
                                <div className="flex items-center gap-2 px-3 mb-3">
                                    <div className="w-1 h-1 bg-neon-purple rounded-full"></div>
                                    <h3 className="text-[10px] font-mono text-neon-purple/70 uppercase tracking-[0.2em]">
                                        {label}
                                    </h3>
                                    <div className="h-px flex-1 bg-gradient-to-r from-neon-purple/20 to-transparent"></div>
                                </div>
                                <div className="space-y-1">
                                    {runs.map((run) => (
                                        <div
                                            key={run.id}
                                            onClick={() => {
                                                onSelectRun(run);
                                                if (window.innerWidth < 768) onToggle();
                                            }}
                                            className={cn(
                                                "group relative w-full text-left p-3 rounded-sm flex items-center gap-3 transition-all duration-200 cursor-pointer border-l-2",
                                                currentRunId === run.id
                                                    ? "bg-neon-purple/10 border-neon-purple text-white"
                                                    : "hover:bg-white/5 text-gray-400 hover:text-cyan-400 border-transparent hover:border-cyan-500/50"
                                            )}
                                        >
                                            {/* Hover Glitch Decorations */}
                                            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none overflow-hidden">
                                                <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-cyan-500/50"></div>
                                                <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-cyan-500/50"></div>
                                            </div>

                                            <div className={cn("flex-shrink-0 font-mono text-[10px]", currentRunId === run.id ? "text-neon-purple" : "text-gray-600 group-hover:text-cyan-500")}>
                                                {currentRunId === run.id ? '>>' : '//'}
                                            </div>

                                            {editingRunId === run.id ? (
                                                <div className="flex-1 flex items-center gap-1 min-w-0" onClick={e => e.stopPropagation()}>
                                                    <input
                                                        ref={editInputRef}
                                                        type="text"
                                                        value={editAddress}
                                                        onChange={(e) => setEditAddress(e.target.value)}
                                                        onKeyDown={(e) => {
                                                            if (e.key === 'Enter') handleSubmitRename(run.id);
                                                            if (e.key === 'Escape') setEditingRunId(null);
                                                        }}
                                                        onBlur={() => handleSubmitRename(run.id)}
                                                        className="flex-1 bg-black/80 border border-neon-purple text-neon-purple font-mono text-xs p-1 outline-none min-w-0"
                                                    />
                                                    <button onClick={() => handleSubmitRename(run.id)} className="text-neon-green hover:bg-white/10 p-1"><Check size={12} /></button>
                                                    <button onClick={() => setEditingRunId(null)} className="text-red-400 hover:bg-white/10 p-1"><X size={12} /></button>
                                                </div>
                                            ) : (
                                                <>
                                                    <div className="flex-1 min-w-0">
                                                        <p className="text-xs font-mono truncate leading-tight tracking-tight group-hover:tracking-normal transition-all">
                                                            {run.prompt}
                                                        </p>
                                                        <div className="flex items-center gap-2 mt-1">
                                                            <span className="text-[9px] opacity-40 font-mono group-hover:text-cyan-500/70">
                                                                ID: {run.id.slice(0, 4)}
                                                            </span>
                                                            <span className="text-[9px] opacity-40 font-mono">
                                                                {format(new Date(run.created_at), 'HH:mm')}
                                                            </span>
                                                        </div>
                                                    </div>

                                                    <div className="opacity-0 group-hover:opacity-100 transition-opacity flex items-center" onClick={e => e.stopPropagation()}>
                                                        <DropdownMenu>
                                                            <DropdownMenuTrigger className="p-1 hover:bg-white/10 text-gray-500 hover:text-white outline-none transition-colors">
                                                                <MoreVertical size={14} />
                                                            </DropdownMenuTrigger>
                                                            <DropdownMenuContent className="bg-[#0a0a0a] border border-white/10 text-gray-200 min-w-[140px] backdrop-blur-xl z-[60]">
                                                                <DropdownMenuItem onClick={(e) => handleStartRename(run, e)} className="gap-2 cursor-pointer text-xs font-mono hover:bg-white/10 hover:text-cyan-400">
                                                                    <Edit2 size={12} /> RENAME_FILE
                                                                </DropdownMenuItem>
                                                                <DropdownMenuItem onClick={() => onDeleteRun(run.id)} className="gap-2 cursor-pointer text-xs font-mono text-red-400 hover:text-red-300 hover:bg-red-900/10">
                                                                    <Trash2 size={12} /> PURGE_DATA
                                                                </DropdownMenuItem>
                                                            </DropdownMenuContent>
                                                        </DropdownMenu>
                                                    </div>
                                                </>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Footer */}
                <div className="p-4 border-t border-white/5 bg-black/20">
                    <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/5 border border-white/5">
                        <div className="w-2 h-2 rounded-full bg-neon-green animate-pulse"></div>
                        <span className="text-[10px] font-orbitron text-gray-400">DATABASE: ONLINE</span>
                    </div>
                </div>
            </div>
        </>
    );
}
