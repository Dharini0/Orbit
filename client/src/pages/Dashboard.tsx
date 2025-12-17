import Layout from "@/components/layout/Layout";
import { useStore } from "@/lib/store";
import { motion } from "framer-motion";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';

export default function Dashboard() {
  const { orbitScore, screenTime, habits } = useStore();

  const weeklyData = [
    { day: 'Mon', screen: 140, score: 65 },
    { day: 'Tue', screen: 120, score: 72 },
    { day: 'Wed', screen: 180, score: 45 },
    { day: 'Thu', screen: 90, score: 85 },
    { day: 'Fri', screen: 110, score: 78 },
    { day: 'Sat', screen: 200, score: 40 },
    { day: 'Sun', screen: 150, score: 60 },
  ];

  const habitData = habits.map(h => ({
    name: h.label,
    count: h.count,
    color: h.type === 'study' ? '#8b5cf6' : h.type === 'water' ? '#06b6d4' : '#ec4899'
  }));

  return (
    <Layout>
      <div className="space-y-8">
        <header className="mb-8">
          <h1 className="text-3xl font-orbitron font-bold text-white mb-2">Mission Control</h1>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-primary">
              <h3 className="text-muted-foreground text-sm uppercase font-rajdhani font-bold">Current Orbit Score</h3>
              <div className="text-4xl font-orbitron font-bold text-white mt-2">{orbitScore}</div>
            </div>
            <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-secondary">
              <h3 className="text-muted-foreground text-sm uppercase font-rajdhani font-bold">Total Screen Time</h3>
              <div className="text-4xl font-orbitron font-bold text-white mt-2">
                {Math.floor(screenTime / 60)}h {screenTime % 60}m
              </div>
            </div>
            <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-accent">
              <h3 className="text-muted-foreground text-sm uppercase font-rajdhani font-bold">Habits Completed</h3>
              <div className="text-4xl font-orbitron font-bold text-white mt-2">
                {habits.reduce((acc, h) => acc + h.count, 0)}
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Main Chart */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-panel p-6 rounded-2xl min-h-[400px]"
          >
            <h3 className="text-xl font-orbitron mb-6 text-white/90">Weekly Orbit Trajectory</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={weeklyData}>
                  <defs>
                    <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorScreen" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" />
                  <XAxis dataKey="day" stroke="#ffffff50" tick={{fontFamily: 'Rajdhani'}} />
                  <YAxis stroke="#ffffff50" tick={{fontFamily: 'Rajdhani'}} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f0f19', borderColor: '#ffffff20', borderRadius: '8px' }}
                    itemStyle={{ fontFamily: 'Rajdhani' }}
                  />
                  <Area type="monotone" dataKey="score" stroke="#8b5cf6" fillOpacity={1} fill="url(#colorScore)" name="Orbit Score" />
                  <Area type="monotone" dataKey="screen" stroke="#06b6d4" fillOpacity={1} fill="url(#colorScreen)" name="Screen Time (min)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </motion.div>

          {/* Habit Breakdown */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="glass-panel p-6 rounded-2xl min-h-[400px]"
          >
            <h3 className="text-xl font-orbitron mb-6 text-white/90">Booster Analysis</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={habitData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                  <XAxis dataKey="name" stroke="#ffffff50" tick={{fontFamily: 'Rajdhani', fontSize: 12}} interval={0} />
                  <YAxis stroke="#ffffff50" tick={{fontFamily: 'Rajdhani'}} />
                  <Tooltip 
                    cursor={{fill: '#ffffff10'}}
                    contentStyle={{ backgroundColor: '#0f0f19', borderColor: '#ffffff20', borderRadius: '8px' }}
                  />
                  <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                    {habitData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color || '#ec4899'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
