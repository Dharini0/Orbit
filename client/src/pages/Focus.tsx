import { useState, useEffect, useRef } from "react";
import Layout from "@/components/layout/Layout";
import { useStore } from "@/lib/store";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { FaPlay, FaPause, FaRedo, FaCheck } from "react-icons/fa";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";

const FOCUS_MODES = [
  { label: "Deep Focus", minutes: 25, color: "text-primary", border: "border-primary" },
  { label: "Short Break", minutes: 5, color: "text-secondary", border: "border-secondary" },
  { label: "Long Break", minutes: 15, color: "text-accent", border: "border-accent" },
];

export default function Focus() {
  const { addFocusMinutes } = useStore();
  const { toast } = useToast();
  
  const [selectedMode, setSelectedMode] = useState(FOCUS_MODES[0]);
  const [timeLeft, setTimeLeft] = useState(FOCUS_MODES[0].minutes * 60);
  const [isActive, setIsActive] = useState(false);
  const [sessionComplete, setSessionComplete] = useState(false);
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const progress = ((selectedMode.minutes * 60 - timeLeft) / (selectedMode.minutes * 60)) * 100;
  const radius = 120;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isActive) {
      handleComplete();
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isActive, timeLeft]);

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    setSessionComplete(false);
    setTimeLeft(selectedMode.minutes * 60);
  };

  const changeMode = (mode: typeof FOCUS_MODES[0]) => {
    setIsActive(false);
    setSessionComplete(false);
    setSelectedMode(mode);
    setTimeLeft(mode.minutes * 60);
  };

  const handleComplete = () => {
    setIsActive(false);
    setSessionComplete(true);
    if (selectedMode.label === "Deep Focus") {
      addFocusMinutes(selectedMode.minutes);
      toast({
        title: "Orbit Synchronized!",
        description: `Focus session complete. Planet energy restored.`,
        className: "bg-primary text-white border-none"
      });
    } else {
      toast({
        title: "Break Complete",
        description: "Ready to re-engage thrusters?",
        className: "bg-secondary text-black border-none"
      });
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <Layout>
      <div className="flex flex-col items-center justify-center min-h-[80vh] gap-8 relative">
        <header className="text-center space-y-2">
          <h1 className="text-3xl font-orbitron font-bold text-white">Focus Module</h1>
          <p className="text-muted-foreground font-rajdhani">Synchronize your mental orbit.</p>
        </header>

        {/* Mode Selector */}
        <div className="flex gap-2 p-1 bg-white/5 rounded-xl border border-white/10">
          {FOCUS_MODES.map((mode) => (
            <button
              key={mode.label}
              onClick={() => changeMode(mode)}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-rajdhani font-bold transition-all duration-300",
                selectedMode.label === mode.label 
                  ? "bg-white/10 text-white shadow-lg" 
                  : "text-muted-foreground hover:text-white"
              )}
            >
              {mode.label}
            </button>
          ))}
        </div>

        {/* Timer Visualization */}
        <div className="relative w-80 h-80 flex items-center justify-center">
          {/* Outer Glow */}
          <div className={cn(
            "absolute inset-0 rounded-full blur-3xl opacity-20 transition-colors duration-1000",
            isActive ? selectedMode.color.replace('text-', 'bg-') : 'bg-transparent'
          )} />

          {/* SVG Ring */}
          <svg className="w-full h-full transform -rotate-90">
            {/* Background Track */}
            <circle
              cx="160"
              cy="160"
              r={radius}
              className="stroke-white/5 fill-none"
              strokeWidth="8"
            />
            {/* Progress Arc */}
            <motion.circle
              cx="160"
              cy="160"
              r={radius}
              className={cn("fill-none drop-shadow-lg transition-colors duration-500", selectedMode.color.replace('text-', 'stroke-'))}
              strokeWidth="8"
              strokeDasharray={circumference}
              animate={{ strokeDashoffset }}
              transition={{ duration: 1, ease: "linear" }}
              strokeLinecap="round"
            />
          </svg>

          {/* Digital Display */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <motion.div 
              key={timeLeft}
              initial={{ scale: 0.9, opacity: 0.5 }}
              animate={{ scale: 1, opacity: 1 }}
              className={cn(
                "text-6xl font-orbitron font-bold tabular-nums tracking-widest text-glow",
                isActive ? "text-white" : "text-white/50"
              )}
            >
              {formatTime(timeLeft)}
            </motion.div>
            <p className="text-sm text-muted-foreground font-rajdhani mt-2 uppercase tracking-widest">
              {isActive ? "System Active" : sessionComplete ? "Cycle Complete" : "Standby"}
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-6">
          <Button
            size="lg"
            variant="ghost"
            onClick={resetTimer}
            className="rounded-full w-14 h-14 border border-white/10 hover:bg-white/5 text-muted-foreground hover:text-white"
          >
            <FaRedo />
          </Button>

          <Button
            size="lg"
            onClick={toggleTimer}
            className={cn(
              "rounded-full w-20 h-20 text-3xl shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 border-none",
              isActive 
                ? "bg-destructive hover:bg-destructive/90 text-white shadow-destructive/20" 
                : "bg-white hover:bg-white/90 text-black shadow-white/20"
            )}
          >
            {isActive ? <FaPause className="ml-0.5" /> : <FaPlay className="ml-1" />}
          </Button>
          
          {/* Dummy button for symmetry or future feature */}
           <div className="w-14 h-14" />
        </div>
      </div>
    </Layout>
  );
}
