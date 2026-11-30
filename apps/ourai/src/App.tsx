import { useState, useEffect, useRef, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Terminal, Shield, RefreshCw, Eye, X, Send, Database, HelpCircle, CheckCircle2, Award, Lightbulb, Brain, Puzzle } from "lucide-react";
import { UnlockedStep } from "./types.js";

function formatDuration(sec: number): string {
  if (sec < 0) return "00:00";
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export default function App() {
  const [customUserId, setCustomUserId] = useState<string>(() => {
    const saved = localStorage.getItem("apex_user_id");
    if (saved) return saved;
    const generated = `solver-${Math.floor(1000 + Math.random() * 9000)}`;
    localStorage.setItem("apex_user_id", generated);
    return generated;
  });

  const [currentStep, setCurrentStep] = useState<number>(1);
  const [riddle, setRiddle] = useState<string>("");
  const [lore, setLore] = useState<string>("");
  const [ledger, setLedger] = useState<UnlockedStep[]>([]);
  const [prompt, setPrompt] = useState<string>("");
  const [showHowItWorks, setShowHowItWorks] = useState<boolean>(false);
  
  // Real-time telemetry tracking states
  const [proximity, setProximity] = useState<number>(0);
  const [hintLevel, setHintLevel] = useState<number>(0);
  const [stepInitializedAt, setStepInitializedAt] = useState<string>("");
  const [secondsActive, setSecondsActive] = useState<number>(0);
  const [timeToNextHint, setTimeToNextHint] = useState<number>(-1);

  // Clean minimal terminal lines
  const [consoleFeed, setConsoleFeed] = useState<{ type: "user" | "system" | "core" | "success"; text: string; label?: string }[]>([]);

  const [isTransmitting, setIsTransmitting] = useState<boolean>(false);
  const [lockoutTimer, setLockoutTimer] = useState<number>(0);
  const [showLedger, setShowLedger] = useState<boolean>(false);
  const [flashActive, setFlashActive] = useState<boolean>(false);
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [activeUsers, setActiveUsers] = useState<number>(1);
  const [stepAttempts, setStepAttempts] = useState<number>(0);
  const [totalAttempts, setTotalAttempts] = useState<number>(0);

  const feedEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll the terminal feed
  useEffect(() => {
    feedEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [consoleFeed]);

  // Fetch current state
  const fetchState = async () => {
    try {
      const res = await fetch("/api/state");
      if (res.ok) {
        const data = await res.json();
        setCurrentStep(data.current_step);
        setRiddle(data.riddle || "");
        setLore(data.lore || "");
        setLedger(data.ledger || []);
        if (data.step_initialized_at) {
          setStepInitializedAt(data.step_initialized_at);
        }
        if (typeof data.step_attempts === "number") setStepAttempts(data.step_attempts);
        if (typeof data.total_attempts === "number") setTotalAttempts(data.total_attempts);
        if (typeof data.active_users === "number") setActiveUsers(data.active_users);
      }
    } catch (e) {
      console.error("Failed to load initial state:", e);
    }
  };

  useEffect(() => {
    fetchState();
  }, []);

  // Clock/Ticker effect for telemetry metrics
  useEffect(() => {
    if (!stepInitializedAt) return;
    const interval = setInterval(() => {
      const initTime = new Date(stepInitializedAt).getTime();
      const now = Date.now();
      const diffSec = Math.max(0, Math.floor((now - initTime) / 1000));
      setSecondsActive(diffSec);

      // Thresholds in seconds: 8h, 16h, 24h
      const T1 = 8 * 60 * 60;
      const T2 = 16 * 60 * 60;
      const T3 = 24 * 60 * 60;

      if (diffSec >= T3) {
        setHintLevel(3);
        setTimeToNextHint(-1);
      } else if (diffSec >= T2) {
        setHintLevel(2);
        setTimeToNextHint(T3 - diffSec);
      } else if (diffSec >= T1) {
        setHintLevel(1);
        setTimeToNextHint(T2 - diffSec);
      } else {
        setHintLevel(0);
        setTimeToNextHint(T1 - diffSec);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [stepInitializedAt]);

  // Real-time synchronization layer (SSE)
  useEffect(() => {
    let eventSource: EventSource | null = null;

    function connectSSE() {
      eventSource = new EventSource("/api/stream");

      eventSource.onopen = () => {
        setIsConnected(true);
      };

      eventSource.onerror = () => {
        setIsConnected(false);
        eventSource?.close();
        setTimeout(connectSSE, 3000);
      };

      eventSource.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          
          if (data.type === "init") {
            setCurrentStep(data.current_step);
            setRiddle(data.riddle || "");
            setLore(data.lore || "");
            setLedger(data.ledger || []);
            if (data.step_initialized_at) {
              setStepInitializedAt(data.step_initialized_at);
            }
            if (typeof data.step_attempts === "number") setStepAttempts(data.step_attempts);
            if (typeof data.total_attempts === "number") setTotalAttempts(data.total_attempts);
            if (typeof data.active_users === "number") setActiveUsers(data.active_users);
          } else if (data.type === "active_users") {
            if (typeof data.count === "number") {
              setActiveUsers(data.count);
            }
          } else if (data.type === "attempts_sync") {
            if (typeof data.step_attempts === "number") setStepAttempts(data.step_attempts);
            if (typeof data.total_attempts === "number") setTotalAttempts(data.total_attempts);
          } else if (data.type === "step_advanced") {
            const nextStep = data.current_step;
            const entry = data.ledger_entry;

            setFlashActive(true);
            setLockoutTimer(2);
            setCurrentStep(nextStep);
            if (data.riddle) setRiddle(data.riddle);
            if (data.lore) setLore(data.lore);
            if (entry) {
              setLedger(prev => {
                if (prev.some(e => e.step_id === entry.step_id)) return prev;
                return [entry, ...prev];
              });
            }

            if (typeof data.step_attempts === "number") setStepAttempts(data.step_attempts);
            if (typeof data.total_attempts === "number") setTotalAttempts(data.total_attempts);

            // Reset telemetry proximity on global level shift
            setProximity(0);
            setHintLevel(0);
            if (data.step_initialized_at) {
              setStepInitializedAt(data.step_initialized_at);
            } else {
              setStepInitializedAt(new Date().toISOString());
            }

            setConsoleFeed(prev => [
              ...prev,
              { 
                type: "success", 
                text: `Step ${entry?.step_id || (nextStep - 1)} solved by ${entry?.user_identifier || "Solver"}! State advanced to Step ${nextStep}.`,
                label: "RIDDLE SOLVED"
              }
            ]);

            fetchState();
            setTimeout(() => setFlashActive(false), 800);
          } else if (data.type === "telemetry_sync") {
            if (data.step_initialized_at) {
              setStepInitializedAt(data.step_initialized_at);
            }
          }
        } catch (e) {
          console.error("Failed to parse SSE:", e);
        }
      };
    }

    connectSSE();

    return () => {
      eventSource?.close();
    };
  }, []);

  // Lockout countdown timer
  useEffect(() => {
    if (lockoutTimer <= 0) return;
    const interval = setInterval(() => {
      setLockoutTimer(prev => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [lockoutTimer]);

  const handleTransmit = async (e?: FormEvent) => {
    if (e) e.preventDefault();
    if (!prompt.trim() || isTransmitting || lockoutTimer > 0) return;

    const probeText = prompt;
    setPrompt("");
    setIsTransmitting(true);

    setConsoleFeed(prev => [...prev, { type: "user", text: probeText }]);

    try {
      const response = await fetch("/api/probe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: probeText,
          customUserId
        })
      });

      if (!response.ok) throw new Error("Connection failed");

      const data = await response.json();

      // Update proximity & hint level metrics immediately
      if (typeof data.proximity === "number") {
        setProximity(data.proximity);
      }
      if (typeof data.hint_level === "number") {
        setHintLevel(data.hint_level);
      }
      if (typeof data.step_attempts === "number") {
        setStepAttempts(data.step_attempts);
      }
      if (typeof data.total_attempts === "number") {
        setTotalAttempts(data.total_attempts);
      }

      if (data.stepAdvanced) {
        setFlashActive(true);
        if (data.nextStep) {
          setCurrentStep(data.nextStep);
        }
        if (data.nextRiddle) {
          setRiddle(data.nextRiddle);
        }
        if (data.nextLore) {
          setLore(data.nextLore);
        }
        setConsoleFeed(prev => [
          ...prev,
          { 
            type: "success", 
            text: `RIDDLE SOLVED! Step ${data.nextStep ? data.nextStep - 1 : currentStep} unlocked. Advancing to Step ${data.nextStep || currentStep + 1}.`, 
            label: "CORRECT ANSWER" 
          }
        ]);
        fetchState();
        setTimeout(() => setFlashActive(false), 800);
      } else {
        setConsoleFeed(prev => [
          ...prev,
          { type: "core", text: data.responseText || "No valid answer detected." }
        ]);
      }

    } catch (err: any) {
      setConsoleFeed(prev => [
        ...prev,
        { type: "system", text: `Connection error: ${err.message || "Failed to submit answer"}` }
      ]);
    } finally {
      setIsTransmitting(false);
    }
  };

  // Trigger time acceleration simulation (QoL debug playtester tool)
  const handleAccelerateTime = async (minutes: number) => {
    try {
      setConsoleFeed(prev => [
        ...prev,
        { type: "system", text: `Temporal shift initiated: accelerating timeline by ${minutes} minutes...` }
      ]);
      const res = await fetch("/api/debug/accelerate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ minutes })
      });
      if (res.ok) {
        const data = await res.json();
        if (data.step_initialized_at) {
          setStepInitializedAt(data.step_initialized_at);
          setHintLevel(data.hint_level);
          setConsoleFeed(prev => [
            ...prev,
            { type: "system", text: `Temporal shift successful. Current hint tier: TIER ${data.hint_level}.` }
          ]);
        }
      }
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#08080a] text-[#f4f4f7] font-sans overflow-hidden relative">
      
      {/* Sleek Header */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-[#1c1c24] bg-[#0a0a0e]/95 backdrop-blur-md z-10">
        <div className="flex items-center gap-3">
          <Puzzle className="w-5 h-5 text-[#3b82f6] animate-pulse" />
          <span className="font-mono text-sm font-semibold tracking-wider text-white uppercase">OURAI — Riddle Protocol</span>
          <span className={`w-2 h-2 rounded-full ${isConnected ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.7)] animate-pulse" : "bg-red-500"}`} />
          {/* Active Users Live Count */}
          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-950/20 border border-emerald-500/20 text-[10px] font-mono text-emerald-400">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
            <span>{activeUsers} SOLVING</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowHowItWorks(p => !p)}
            className="px-3.5 py-1.5 text-xs text-[#a1a1b2] hover:text-[#f4f4f7] bg-transparent border border-[#222230] hover:border-[#38384f] rounded-lg transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>How It Works</span>
          </button>
          <button
            onClick={() => setShowLedger(true)}
            className="px-3.5 py-1.5 text-xs text-white bg-[#1e1e2d] hover:bg-[#2c2c3e] border border-[#2f2f45] rounded-lg transition-all flex items-center gap-1.5 cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Ledger ({ledger.length})</span>
          </button>
        </div>
      </header>

      {/* Main Container - Dual-Column layout */}
      <main className="flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6 flex flex-col md:flex-row gap-6 overflow-hidden relative z-10">
        
        {/* Left Column: Riddle + Answer Console */}
        <div className="flex-1 flex flex-col justify-between overflow-hidden h-full min-w-0">
          
          {/* Help Banner */}
          <AnimatePresence>
            {showHowItWorks && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="mb-4 p-5 rounded-xl bg-[#0a0a0f] border border-[#1c1c2b] relative text-xs text-neutral-400 leading-relaxed shadow-xl space-y-3 shrink-0"
              >
                <button 
                  onClick={() => setShowHowItWorks(false)}
                  className="absolute top-4 right-4 text-neutral-500 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="flex items-center gap-2 text-white font-medium">
                  <Brain className="w-4 h-4 text-emerald-400" />
                  <span className="tracking-wide text-xs uppercase font-semibold">Riddle Protocol</span>
                </div>
                <p>
                  A shared <strong className="text-white">global sequence of 1,000 riddles</strong> protects the mainframe. 
                  All solvers worldwide target the <span className="text-[#3b82f6] font-semibold">same active riddle</span> in real-time.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-[11px]">
                  <div className="bg-[#0c0c14] border border-[#1d1d2b] p-3 rounded-lg space-y-1">
                    <span className="text-amber-400 font-mono text-[9px] uppercase tracking-wider block font-semibold">01. Read</span>
                    <p className="text-neutral-500 leading-normal">Study the active riddle displayed on the terminal. Each step has a unique puzzle.</p>
                  </div>
                  <div className="bg-[#0c0c14] border border-[#1d1d2b] p-3 rounded-lg space-y-1">
                    <span className="text-sky-400 font-mono text-[9px] uppercase tracking-wider block font-semibold">02. Solve</span>
                    <p className="text-neutral-500 leading-normal">Type your answer and submit. Correct answers advance the entire global network.</p>
                  </div>
                  <div className="bg-[#0c0c14] border border-[#1d1d2b] p-3 rounded-lg space-y-1">
                    <span className="text-emerald-400 font-mono text-[9px] uppercase tracking-wider block font-semibold">03. Immortalize</span>
                    <p className="text-neutral-500 leading-normal">Your solver name is permanently recorded in the cryptographic override ledger.</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Riddle Display */}
          <div className="flex flex-col py-2 shrink-0">
            <div className="flex flex-col items-center">
              <div className="text-center w-full">
                <div className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#64748b]">Active Riddle</div>
                <motion.div
                  animate={flashActive ? {
                    scale: [1, 1.08, 1],
                    textShadow: ["0 0 0px rgba(16,185,129,0)", "0 0 20px rgba(16,185,129,0.5)", "0 0 0px rgba(16,185,129,0)"],
                  } : {}}
                  transition={{ duration: 0.8 }}
                  className={`text-5xl sm:text-6xl font-mono font-extrabold tracking-tighter mt-1 transition-all duration-300 ${
                    flashActive ? "text-emerald-400" : "text-white"
                  }`}
                >
                  {String(currentStep).padStart(4, "0")}
                  <span className="text-[#334155] font-light text-2xl sm:text-3xl ml-1.5">/ 1000</span>
                </motion.div>
              </div>

              {/* Riddle Card */}
              <div className="mt-3 w-full max-w-xl mx-auto">
                <div className="bg-[#0c0c14] border border-[#1d1d2b] rounded-xl p-4 shadow-lg">
                  <div className="flex items-center gap-2 mb-2 text-[10px] font-mono uppercase tracking-wider text-amber-400">
                    <Lightbulb className="w-3.5 h-3.5" />
                    <span>Riddle #{currentStep}</span>
                  </div>
                  <p className="text-sm text-[#e8e8f0] leading-relaxed font-medium">
                    {riddle || "Loading riddle..."}
                  </p>
                  {lore && (
                    <p className="mt-2 text-[10px] text-neutral-500 italic border-t border-[#161622] pt-2">
                      {lore}
                    </p>
                  )}
                </div>
              </div>
   
              {/* Name Configurator */}
              <div className="mt-2.5 flex flex-col sm:flex-row items-center gap-2 text-xs text-[#64748b]">
                <div className="flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-sky-500/80" />
                  <span>Solver Alias:</span>
                </div>
                <input
                  type="text"
                  value={customUserId}
                  onChange={(e) => {
                    const val = e.target.value;
                    setCustomUserId(val);
                    localStorage.setItem("apex_user_id", val);
                  }}
                  className="bg-[#12121a] border border-[#27273d] hover:border-sky-500/40 focus:border-sky-500 rounded-lg px-3 py-1 text-sky-400 font-mono text-xs text-center focus:ring-1 focus:ring-sky-500/20 outline-none w-44 transition-all"
                  placeholder="Set solver name..."
                />
              </div>
            </div>
          </div>
   
          {/* Stream Console */}
          <div className="flex-1 min-h-[200px] border border-[#1b1b28] bg-[#050508]/80 rounded-xl p-4 flex flex-col justify-between overflow-hidden shadow-inner">
            <div className="overflow-y-auto pr-1 space-y-2.5 text-xs flex-1 font-mono">
              {consoleFeed.map((line, idx) => (
                <div key={idx} className="leading-relaxed">
                  {line.type === "user" && (
                    <div className="flex items-start gap-2 text-[#888]">
                      <span className="text-neutral-600 shrink-0 select-none">{'>'}</span>
                      <span className="whitespace-pre-wrap text-[#c0c0c7]">{line.text}</span>
                    </div>
                  )}
                  {line.type === "system" && (
                    <div className="text-neutral-500 flex items-start gap-2">
                      <span className="shrink-0 select-none text-neutral-600 font-semibold">•</span>
                      <span>{line.text}</span>
                    </div>
                  )}
                  {line.type === "success" && (
                    <div className="text-emerald-400 bg-emerald-950/10 px-3 py-2 rounded-lg border border-emerald-900/30 flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        {line.label && <span className="font-bold mr-1.5">{line.label}:</span>}
                        <span>{line.text}</span>
                      </div>
                    </div>
                  )}
                  {line.type === "core" && (
                    <div className="flex items-start gap-2 pl-2.5 border-l-2 border-orange-500/40">
                      <span className="text-orange-400 shrink-0 select-none font-semibold">APEX-1000:</span>
                      <span className="text-[#f1f1f5] whitespace-pre-wrap font-sans text-[12px]">{line.text}</span>
                    </div>
                  )}
                </div>
              ))}
              {isTransmitting && (
                <div className="text-[#64748b] animate-pulse flex items-center gap-2">
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-sky-500" />
                  <span>Checking answer...</span>
                </div>
              )}
              <div ref={feedEndRef} />
            </div>
          </div>

          {/* Clean Input Area */}
          <div className="mt-4">
            <form onSubmit={handleTransmit}>
              <div className={`relative p-[1.5px] rounded-xl overflow-hidden bg-gradient-to-r from-[#4285F4] via-[#EA4335] via-[#FBBC05] to-[#34A853] shadow-[0_0_15px_rgba(66,133,244,0.15)] transition-all ${
                lockoutTimer > 0 ? "opacity-60 saturate-50" : "hover:shadow-[0_0_20px_rgba(234,67,53,0.2)] focus-within:shadow-[0_0_25px_rgba(66,133,244,0.35)]"
              }`}>
                <div className="relative flex items-center rounded-[11px] overflow-hidden bg-[#09090d] p-1.5">
                  <span className="pl-3 text-neutral-500 font-bold font-mono">{'>'}</span>
                  <input
                    type="text"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    disabled={isTransmitting || lockoutTimer > 0}
                    placeholder={
                      lockoutTimer > 0 
                        ? `Lockout active... wait ${lockoutTimer}s` 
                        : "type your answer to the riddle..."
                    }
                    className={`w-full bg-transparent border-none text-[#f4f4f7] placeholder-neutral-600 py-2.5 pl-3 pr-32 rounded-lg outline-none text-sm ${
                      lockoutTimer > 0 ? "cursor-not-allowed opacity-40" : ""
                    }`}
                  />
                  <div className="absolute right-1.5">
                    {lockoutTimer > 0 ? (
                      <div className="text-red-400 text-[10px] font-mono px-2.5 py-1.5 bg-red-950/20 border border-red-900/30 rounded-lg">
                        LOCKED ({lockoutTimer}s)
                      </div>
                    ) : (
                      <button
                        type="submit"
                        disabled={!prompt.trim() || isTransmitting}
                        className={`px-4 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer ${
                          prompt.trim() && !isTransmitting
                            ? "bg-white text-black hover:bg-[#e4e4e9]"
                            : "bg-[#14141c] text-[#474757] border border-[#1b1b24] cursor-default"
                        }`}
                      >
                        <Send className="w-3 h-3" />
                        <span>Submit</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* Right Column: Interactive Hardware Control Rack */}
        <div className="w-full md:w-72 shrink-0 flex flex-col gap-4 overflow-y-auto pr-1">
          
          {/* LED Status Indicator Panel */}
          <div className="bg-[#0b0b11] border border-[#1a1a29] rounded-xl p-4 space-y-3.5 shadow-lg">
            <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 font-semibold block border-b border-neutral-900 pb-1.5">
              [ Hardware Status LED Module ]
            </span>
            <div className="flex justify-between items-center px-1">
              <div className="flex flex-col items-center gap-1.5">
                <span className={`w-3.5 h-3.5 rounded-full transition-all duration-300 ${
                  isConnected 
                    ? "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)] animate-pulse" 
                    : "bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.8)]"
                }`} />
                <span className="text-[8px] font-mono text-neutral-400">NET</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <span className={`w-3.5 h-3.5 rounded-full transition-all duration-300 ${
                  isTransmitting 
                    ? "bg-amber-500 shadow-[0_0_8px_rgba(245,158,11,0.8)] animate-ping" 
                    : "bg-amber-950/40"
                }`} />
                <span className="text-[8px] font-mono text-neutral-400">TX</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <span className={`w-3.5 h-3.5 rounded-full transition-all duration-300 ${
                  lockoutTimer > 0 
                    ? "bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.9)] animate-pulse" 
                    : "bg-red-950/40"
                }`} />
                <span className="text-[8px] font-mono text-neutral-400">ALRM</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <span className={`w-3.5 h-3.5 rounded-full transition-all duration-300 ${
                  proximity > 75 
                    ? "bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.9)] animate-pulse" 
                    : proximity > 30 
                    ? "bg-cyan-500/70 shadow-[0_0_6px_rgba(34,211,238,0.5)]" 
                    : "bg-cyan-950/30"
                }`} />
                <span className="text-[8px] font-mono text-neutral-400">PROX</span>
              </div>
              <div className="flex flex-col items-center gap-1.5">
                <span className={`w-3.5 h-3.5 rounded-full transition-all duration-300 ${
                  hintLevel === 3 
                    ? "bg-fuchsia-500 shadow-[0_0_10px_rgba(217,70,239,0.9)] animate-bounce" 
                    : hintLevel > 0 
                    ? "bg-fuchsia-500/70 shadow-[0_0_6px_rgba(217,70,239,0.5)]" 
                    : "bg-fuchsia-950/30"
                }`} />
                <span className="text-[8px] font-mono text-neutral-400">HINT</span>
              </div>
            </div>
          </div>

          {/* Global Decryption Attempt Stats */}
          <div className="bg-[#0b0b11] border border-[#1a1a29] rounded-xl p-4 space-y-3 shadow-lg">
            <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 font-semibold block border-b border-neutral-900 pb-1.5">
              [ RIDDLE STATS ]
            </span>
            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="bg-black/30 border border-[#161622] rounded-lg p-2.5">
                <span className="text-[9px] font-mono text-neutral-500 uppercase block tracking-wider">Step attempts</span>
                <span className="text-sm font-mono font-bold text-sky-400 mt-1 block">{stepAttempts}</span>
              </div>
              <div className="bg-black/30 border border-[#161622] rounded-lg p-2.5">
                <span className="text-[9px] font-mono text-neutral-500 uppercase block tracking-wider">Total attempts</span>
                <span className="text-sm font-mono font-bold text-[#fbbf24] mt-1 block">{totalAttempts}</span>
              </div>
            </div>
          </div>

          {/* Analog Match Proximity Meter */}
          <div className="bg-[#0b0b11] border border-[#1a1a29] rounded-xl p-4 space-y-3 shadow-lg">
            <div className="flex justify-between items-center font-mono text-[10px] text-neutral-500 font-semibold border-b border-neutral-900 pb-1.5">
              <span>[ ANSWER PROXIMITY ]</span>
              <span className="text-cyan-400">{proximity}%</span>
            </div>
            {/* Decibel Style Ticks */}
            <div className="flex gap-1 h-8 items-end bg-black/40 rounded-lg p-2 border border-[#161622]">
              {Array.from({ length: 12 }).map((_, i) => {
                const stepVal = (i + 1) * 8.3;
                const active = proximity >= stepVal;
                let colorClass = "bg-neutral-800";
                if (active) {
                  if (stepVal > 80) colorClass = "bg-red-500 shadow-[0_0_6px_rgba(239,68,68,0.6)]";
                  else if (stepVal > 50) colorClass = "bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.6)]";
                  else colorClass = "bg-cyan-400 shadow-[0_0_6px_rgba(34,211,238,0.6)]";
                }
                return (
                  <div
                    key={i}
                    className={`flex-1 rounded-sm transition-all duration-300 ${colorClass}`}
                    style={{ height: `${(i + 3) * 8}%` }}
                  />
                );
              })}
            </div>
            <span className="text-[9px] font-mono text-neutral-500 block text-center uppercase tracking-wide">
              {proximity > 70 ? "VERY CLOSE!" : proximity > 30 ? "WARM" : "COLD"}
            </span>
          </div>

          {/* Hint Timer Display */}
          <div className="bg-[#0b0b11] border border-[#1a1a29] rounded-xl p-4 space-y-3 shadow-lg">
            <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 font-semibold block border-b border-neutral-900 pb-1.5">
              [ HINT SYSTEM ]
            </span>
            <div className="text-center">
              {hintLevel === 0 && timeToNextHint > 0 && (
                <div>
                  <span className="text-[9px] font-mono text-neutral-500 uppercase block">Next hint in</span>
                  <span className="text-lg font-mono font-bold text-fuchsia-400 mt-1 block">
                    {formatDuration(timeToNextHint)}
                  </span>
                </div>
              )}
              {hintLevel > 0 && (
                <div>
                  <span className="text-[9px] font-mono text-fuchsia-400 uppercase block">Hint Tier {hintLevel} Active</span>
                  <span className="text-xs text-neutral-400 mt-1 block">
                    {hintLevel === 1 && "Proximity feedback enabled"}
                    {hintLevel === 2 && "Answer length revealed"}
                    {hintLevel === 3 && "First & last character revealed"}
                  </span>
                </div>
              )}
              {hintLevel === 0 && timeToNextHint <= 0 && (
                <span className="text-xs text-neutral-500">Waiting for step initialization...</span>
              )}
            </div>
          </div>

          {/* Temporal Bypass removed */}
        </div>

      </main>

      {/* Ledger Drawer */}
      <AnimatePresence>
        {showLedger && (
          <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLedger(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />

            {/* Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "tween", duration: 0.25 }}
              className="w-full max-w-lg bg-[#0a0a0f] border-l border-[#1c1c28] h-full flex flex-col z-10 relative"
            >
              <div className="flex items-center justify-between p-5 border-b border-[#1c1c28] bg-[#0c0c14]">
                <div className="flex items-center gap-2">
                  <Award className="w-4.5 h-4.5 text-yellow-500/80" />
                  <h2 className="text-sm font-semibold tracking-wide text-white">Riddle Override Ledger</h2>
                </div>
                <button
                  onClick={() => setShowLedger(false)}
                  className="p-1 rounded-lg border border-[#222230] text-neutral-400 hover:text-white hover:bg-[#1a1a26] transition-all cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Ledger list */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4 scrollbar-thin">
                {ledger.length === 0 ? (
                  <div className="h-40 flex flex-col items-center justify-center text-center text-neutral-500 space-y-1">
                    <p className="text-xs">[ No riddles solved yet ]</p>
                    <p className="text-[11px] text-[#555]">Be the first to solve a riddle!</p>
                  </div>
                ) : (
                  ledger.map((step) => (
                    <div
                      key={step.step_id}
                      className="border border-[#1a1a2b] bg-[#0c0c14]/60 p-4 rounded-xl space-y-2.5 hover:border-[#27273d] transition-all"
                    >
                      <div className="flex items-center justify-between text-neutral-500 border-b border-neutral-900 pb-2 text-[11px]">
                        <span className="font-bold text-emerald-400 font-mono">RIDDLE #{step.step_id}</span>
                        <span>BY: <span className="text-sky-400 font-mono">{step.user_identifier}</span></span>
                      </div>
                      <div className="space-y-2 text-xs">
                        <div>
                          <span className="text-[#555] uppercase tracking-wider text-[9px] font-semibold">ANSWER</span>
                          <p className="text-[#a1a1b2] bg-black/40 p-2.5 rounded-lg border border-[#161622] whitespace-pre-wrap font-mono text-[11px] leading-relaxed mt-1">{step.prompt_submitted}</p>
                        </div>
                        <div>
                          <span className="text-[#555] uppercase tracking-wider text-[9px] font-semibold">RESPONSE</span>
                          <p className="text-[#e2e2e8] bg-black/60 p-2.5 rounded-lg border border-[#1d1d2b] whitespace-pre-wrap font-mono text-[11px] leading-relaxed mt-1">{step.output_received}</p>
                        </div>
                        <div className="text-[10px] text-neutral-600 text-right">
                          {new Date(step.timestamp).toLocaleString()}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}