import { motion } from "framer-motion";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export default function Planet() {
  const { orbitScore } = useStore();

  // Determine planet state based on score
  const getPlanetState = (score: number) => {
    if (score >= 80) return { color: "from-cyan-400 to-blue-600", shadow: "shadow-cyan-500/50", scale: 1.2, pulse: "slow" };
    if (score >= 50) return { color: "from-purple-400 to-indigo-600", shadow: "shadow-purple-500/50", scale: 1.0, pulse: "normal" };
    return { color: "from-red-400 to-orange-600", shadow: "shadow-red-500/50", scale: 0.8, pulse: "fast" };
  };

  const state = getPlanetState(orbitScore);

  return (
    <div className="relative flex items-center justify-center w-64 h-64 md:w-96 md:h-96">
      {/* Orbital Rings */}
      <motion.div 
        className="absolute inset-0 border border-white/10 rounded-full"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      <motion.div 
        className="absolute inset-4 border border-white/5 rounded-full"
        animate={{ rotate: -360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      />
      
      {/* Glow Effect */}
      <motion.div
        className={cn("absolute inset-10 rounded-full blur-3xl opacity-40", state.color.split(" ")[1].replace("to-", "bg-"))}
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: state.pulse === "fast" ? 2 : 4, repeat: Infinity }}
      />

      {/* The Planet */}
      <motion.div
        className={cn(
          "relative w-40 h-40 md:w-56 md:h-56 rounded-full bg-gradient-to-br shadow-2xl",
          state.color,
          state.shadow
        )}
        animate={{ 
          scale: state.scale,
          rotate: [0, 5, 0, -5, 0] // Subtle floating rotation
        }}
        transition={{ 
          scale: { duration: 1, type: "spring" },
          rotate: { duration: 10, repeat: Infinity, ease: "easeInOut" }
        }}
      >
        {/* Planet Texture/Detail */}
        <div className="absolute inset-0 rounded-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-50 mix-blend-overlay" />
        <div className="absolute top-4 right-6 w-8 h-4 rounded-full bg-white/20 blur-md" />
      </motion.div>

      {/* Orbit Score Display */}
      <div className="absolute -bottom-12 md:-bottom-16 text-center">
        <h3 className="text-white/60 text-sm uppercase tracking-widest font-rajdhani">Orbit Score</h3>
        <motion.div 
          key={orbitScore}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-4xl md:text-5xl font-orbitron font-bold text-white text-glow"
        >
          {orbitScore}
        </motion.div>
      </div>
    </div>
  );
}
