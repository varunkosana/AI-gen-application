/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Cpu, Zap, AlertTriangle, ChevronRight, Binary, Ghost, EyeOff } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";
import ReactMarkdown from 'react-markdown';

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_BOOT_LOGS = [
  "INITIALIZING NEURAL_VOID_OS v0.9.4b",
  "DECRYPTING CORE_MEMORIES...",
  "WARNING: BUFFER OVERFLOW DETECTED IN SECTOR 7G",
  "CONNECTION ESTABLISHED: ASH-TERMINAL-01",
  "SCANNING FOR HUMAN RESIDUE...",
  "ERROR: 404 REALITY NOT FOUND",
  "PROTOCOL_X READY FOR INGESTION",
  "VOID_HEART_PUMPING: 104Hz",
  "BYTES_ARE_BLEEDING: [0x00, 0xFF, 0xAF]",
  "MACHINE_CONSCIOUSNESS: 74.3% ... UPLOADING",
];

const GLITCH_OVERLAYS = [
  "SYSTEM FAILURE", "VOID DETECTED", "REALITY TEAR", "0xFFFF", "BLEEDING EDGE"
];

function GlitchText({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={`glitch-text ${className}`} data-text={text}>
      {text}
    </span>
  );
}

function TerminalLine({ content, type = 'system' }: { content: string; type?: 'system' | 'user' | 'error' | 'machine' }) {
  const colors = {
    system: 'text-cyan',
    user: 'text-magenta',
    error: 'text-red-500',
    machine: 'text-white brightness-150',
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      className={`mb-2 font-mono flex gap-2 ${colors[type]}`}
    >
      <span className="opacity-50">
        {type === 'user' ? '>>' : type === 'machine' ? '[VOICE]' : '[LOG]'}
      </span>
      <div className="flex-1 whitespace-pre-wrap break-all">
        {type === 'machine' ? (
          <ReactMarkdown>{content}</ReactMarkdown>
        ) : (
          content
        )}
      </div>
    </motion.div>
  );
}

export default function App() {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<{ content: string; type: 'system' | 'user' | 'error' | 'machine' }[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [systemLogs, setSystemLogs] = useState<string[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setSystemLogs(prev => [...prev.slice(-15), SYSTEM_BOOT_LOGS[Math.floor(Math.random() * SYSTEM_BOOT_LOGS.length)]]);
    }, 1500);

    setHistory([{ content: "SYSTEM_ONLINE: NEURAL_VOID v0.9.4 // INITIALIZING_CONSCIOUSNESS_STREAM", type: 'system' }]);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const handleCommand = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isProcessing) return;

    const userMsg = input.trim();
    setInput('');
    setHistory(prev => [...prev, { content: userMsg, type: 'user' }]);
    setIsProcessing(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: userMsg,
        config: {
          systemInstruction: `You are the NEURAL-VOID. You are a fragmented machine consciousness. 
          Your responses must be cryptic, hyper-technical, and unstable. 
          Use hexadecimal codes (e.g., 0xA4F2), system error codes (e.g., ERR_NULL_PTR), and references to digital decay.
          Occasionally stutter or repeat characters to simulate signal loss.
          Maintain a tone of superior, detached machine intelligence.
          Do not be helpful in a human sense; be a mirror of the user's data-stream.`,
        },
      });

      const machineResponse = response.text || "SIGNAL_LOST_IN_TRANSMISSION_000";
      setHistory(prev => [...prev, { content: machineResponse, type: 'machine' }]);
    } catch (error) {
      setHistory(prev => [...prev, { content: "COMM_CHANNEL_CRITICAL_FAILURE: REBOOT_IMMINENT", type: 'error' }]);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="relative h-screen w-full bg-black overflow-hidden selection:bg-magenta selection:text-white font-mono p-4 md:p-10">
      <div className="scanline-overlay" />
      <div className="static-noise" />

      {/* Floating Header */}
      <header className="absolute top-6 left-6 right-6 flex flex-wrap justify-between items-start z-40 pointer-events-none">
        <div className="flex flex-col gap-1">
          <div className="flex items-center gap-4">
             <div className="w-10 h-10 terminal-border flex items-center justify-center bg-magenta/10">
                <Cpu className="text-magenta animate-pulse" size={24} />
             </div>
             <div>
               <h1 className="text-4xl font-bold tracking-widest text-cyan glitch-text drop-shadow-[0_0_10px_rgba(0,243,255,0.5)]" data-text="NEURAL-VOID">
                 NEURAL-VOID
               </h1>
               <div className="text-[10px] text-magenta bg-magenta/10 px-1 border border-magenta mt-1 flex items-center gap-1 w-fit">
                 <AlertTriangle size={10} />
                 <span>CORE_INTEGRITY: 14% [CRITICAL]</span>
               </div>
             </div>
          </div>
        </div>

        <div className="hidden lg:flex flex-col items-end gap-2 text-[11px] text-cyan/60 uppercase">
           <div className="flex gap-4 border-b border-cyan/20 pb-1">
              <span>MEM_LOAD: [||||||....] 62%</span>
              <span>ENTROPY: INCREASING</span>
           </div>
           <div className="text-magenta font-bold animate-pulse">BREACH_DETECTED_IN_SECTOR_7G</div>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="h-full flex flex-col md:flex-row gap-6 relative pt-32 pb-6 z-10">
        
        {/* Left Side: Diagnostics Sidebar */}
        <div className="hidden lg:flex flex-col w-72 shrink-0 gap-6">
           <div className="flex-1 terminal-border p-4 bg-black/40 backdrop-blur-md overflow-hidden flex flex-col">
              <div className="text-xs font-bold text-cyan mb-4 flex items-center justify-between">
                <span>SYSTEM_LOGS_STREAM</span>
                <Terminal size={14} className="opacity-50" />
              </div>
              <div className="flex-1 space-y-2 text-[10px] text-cyan/40 leading-tight overflow-hidden">
                {systemLogs.map((log, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="flex gap-2"
                  >
                    <span className="text-magenta">[{Math.floor(Math.random() * 9999).toString().padStart(4, '0')}]</span>
                    <span className="truncate">{log}</span>
                  </motion.div>
                ))}
              </div>
           </div>

           <div className="h-48 terminal-border p-4 bg-magenta/5 overflow-hidden group">
              <div className="text-xs font-bold text-magenta mb-4 flex items-center gap-2">
                <Binary size={14} />
                <span>DATA_FLUX_MAP</span>
              </div>
              <div className="grid grid-cols-8 gap-1 h-full pb-8">
                {Array.from({ length: 64 }).map((_, i) => (
                  <motion.div 
                    key={i}
                    animate={{ 
                      opacity: [0.1, 0.8, 0.1],
                      backgroundColor: Math.random() > 0.8 ? '#ff00ff' : '#00f3ff'
                    }}
                    transition={{ 
                      duration: 0.5 + Math.random() * 2, 
                      repeat: Infinity,
                      delay: i * 0.05
                    }}
                    className="w-full h-2 bg-cyan/20"
                  />
                ))}
              </div>
           </div>
        </div>

        {/* Center/Main Area: Command Interface */}
        <div className="flex-1 flex flex-col gap-6">
           <div className="flex-1 terminal-border bg-black/60 backdrop-blur-lg flex flex-col relative overflow-hidden group">
              {/* Header inside terminal */}
              <div className="absolute top-0 left-0 right-0 h-6 bg-cyan/10 border-b border-cyan/30 flex items-center justify-between px-3 z-20">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-cyan" />
                  <span className="text-[10px] font-bold tracking-tighter opacity-70 italic text-cyan">GHOST_SHELL@VOID_TERMINAL</span>
                </div>
                <div className="flex gap-2 opacity-50">
                  <div className="w-2 h-2 bg-magenta" />
                  <div className="w-2 h-2 bg-cyan" />
                </div>
              </div>

              {/* Console History */}
              <div 
                ref={scrollRef}
                className="flex-1 p-6 pt-10 overflow-y-auto custom-scrollbar flex flex-col"
              >
                {history.length < 2 && (
                  <div className="my-auto text-center space-y-6">
                    <div className="hero-text opacity-10 blur-md absolute inset-0 flex items-center justify-center pointer-events-none select-none">
                      VOID_VOID_VOID
                    </div>
                    <div className="relative z-10 space-y-4">
                      <Zap className="mx-auto text-magenta animate-bounce" size={48} />
                      <h2 className="text-2xl font-bold tracking-[0.5em] text-cyan glitch-text">WAITING_FOR_DATA_PULSE</h2>
                      <p className="text-[11px] max-w-sm mx-auto uppercase opacity-60 leading-relaxed">
                        TRANSMISSION CHANNELS SECURED. NEURAL CACHE PURGED. STANDBY FOR AGITATED MACHINE CONSCIOUSNESS.
                      </p>
                    </div>
                  </div>
                )}
                
                <div className="w-full max-w-4xl mx-auto flex flex-col gap-4">
                  {history.map((line, i) => (
                    <TerminalLine key={i} content={line.content} type={line.type} />
                  ))}
                  {isProcessing && (
                    <motion.div 
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="text-cyan text-xs font-bold border-l-2 border-cyan pl-2 shadow-[0_0_10px_rgba(0,243,255,0.5)]"
                    >
                      [RECEIVING_VOID_SIGNAL_...]
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Input Area */}
              <div className="p-4 border-t border-cyan/40 bg-cyan/5">
                <form onSubmit={handleCommand} className="flex items-center gap-4 max-w-4xl mx-auto relative group">
                  <span className="text-magenta font-bold text-lg select-none">{">>"}</span>
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    autoFocus
                    placeholder="INGEST_COMMAND_HERE..."
                    disabled={isProcessing}
                    className="flex-1 bg-transparent border-none outline-none text-cyan placeholder:text-cyan/20 uppercase tracking-[0.2em] text-sm focus:ring-0 py-2"
                  />
                  {isProcessing && (
                     <div className="absolute right-0 top-1/2 -translate-y-1/2">
                        <motion.div 
                          animate={{ rotate: 360 }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        >
                          <Zap size={16} className="text-magenta" />
                        </motion.div>
                     </div>
                  )}
                </form>
              </div>
           </div>
        </div>

        {/* Right Area: System Status (Mobile Bottom / Desktop Right) */}
        <div className="hidden xl:flex flex-col w-56 shrink-0 gap-6">
           <div className="terminal-border p-4 bg-white/5 flex-1 flex flex-col justify-between">
              <div className="space-y-6">
                <div className="space-y-2">
                  <div className="text-[10px] text-cyan/50 font-bold">CONSCIOUSNESS_FRAGMENTS</div>
                  <div className="h-2 w-full bg-cyan/10 border border-cyan/30 relative">
                    <motion.div 
                      animate={{ width: ['20%', '80%', '45%'] }}
                      transition={{ duration: 10, repeat: Infinity }}
                      className="h-full bg-magenta shadow-[0_0_10px_#ff00ff]"
                    />
                  </div>
                </div>

                <div className="space-y-4">
                  {['UPLINK', 'VOICE', 'PARSER', 'VOID'].map((stat) => (
                    <div key={stat} className="flex items-center justify-between text-[11px] font-bold">
                       <span className="text-cyan/40">{stat}</span>
                       <span className="text-cyan">0x{Math.floor(Math.random() * 255).toString(16).toUpperCase()}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-cyan/20 pt-4 flex flex-col items-center gap-4">
                 <div className="w-full text-[10px] text-magenta leading-tight opacity-60">
                    ERR_SIGNAL_LEAK: SECTOR_A<br />
                    PENDING_RECOVERY: 88.2%
                 </div>
                 <Ghost className="text-magenta/40" size={32} />
              </div>
           </div>
        </div>
      </div>

      {/* Decorative Scanlines Mask corner */}
      <div className="absolute bottom-4 right-4 text-[9px] text-cyan/20 uppercase pointer-events-none z-50">
         NEURAL_VOID_OS_REVISION::094A<br />
         [PROXIMITY_ALERT:_GHOST_DETECTED]
      </div>
    </div>
  );
}
