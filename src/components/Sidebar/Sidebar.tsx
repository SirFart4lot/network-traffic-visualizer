import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, Activity, AlertCircle, ShieldCheck, PlayCircle } from 'lucide-react';

interface Job {
    id: string;
    name: string;
    status: 'running' | 'queued' | 'failed';
    region: string;
}

interface SidebarProps {
    jobs: Job[];
    onDispatch: () => void;
}

const statusColors = {
    running: 'text-cyber-blue',
    queued: 'text-amber-400',
    failed: 'text-red-500',
};

const statusIcons = {
    running: <Activity size={14} className="animate-pulse" />,
    queued: <AlertCircle size={14} />,
    failed: <ShieldCheck size={14} />,
};

export const Sidebar: React.FC<SidebarProps> = ({ jobs, onDispatch }) => {
    return (
        <div className="w-80 h-full flex flex-col p-6 glass-panel border-r border-cyber-blue/20">
            <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-lg bg-cyber-blue/10 flex items-center justify-center border border-cyber-blue/30 neon-border">
                    <Terminal className="text-cyber-blue" size={24} />
                </div>
                <div>
                    <h1 className="font-orbitron text-lg font-bold text-white leading-none">NETVISOR</h1>
                    <span className="text-[10px] text-cyber-blue/60 tracking-[0.2em] font-medium">CORE SYSTEMS V4.1</span>
                </div>
            </div>

            <div className="flex-1 flex flex-col min-h-0">
                <div className="flex items-center justify-between mb-4 px-1">
                    <h2 className="text-xs font-bold text-gray-400 uppercase tracking-widest">Active Operations</h2>
                    <span className="text-[10px] bg-cyber-blue/10 text-cyber-blue px-2 py-0.5 rounded-full border border-cyber-blue/20">
                        {jobs.length} ACTIVE
                    </span>
                </div>

                <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-hide">
                    <AnimatePresence mode="popLayout">
                        {jobs.map((job) => (
                            <motion.div
                                key={job.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="p-3 rounded-lg bg-white/5 border border-white/10 hover:border-cyber-blue/30 transition-colors group"
                            >
                                <div className="flex items-center justify-between mb-1">
                                    <span className="text-xs font-semibold text-white group-hover:text-cyber-blue transition-colors">
                                        {job.name}
                                    </span>
                                    <span className={`${statusColors[job.status]} flex items-center gap-1.5`}>
                                        {statusIcons[job.status]}
                                        <span className="text-[10px] font-bold uppercase tracking-tighter">
                                            {job.status}
                                        </span>
                                    </span>
                                </div>
                                <div className="text-[10px] text-gray-500 flex justify-between">
                                    <span>ID: {job.id.split('-')[1]}</span>
                                    <span className="uppercase text-gray-400">{job.region}</span>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>

            <div className="mt-8">
                <button
                    onClick={onDispatch}
                    className="w-full py-4 rounded-xl bg-cyber-blue text-black font-orbitron font-black text-sm tracking-wider flex items-center justify-center gap-2 hover:bg-white transition-all hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_20px_rgba(0,242,255,0.3)] group"
                >
                    <PlayCircle size={18} className="group-hover:rotate-12 transition-transform" />
                    DISPATCH DIAGNOSTIC
                </button>
                <p className="text-[9px] text-center text-gray-500 mt-4 uppercase tracking-[0.2em]">
                    Authorized Personnel Only
                </p>
            </div>
        </div>
    );
};
