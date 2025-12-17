import Layout from "@/components/layout/Layout";
import { useStore } from "@/lib/store";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { FaFont, FaAdjust, FaTrash } from "react-icons/fa";
import { Button } from "@/components/ui/button";

export default function Settings() {
  const { textSize, highContrast, toggleTextSize, toggleHighContrast, resetDaily } = useStore();

  return (
    <Layout>
      <div className="max-w-2xl mx-auto space-y-8">
        <header className="mb-8">
          <h1 className="text-3xl font-orbitron font-bold text-white mb-2">System Settings</h1>
          <p className="text-muted-foreground font-rajdhani">Configure your interface preferences.</p>
        </header>

        <div className="glass-panel p-8 rounded-2xl space-y-8">
          <div className="space-y-6">
            <h2 className="text-xl font-orbitron text-primary border-b border-white/10 pb-2">Accessibility</h2>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-white/5 text-primary">
                  <FaFont className="text-xl" />
                </div>
                <div>
                  <Label htmlFor="text-size" className="text-lg font-bold font-rajdhani">Larger Text</Label>
                  <p className="text-sm text-muted-foreground">Increase text size for better readability</p>
                </div>
              </div>
              <Switch 
                id="text-size" 
                checked={textSize === 'large'}
                onCheckedChange={toggleTextSize}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-lg bg-white/5 text-secondary">
                  <FaAdjust className="text-xl" />
                </div>
                <div>
                  <Label htmlFor="contrast" className="text-lg font-bold font-rajdhani">High Contrast Mode</Label>
                  <p className="text-sm text-muted-foreground">Increase color contrast and saturation</p>
                </div>
              </div>
              <Switch 
                id="contrast" 
                checked={highContrast}
                onCheckedChange={toggleHighContrast}
              />
            </div>
          </div>

          <div className="space-y-6 pt-4">
             <h2 className="text-xl font-orbitron text-destructive border-b border-white/10 pb-2">Danger Zone</h2>
             
             <div className="flex items-center justify-between p-4 border border-destructive/20 rounded-xl bg-destructive/5">
                <div>
                  <h3 className="text-lg font-bold font-rajdhani text-white">Reset Daily Progress</h3>
                  <p className="text-sm text-muted-foreground">Clear today's screen time and habits</p>
                </div>
                <Button 
                  variant="destructive" 
                  onClick={resetDaily}
                  className="font-orbitron"
                >
                  <FaTrash className="mr-2" /> Reset
                </Button>
             </div>
          </div>
        </div>
        
        <div className="text-center text-xs text-muted-foreground font-rajdhani opacity-50">
          Orbit System v1.0.0 • Built with React & Vite
        </div>
      </div>
    </Layout>
  );
}
