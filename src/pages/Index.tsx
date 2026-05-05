import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { MetricCard } from "@/components/MetricCard";
import { IntersectionGrid } from "@/components/IntersectionGrid";
import { TrafficFlowChart } from "@/components/TrafficFlowChart";
import { SystemStatus } from "@/components/SystemStatus";
import { Car, Clock, TrendingUp, Zap } from "lucide-react";

const Index = () => {
  const [metrics, setMetrics] = useState({
    activeVehicles: 1247,
    avgWaitTime: 28,
    flowEfficiency: 87,
    signalsOptimized: 142,
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics((prev) => ({
        activeVehicles: Math.max(
          500,
          prev.activeVehicles + Math.floor(Math.random() * 100) - 50
        ),
        avgWaitTime: Math.max(
          15,
          Math.min(60, prev.avgWaitTime + Math.floor(Math.random() * 6) - 3)
        ),
        flowEfficiency: Math.max(
          70,
          Math.min(98, prev.flowEfficiency + Math.floor(Math.random() * 4) - 2)
        ),
        signalsOptimized: prev.signalsOptimized,
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-background grid-pattern">
      <Header />

      {/* Hero Section */}
      <section className="relative py-12 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
        <div className="container mx-auto px-6">
          <div className="max-w-3xl animate-fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/30 mb-6">
              <Zap className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium text-primary">
                AI-Powered Adaptive Control
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground leading-tight mb-4">
              Real-Time Traffic
              <span className="text-gradient block">Signal Intelligence</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Dynamically optimizing traffic flow across the city using machine
              learning algorithms and real-time sensor data to reduce congestion
              and improve commute times.
            </p>
          </div>
        </div>
      </section>

      {/* Metrics Grid */}
      <section className="py-8">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <MetricCard
              title="Active Vehicles"
              value={metrics.activeVehicles.toLocaleString()}
              icon={Car}
              trend={{ value: 12, isPositive: true }}
              accentColor="primary"
            />
            <MetricCard
              title="Avg Wait Time"
              value={metrics.avgWaitTime}
              unit="seconds"
              icon={Clock}
              trend={{ value: 8, isPositive: true }}
              accentColor="yellow"
            />
            <MetricCard
              title="Flow Efficiency"
              value={metrics.flowEfficiency}
              unit="%"
              icon={TrendingUp}
              trend={{ value: 5, isPositive: true }}
              accentColor="green"
            />
            <MetricCard
              title="Signals Optimized"
              value={metrics.signalsOptimized}
              icon={Zap}
              accentColor="primary"
            />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8 pb-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <TrafficFlowChart />
              <IntersectionGrid />
            </div>
            <div className="space-y-6">
              <SystemStatus />
              
              {/* Quick Stats */}
              <div className="card-glow p-6 rounded-xl bg-card border-2 border-border/50 hover:border-primary/30 transition-all duration-300">
                <h2 className="text-xl font-display font-semibold text-foreground mb-4">
                  Today's Impact
                </h2>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Time Saved</span>
                    <span className="font-display font-bold text-signal-green">
                      4,230 hrs
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">CO₂ Reduced</span>
                    <span className="font-display font-bold text-signal-green">
                      12.4 tons
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Fuel Saved</span>
                    <span className="font-display font-bold text-signal-green">
                      2,180 gal
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Incidents Prevented</span>
                    <span className="font-display font-bold text-signal-green">
                      23
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
