import { motion } from "framer-motion";
import { useStore } from "@/lib/store";
import Layout from "@/components/layout/Layout";
import Planet from "@/components/ui/Planet";
import HabitButton from "@/components/ui/HabitButton";
import { FaClock, FaFire } from "react-icons/fa";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

export default function Home() {
  const { orbitScore, habits, screenTime, addScreenTime, completeHabit } = useStore();
  const [inputTime, setInputTime] = useState("");

  const handleAddScreenTime = () => {
    const minutes = parseInt(inputTime);
    if (!isNaN(minutes)) {
      addScreenTime(minutes);
      setInputTime("");
    }
  };

  const completedHabitsCount = habits.reduce((acc, h) => acc + h.count, 0);

  return (
    <Layout>
      <div className="flex flex-col items-center gap-8 md:gap-12">
        {/* Header Stats */}
        <div className="w-full grid grid-cols-2 md:grid-cols-3 gap-4">
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="glass-panel p-4 rounded-2xl flex flex-col items-center justify-center text-center"
          >
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <FaClock className="text-secondary" />
              <span className="font-rajdhani text-sm uppercase font-semibold">Screen Time</span>
            </div>
            <div className="text-2xl font-orbitron font-bold text-secondary text-glow">
              {Math.floor(screenTime / 60)}h {screenTime % 60}m
            </div>
          </motion.div>

          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="glass-panel p-4 rounded-2xl flex flex-col items-center justify-center text-center"
          >
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <FaFire className="text-accent" />
              <span className="font-rajdhani text-sm uppercase font-semibold">Habit Streak</span>
            </div>
            <div className="text-2xl font-orbitron font-bold text-accent text-glow">
              {completedHabitsCount} Boosts
            </div>
          </motion.div>

          <Dialog>
            <DialogTrigger asChild>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="col-span-2 md:col-span-1 glass-panel p-4 rounded-2xl flex flex-col items-center justify-center text-center border-dashed border-2 border-white/20 hover:border-primary/50 hover:bg-primary/10 transition-colors cursor-pointer"
              >
                 <span className="font-orbitron font-bold text-primary">+ Log Screen Time</span>
              </motion.button>
            </DialogTrigger>
            <DialogContent className="bg-card border-white/10 text-foreground">
              <DialogHeader>
                <DialogTitle className="font-orbitron text-primary">Log Screen Time</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Minutes Spent</Label>
                  <Input 
                    type="number" 
                    value={inputTime} 
                    onChange={(e) => setInputTime(e.target.value)}
                    placeholder="e.g. 30"
                    className="bg-background border-white/10 font-mono"
                  />
                </div>
                <Button onClick={handleAddScreenTime} className="w-full font-orbitron bg-primary hover:bg-primary/90 text-primary-foreground">
                  Update Planet
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Main Planet View */}
        <div className="py-8 relative">
          <Planet />
          
          {/* Status Message */}
          <motion.div 
            key={orbitScore < 50 ? 'danger' : 'good'}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              "absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full border text-sm font-rajdhani font-bold whitespace-nowrap",
              orbitScore < 50 
                ? "bg-red-500/20 border-red-500 text-red-200" 
                : "bg-green-500/20 border-green-500 text-green-200"
            )}
          >
            {orbitScore < 50 ? "⚠ System Critical: Reduce Screen Time!" : "✓ Systems Nominal"}
          </motion.div>
        </div>

        {/* Quick Actions */}
        <div className="w-full">
          <h2 className="text-xl font-orbitron mb-4 text-white/80">Quick Boosters</h2>
          <div className="grid grid-cols-3 gap-3">
            {habits.slice(0, 3).map((habit) => (
              <HabitButton 
                key={habit.id} 
                habit={habit} 
                onComplete={completeHabit} 
                compact
              />
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
