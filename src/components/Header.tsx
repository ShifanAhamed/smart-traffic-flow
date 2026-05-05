import { Activity, Bell, Settings } from "lucide-react";
import { Button } from "./ui/button";

export const Header = () => {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/80 border-b border-border/50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center border border-primary/30">
                <Activity className="w-5 h-5 text-primary" />
              </div>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-signal-green rounded-full animate-pulse-slow" />
            </div>
            <div>
              <h1 className="text-xl font-display font-bold text-foreground tracking-wide">
                ITSS
              </h1>
              <p className="text-xs text-muted-foreground">
                Intelligent Traffic Signal System
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg bg-secondary/50 border border-border/50">
              <div className="w-2 h-2 rounded-full bg-signal-green animate-pulse-slow" />
              <span className="text-sm text-muted-foreground">
                System Online
              </span>
            </div>
            
            <Button
              variant="ghost"
              size="icon"
              className="relative text-muted-foreground hover:text-foreground hover:bg-secondary"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-signal-red rounded-full" />
            </Button>
            
            <Button
              variant="ghost"
              size="icon"
              className="text-muted-foreground hover:text-foreground hover:bg-secondary"
            >
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};
