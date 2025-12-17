import { motion } from "framer-motion";
import { Habit } from "@/lib/store";
import { cn } from "@/lib/utils";
import * as Icons from "react-icons/fa";
import { useState } from "react";

interface HabitButtonProps {
  habit: Habit;
  onComplete: (id: string) => void;
  compact?: boolean;
}

export default function HabitButton({ habit, onComplete, compact = false }: HabitButtonProps) {
  const [isAnimating, setIsAnimating] = useState(false);
  const Icon = (Icons as any)[habit.icon] || Icons.FaStar;

  const handleClick = () => {
    setIsAnimating(true);
    onComplete(habit.id);
    setTimeout(() => setIsAnimating(false), 1000);
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={handleClick}
      className={cn(
        "relative group overflow-hidden rounded-2xl border border-white/10 bg-card/50 backdrop-blur-md transition-all duration-300",
        compact ? "p-3 flex flex-col items-center gap-2" : "p-6 flex flex-col items-center gap-4 w-full h-full justify-center",
        "hover:border-primary/50 hover:shadow-lg hover:shadow-primary/20 hover:bg-card/80"
      )}
    >
      {/* Background Sparkle Effect on Click */}
      {isAnimating && (
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: [0, 1, 0], scale: [0.5, 1.5] }}
          transition={{ duration: 0.6 }}
          className="absolute inset-0 bg-primary/20 rounded-2xl z-0"
        />
      )}

      <div className={cn(
        "relative z-10 rounded-full bg-background/50 flex items-center justify-center border border-white/10 group-hover:border-primary/50 transition-colors",
        compact ? "w-10 h-10" : "w-16 h-16"
      )}>
        <Icon className={cn(
          "text-primary transition-all duration-300 group-hover:text-glow group-hover:scale-110",
          compact ? "text-lg" : "text-3xl"
        )} />
      </div>

      <div className="text-center z-10">
        <h3 className={cn(
          "font-orbitron font-bold text-foreground group-hover:text-primary transition-colors",
          compact ? "text-xs" : "text-lg mb-1"
        )}>
          {habit.label}
        </h3>
        {!compact && (
          <p className="text-xs text-muted-foreground font-rajdhani">
            +{habit.energy} Energy
          </p>
        )}
      </div>

      {/* Count Badge */}
      {habit.count > 0 && (
        <div className="absolute top-2 right-2 bg-secondary text-secondary-foreground text-[10px] font-bold px-2 py-0.5 rounded-full font-mono">
          x{habit.count}
        </div>
      )}
    </motion.button>
  );
}
