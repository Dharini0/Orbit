import { Link, useLocation } from "wouter";
import { FaHome, FaRocket, FaChartPie, FaUserFriends, FaCog, FaHourglassHalf } from "react-icons/fa";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

export default function Navigation() {
  const [location] = useLocation();

  const navItems = [
    { path: "/", icon: FaHome, label: "Orbit" },
    { path: "/focus", icon: FaHourglassHalf, label: "Focus" },
    { path: "/boosters", icon: FaRocket, label: "Boost" },
    { path: "/dashboard", icon: FaChartPie, label: "Stats" },
    { path: "/friends", icon: FaUserFriends, label: "Galaxy" },
    { path: "/settings", icon: FaCog, label: "Settings" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4 pt-2 md:top-0 md:bottom-auto md:w-24 md:h-screen md:px-2 md:py-8">
      <div className="glass-panel mx-auto md:mx-0 h-16 md:h-auto md:w-full md:flex-col flex items-center justify-around rounded-2xl md:rounded-r-2xl md:rounded-l-none border border-white/10 px-2 md:py-6 md:gap-8 shadow-2xl bg-black/40 backdrop-blur-xl">
        {navItems.map((item) => {
          const isActive = location === item.path;
          return (
            <Link key={item.path} href={item.path}>
              <a className={cn(
                "relative flex flex-col items-center justify-center w-12 h-12 md:w-14 md:h-14 rounded-xl transition-all duration-300 group",
                isActive ? "text-primary" : "text-muted-foreground hover:text-white"
              )}>
                {isActive && (
                  <motion.div
                    layoutId="nav-glow"
                    className="absolute inset-0 bg-primary/20 rounded-xl blur-sm"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <item.icon className={cn("text-xl md:text-2xl z-10", isActive && "text-glow")} />
                <span className="text-[10px] mt-1 font-rajdhani font-semibold md:hidden">{item.label}</span>
                
                {/* Desktop Tooltip */}
                <span className="hidden md:block absolute left-16 bg-card border border-white/10 px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                  {item.label}
                </span>
              </a>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
