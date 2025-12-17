import Layout from "@/components/layout/Layout";
import HabitButton from "@/components/ui/HabitButton";
import { useStore } from "@/lib/store";
import { motion } from "framer-motion";

export default function Boosters() {
  const { habits, completeHabit } = useStore();

  return (
    <Layout>
      <div className="space-y-8">
        <header className="text-center space-y-2">
          <h1 className="text-3xl md:text-4xl font-orbitron font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary via-purple-400 to-accent animate-gradient-x">
            Habit Boosters
          </h1>
          <p className="text-muted-foreground font-rajdhani">
            Complete tasks to recharge your planet's energy field.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {habits.map((habit, index) => (
            <motion.div
              key={habit.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="h-48"
            >
              <HabitButton habit={habit} onComplete={completeHabit} />
            </motion.div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
