import React from 'react';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

interface TelemetryData {
    time: string;
    latency: number;
    packetLoss: number;
}

interface BottomBarProps {
    data: TelemetryData[];
}

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        return (
            <div className="glass-panel p-3 rounded-lg border border-cyber-blue/20">
                <p className="text-[10px] text-gray-400 mb-1">{label}</p>
                <p className="text-sm font-bold text-cyber-blue">
                    {payload[0].value} {payload[0].name === 'latency' ? 'ms' : '%'}
                </p>
            </div>
        );
    }
    return null;
};

export const BottomBar: React.FC<BottomBarProps> = ({ data }) => {
    return (
        <div className="h-64 w-full glass-panel border-t border-cyber-blue/20 p-6 flex gap-10">
            <div className="flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyber-blue animate-pulse" />
                        Network Latency (ms)
                    </h3>
                    <span className="text-xl font-orbitron font-black text-cyber-blue">
                        {data[data.length - 1]?.latency || 0}
                        <span className="text-xs ml-1 font-medium opacity-50">MS</span>
                    </span>
                </div>
                <div className="flex-1 min-h-0">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data}>
                            <defs>
                                <linearGradient id="colorLatency" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#00f2ff" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#00f2ff" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                            <XAxis dataKey="time" hide />
                            <YAxis domain={[0, 100]} hide />
                            <Tooltip content={<CustomTooltip />} />
                            <Area
                                name="latency"
                                type="monotone"
                                dataKey="latency"
                                stroke="#00f2ff"
                                strokeWidth={2}
                                fillOpacity={1}
                                fill="url(#colorLatency)"
                                isAnimationActive={false}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="flex-1 flex flex-col">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xs font-bold text-gray-400 uppercase tracking-widest flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyber-magenta animate-pulse shadow-[0_0_8px_#ff00ff]" />
                        Packet Loss (%)
                    </h3>
                    <span className="text-xl font-orbitron font-black text-cyber-magenta">
                        {data[data.length - 1]?.packetLoss || 0}
                        <span className="text-xs ml-1 font-medium opacity-50">%</span>
                    </span>
                </div>
                <div className="flex-1 min-h-0">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data}>
                            <defs>
                                <linearGradient id="colorLoss" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#ff00ff" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#ff00ff" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                            <XAxis dataKey="time" hide />
                            <YAxis domain={[0, 10]} hide />
                            <Tooltip content={<CustomTooltip />} />
                            <Area
                                name="packetLoss"
                                type="monotone"
                                dataKey="packetLoss"
                                stroke="#ff00ff"
                                strokeWidth={2}
                                fillOpacity={1}
                                fill="url(#colorLoss)"
                                isAnimationActive={false}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};
