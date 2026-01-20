import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GlobeCanvas } from './components/Globe/Globe';
import { Sidebar } from './components/Sidebar/Sidebar';
import { BottomBar } from './components/BottomBar/BottomBar';
import { Bell, Cpu, Globe, Zap } from 'lucide-react';

// Types
interface Job {
  id: string;
  name: string;
  status: 'running' | 'queued' | 'failed';
  region: string;
}

interface TelemetryData {
  time: string;
  latency: number;
  packetLoss: number;
}

function App() {
  const [jobs, setJobs] = useState<Job[]>([
    { id: 'job-1', name: 'Global Sync Alpha', status: 'running', region: 'Europe' },
    { id: 'job-2', name: 'Latency Probe VII', status: 'queued', region: 'North America' },
    { id: 'job-3', name: 'Security Audit', status: 'running', region: 'Asia Pacific' },
  ]);

  const [telemetry, setTelemetry] = useState<TelemetryData[]>([]);
  const [showNotification, setShowNotification] = useState(false);

  // Initialize telemetry data
  useEffect(() => {
    let lastLatency = 30;
    let lastLoss = 0.5;

    const initialData = Array.from({ length: 100 }, (_, i) => ({
      time: (Date.now() - (100 - i) * 60).toString(),
      latency: 30,
      packetLoss: 0.5,
    }));
    setTelemetry(initialData);

    const interval = setInterval(() => {
      // Smoother random walk
      lastLatency = Math.max(15, Math.min(80, lastLatency + (Math.random() - 0.5) * 10));
      lastLoss = Math.max(0, Math.min(5, lastLoss + (Math.random() - 0.5) * 0.5));

      setTelemetry((prev) => {
        const newData = {
          time: Date.now().toString(),
          latency: Math.round(lastLatency + (Math.random() > 0.99 ? 40 : 0)),
          packetLoss: Number(lastLoss.toFixed(2)),
        };
        return [...prev.slice(1), newData];
      });
    }, 60);

    return () => clearInterval(interval);
  }, []);

  const handleDispatch = useCallback(() => {
    const regions = ['S. America', 'Africa', 'Oceania', 'Northern Asia'];
    const names = ['Node Rebuild', 'Packet Trace', 'Quantum Hash', 'Route Opt'];

    const newJob: Job = {
      id: `job-${Date.now()}`,
      name: names[Math.floor(Math.random() * names.length)],
      status: 'queued',
      region: regions[Math.floor(Math.random() * regions.length)],
    };

    setJobs((prev) => [newJob, ...prev].slice(0, 10));
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
      className="flex h-screen w-screen bg-cyber-dark text-white overflow-hidden font-inter select-none"
    >
      {/* Background Grid/Atmosphere */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#003344_0%,transparent_70%)]" />
        <div className="w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] brightness-50 contrast-150" />
      </div>

      {/* Main Dashboard Layout */}
      <div className="relative z-10 flex w-full h-full">
        {/* Left Sidebar */}
        <Sidebar jobs={jobs} onDispatch={handleDispatch} />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col relative h-full">
          {/* Top Header Bar */}
          <header className="h-20 w-full flex items-center justify-between px-10 glass-panel border-b border-cyber-blue/10">
            <div className="flex items-center gap-8">
              <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.3em] text-cyber-blue opacity-80">
                <Globe size={14} />
                LIVE NETWORK STATUS: NOMINAL
              </div>
              <div className="flex items-center gap-2 text-[10px] font-bold tracking-[0.3em] text-magenta-400 opacity-80">
                <Cpu size={14} />
                UPTIME: 99.998%
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 group cursor-pointer">
                <Bell size={20} className="text-gray-400 group-hover:text-cyber-blue transition-colors" />
                <div className="w-2 h-2 rounded-full bg-magenta-500" />
              </div>
              <div className="h-10 w-40 rounded-full bg-white/5 border border-white/10 flex items-center px-4 gap-3">
                <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-cyber-blue to-purple-600" />
                <span className="text-xs font-bold tracking-tight">OPERATOR_01</span>
              </div>
            </div>
          </header>

          {/* Center Stage: Globe */}
          <div className="flex-1 relative overflow-hidden bg-[radial-gradient(circle_at_50%_50%,rgba(0,242,255,0.05)_0%,transparent_70%)]">
            <GlobeCanvas />

            {/* Absolute UI Decorations */}
            <div className="absolute top-10 left-10 pointer-events-none select-none">
              <div className="font-orbitron text-xl font-black text-cyber-blue/40 tracking-widest mb-1">
                SCANNING_FREQ: 2.4GHZ
              </div>
              <div className="text-[10px] text-gray-500 font-mono flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-cyber-blue animate-ping" />
                SIGNAL_STRENGTH: OPTIMAL
              </div>
              <div className="w-48 h-[1px] bg-cyber-blue/10 mt-4 overflow-hidden">
                <motion.div
                  animate={{ x: ['-100%', '100%'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="w-1/2 h-full bg-cyber-blue/40"
                />
              </div>
            </div>

            <div className="absolute top-10 right-10 pointer-events-none text-right opacity-40">
              <div className="text-[10px] text-cyber-blue font-bold tracking-[0.2em] mb-1 uppercase">Coordinate System</div>
              <div className="text-[9px] text-gray-500 font-mono">WGS84_GEODESIC_V2</div>
            </div>

            <div className="absolute top-1/2 -translate-y-1/2 right-10 flex flex-col gap-4 pointer-events-none opacity-20 transform scale-75">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="w-10 h-1 bg-cyber-blue" />
              ))}
            </div>

            <div className="absolute bottom-10 right-10 flex flex-col items-end gap-2 pointer-events-none opacity-60">
              <div className="flex gap-1.5 items-end h-4 mb-2">
                {Array.from({ length: 8 }).map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ height: [`${Math.random() * 100}%`, `${Math.random() * 100}%`] }}
                    transition={{ duration: 0.5, repeat: Infinity, repeatType: 'reverse' }}
                    className="w-1 bg-cyber-blue"
                  />
                ))}
              </div>
              <div className="text-[10px] text-cyber-blue font-bold tracking-[0.2em]">NODE_COUNT: 15 ACTIVE</div>
            </div>
          </div>

          {/* Bottom Telemetry */}
          <BottomBar data={telemetry} />
        </div>
      </div>

      {/* Dispatch Notification Overlay */}
      <AnimatePresence>
        {showNotification && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-32 left-1/2 -translate-x-1/2 z-50 glass-panel border-cyber-blue p-4 rounded-xl flex items-center gap-4 border-2 shadow-[0_0_30px_rgba(0,242,255,0.2)]"
          >
            <div className="w-8 h-8 rounded-full bg-cyber-blue flex items-center justify-center">
              <Zap size={16} className="text-black" />
            </div>
            <div>
              <div className="text-sm font-bold text-white uppercase tracking-tight">Diagnostic Job Dispatched</div>
              <div className="text-[10px] text-cyber-blue/80 font-medium">SCANNING REGIONAL NODES...</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default App;
