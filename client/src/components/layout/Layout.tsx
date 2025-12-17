import { ReactNode } from "react";
import Starfield from "./Starfield";
import Navigation from "./Navigation";
import { Toaster } from "@/components/ui/toaster";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export default function Layout({ children }: { children: ReactNode }) {
  const { textSize, highContrast } = useStore();

  return (
    <div className={cn(
      "min-h-screen w-full bg-background text-foreground overflow-hidden relative transition-all duration-300",
      textSize === 'large' && "text-lg",
      highContrast && "contrast-125 saturate-150"
    )}>
      <Starfield />
      
      <main className="relative z-10 h-screen w-full overflow-y-auto pb-24 md:pb-0 md:pl-24 scrollbar-hide">
        <div className="container mx-auto px-4 py-6 md:py-12 max-w-6xl">
          {children}
        </div>
      </main>

      <Navigation />
      <Toaster />
    </div>
  );
}
