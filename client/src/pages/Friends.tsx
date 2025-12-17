import Layout from "@/components/layout/Layout";
import { useStore } from "@/lib/store";
import { motion } from "framer-motion";
import { FaPaperPlane, FaUserAstronaut } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function Friends() {
  const { friends, sendBoost } = useStore();

  return (
    <Layout>
      <div className="space-y-8">
        <header className="mb-8 text-center md:text-left">
          <h1 className="text-3xl font-orbitron font-bold text-white mb-2">My Galaxy</h1>
          <p className="text-muted-foreground font-rajdhani">Connect with fellow explorers and boost their planets.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {friends.map((friend, index) => (
            <motion.div
              key={friend.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-panel p-6 rounded-2xl relative overflow-hidden group hover:border-primary/30 transition-colors"
            >
              {/* Status Indicator */}
              <div className={cn(
                "absolute top-4 right-4 w-3 h-3 rounded-full shadow-glow",
                friend.status === 'online' ? "bg-green-500 shadow-green-500/50" : "bg-gray-500"
              )} />

              <div className="flex items-center gap-4 mb-6">
                <div className="relative">
                  <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white/10 group-hover:border-primary/50 transition-colors">
                    <img src={friend.avatar} alt={friend.name} className="w-full h-full object-cover" />
                  </div>
                  {/* Planet Score Badge */}
                  <div className="absolute -bottom-1 -right-1 bg-card text-xs font-bold px-2 py-0.5 rounded-full border border-white/10 font-mono">
                    {friend.score}
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-orbitron font-bold text-white">{friend.name}</h3>
                  <p className="text-xs text-muted-foreground font-rajdhani uppercase tracking-wider">
                    {friend.status === 'online' ? 'Exploring Space' : `Last seen ${friend.lastActive}`}
                  </p>
                </div>
              </div>

              {/* Friend's Mini Planet Visualization */}
              <div className="flex justify-center mb-6 py-4 relative">
                <div className={cn(
                  "w-24 h-24 rounded-full bg-gradient-to-br shadow-xl transition-all duration-1000",
                  friend.score > 80 ? "from-cyan-400 to-blue-600 shadow-cyan-500/20" : 
                  friend.score > 50 ? "from-purple-400 to-indigo-600 shadow-purple-500/20" : 
                  "from-red-400 to-orange-600 shadow-red-500/20"
                )}>
                   <div className="absolute inset-0 rounded-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 mix-blend-overlay" />
                </div>
                {/* Orbit Ring */}
                <div className="absolute inset-0 border border-white/5 rounded-full animate-spin-slow w-32 h-32 -m-4" />
              </div>

              <Button 
                onClick={() => sendBoost(friend.id)}
                className="w-full bg-white/5 hover:bg-primary hover:text-white border border-white/10 transition-all duration-300 font-orbitron group/btn"
              >
                <FaPaperPlane className="mr-2 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
                Send Boost
              </Button>
            </motion.div>
          ))}
          
          {/* Add Friend Card */}
          <motion.div
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.4 }}
             className="glass-panel p-6 rounded-2xl flex flex-col items-center justify-center min-h-[300px] border-dashed border-2 border-white/10 hover:border-primary/50 hover:bg-white/5 transition-all cursor-pointer group"
          >
            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <FaUserAstronaut className="text-3xl text-white/50 group-hover:text-primary transition-colors" />
            </div>
            <h3 className="font-orbitron font-bold text-white/80">Invite Explorer</h3>
            <p className="text-sm text-muted-foreground text-center mt-2 font-rajdhani">Expand your galaxy</p>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
}
