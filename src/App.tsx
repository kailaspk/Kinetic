import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  LayoutDashboard, 
  Cpu, 
  Coffee, 
  DollarSign, 
  Settings as SettingsIcon, 
  Activity, 
  Users, 
  Bell, 
  Search, 
  ChevronRight,
  Menu,
  X,
  Shield,
  Zap,
  Globe,
  Database,
  Terminal,
  Server,
  Cloud,
  Monitor,
  ArrowUpRight,
  ArrowDownRight,
  Clock,
  RefreshCw
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

// --- Utils ---
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Components ---
const SidebarItem = ({ 
  icon: Icon, 
  label, 
  active, 
  onClick 
}: { 
  icon: any, 
  label: string, 
  active?: boolean, 
  onClick: () => void,
  key?: string
}) => (
  <button
    onClick={onClick}
    className={cn(
      "flex items-center gap-3 w-full px-4 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden",
      active 
        ? "bg-primary text-on-primary neon-glow-primary font-medium" 
        : "text-on-surface/60 hover:bg-surface-container-highest hover:text-on-surface"
    )}
  >
    {active && (
      <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent pointer-events-none" />
    )}
    <Icon size={18} className={cn(active ? "text-on-primary" : "group-hover:text-primary transition-colors")} />
    <span className="font-headline text-xs tracking-widest uppercase font-bold">{label}</span>
  </button>
);

const StatCard = ({ 
  label, 
  value, 
  trend, 
  icon: Icon, 
  color = "primary" 
}: { 
  label: string, 
  value: string, 
  trend?: string, 
  icon: any, 
  color?: "primary" | "secondary" | "tertiary" | "error" 
}) => {
  const colorClasses = {
    primary: "text-primary",
    secondary: "text-secondary",
    tertiary: "text-tertiary",
    error: "text-error"
  };

  const bgClasses = {
    primary: "bg-primary/10",
    secondary: "bg-secondary/10",
    tertiary: "bg-tertiary/10",
    error: "bg-error/10"
  };

  return (
    <div className="glass-panel p-5 rounded-2xl flex flex-col gap-3 group hover:border-white/10 transition-all">
      <div className="flex justify-between items-start">
        <div className={cn("p-2 rounded-lg", bgClasses[color])}>
          <Icon size={16} className={colorClasses[color]} />
        </div>
        {trend && (
          <div className={cn(
            "flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold",
            trend.startsWith('+') ? "bg-primary/10 text-primary" : "bg-error/10 text-error"
          )}>
            {trend.startsWith('+') ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
            {trend}
          </div>
        )}
      </div>
      <div className="flex flex-col">
        <span className="text-[10px] uppercase tracking-[0.2em] text-on-surface/40 font-headline font-bold">{label}</span>
        <span className="text-2xl font-headline font-bold tracking-tight group-hover:text-primary transition-colors">{value}</span>
      </div>
    </div>
  );
};

const GlassPanel = ({ children, title, action, className }: { children: React.ReactNode, title?: string, action?: React.ReactNode, className?: string }) => (
  <div className={cn("glass-panel rounded-2xl flex flex-col", className)}>
    {title && (
      <div className="px-6 py-4 border-b border-white/5 flex justify-between items-center">
        <h3 className="font-headline text-[10px] uppercase tracking-[0.3em] font-bold text-on-surface/60">{title}</h3>
        {action}
      </div>
    )}
    <div className="p-6 flex-1">
      {children}
    </div>
  </div>
);

// --- Views ---
const GlobalOverview = () => (
  <div className="flex flex-col gap-6 animate-in fade-in duration-500">
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
      <StatCard label="Active Users" value="12,482" trend="+12%" icon={Users} />
      <StatCard label="Live Sessions" value="8,291" trend="+5.2%" icon={Activity} color="secondary" />
      <StatCard label="Total Cafes" value="482" trend="+2" icon={Coffee} color="tertiary" />
      <StatCard label="GPU Load" value="78.4%" trend="-2.1%" icon={Cpu} />
      <StatCard label="Revenue" value="$1.2M" trend="+18.4%" icon={DollarSign} color="primary" />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <GlassPanel title="Live Cluster GPU Utilization" className="lg:col-span-2" action={
        <div className="flex gap-4 text-[9px] uppercase tracking-widest text-on-surface/40">
          <div className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary"></div> Cluster A</div>
          <div className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-secondary"></div> Cluster B</div>
        </div>
      }>
        <div className="h-[300px] w-full bg-surface-container-low/30 rounded-xl border border-white/5 flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 grid grid-cols-12 gap-px opacity-10 pointer-events-none">
            {[...Array(12)].map((_, i) => <div key={i} className="border-r border-white/20 h-full" />)}
          </div>
          <div className="absolute inset-0 flex items-end gap-1 px-4 pb-4">
            {[...Array(60)].map((_, i) => (
              <div 
                key={i} 
                className="flex-1 bg-primary/20 rounded-t-sm transition-all duration-1000 ease-in-out" 
                style={{ height: `${Math.random() * 70 + 20}%`, opacity: 0.3 + (i / 60) * 0.7 }}
              />
            ))}
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex flex-col items-center gap-2">
              <Zap size={32} className="text-primary/20 animate-pulse" />
              <span className="text-[10px] uppercase tracking-[0.5em] text-on-surface/20 font-headline font-bold">Real-time Telemetry Stream</span>
            </div>
          </div>
        </div>
      </GlassPanel>

      <GlassPanel title="Service Health">
        <div className="flex flex-col gap-3">
          {[
            { name: "Core Engine", status: "Operational", color: "primary", load: "12%" },
            { name: "GPU Scheduler", status: "Optimal", color: "primary", load: "45%" },
            { name: "Auth Protocol", status: "Degraded", color: "error", load: "98%" },
            { name: "Billing API", status: "Operational", color: "primary", load: "22%" },
            { name: "Global Hubs", status: "Optimal", color: "tertiary", load: "34%" },
          ].map((service, i) => (
            <div key={i} className="flex flex-col gap-2 p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all group">
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold font-headline">{service.name}</span>
                <div className="flex items-center gap-2">
                  <span className={cn("text-[9px] uppercase tracking-widest font-bold", service.color === "primary" ? "text-primary" : "text-error")}>
                    {service.status}
                  </span>
                  <div className={cn("w-1.5 h-1.5 rounded-full", service.color === "primary" ? "bg-primary" : "bg-error animate-pulse")}></div>
                </div>
              </div>
              <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                <div className={cn("h-full transition-all duration-1000", service.color === "primary" ? "bg-primary" : "bg-error")} style={{ width: service.load }}></div>
              </div>
            </div>
          ))}
        </div>
      </GlassPanel>
    </div>

    <GlassPanel title="Active Session Monitoring" action={<button className="text-[10px] uppercase tracking-widest text-primary hover:underline font-bold">View All Logs</button>}>
      <div className="overflow-x-auto -mx-6">
        <table className="w-full text-left text-xs">
          <thead className="bg-white/5 text-on-surface/40 uppercase tracking-widest text-[9px] font-bold">
            <tr>
              <th className="px-6 py-4">Session ID</th>
              <th className="px-6 py-4">User</th>
              <th className="px-6 py-4">Hub Location</th>
              <th className="px-6 py-4">Latency</th>
              <th className="px-6 py-4">GPU Node</th>
              <th className="px-6 py-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {[
              { id: "S-8291-A", user: "neo_user_01", hub: "Tokyo Central", lat: "12ms", node: "NV-RTX-4090-01", status: "Active" },
              { id: "S-8291-B", user: "cyber_ghost", hub: "Seoul North", lat: "18ms", node: "NV-RTX-4090-04", status: "Active" },
              { id: "S-8291-C", user: "kailas_7pk", hub: "Mumbai Hub", lat: "24ms", node: "NV-RTX-4080-12", status: "Active" },
              { id: "S-8291-D", user: "void_walker", hub: "Berlin West", lat: "32ms", node: "NV-RTX-4090-08", status: "Warning" },
              { id: "S-8291-E", user: "pixel_pioneer", hub: "Singapore East", lat: "15ms", node: "NV-RTX-4090-02", status: "Active" },
            ].map((row, i) => (
              <tr key={i} className="hover:bg-white/5 transition-colors group">
                <td className="px-6 py-4 font-mono text-secondary group-hover:text-primary transition-colors">{row.id}</td>
                <td className="px-6 py-4 font-medium">{row.user}</td>
                <td className="px-6 py-4 text-on-surface/60">{row.hub}</td>
                <td className="px-6 py-4 text-tertiary font-mono">{row.lat}</td>
                <td className="px-6 py-4 font-mono text-on-surface/40">{row.node}</td>
                <td className="px-6 py-4">
                  <span className={cn("px-2 py-0.5 rounded text-[9px] uppercase font-bold", row.status === "Active" ? "bg-primary/10 text-primary" : "bg-error/10 text-error")}>
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </GlassPanel>
  </div>
);

const Infrastructure = () => (
  <div className="flex flex-col gap-6 animate-in slide-in-from-bottom-4 duration-500">
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
      <StatCard label="Total Instances" value="1,240" icon={Server} />
      <StatCard label="Avg Latency" value="14.2ms" icon={Zap} color="secondary" />
      <StatCard label="Critical Nodes" value="03" icon={Bell} color="error" />
      <StatCard label="Auto-Scaling" value="Active" icon={RefreshCw} color="tertiary" />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <GlassPanel title="GPU Cluster Management" className="lg:col-span-2">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="p-4 rounded-xl bg-surface-container-low border border-white/5 flex flex-col gap-4 hover:border-primary/30 transition-all group">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-surface-container-highest flex items-center justify-center group-hover:bg-primary/20 group-hover:text-primary transition-all">
                    <Database size={16} />
                  </div>
                  <span className="font-headline text-xs font-bold tracking-widest">CLUSTER-0{i}</span>
                </div>
                <span className="text-[9px] px-2 py-0.5 rounded bg-primary/10 text-primary uppercase font-bold">Healthy</span>
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex justify-between text-[9px] uppercase tracking-widest text-on-surface/40 font-bold">
                  <span>Utilization</span>
                  <span className="text-primary">{Math.floor(Math.random() * 40 + 50)}%</span>
                </div>
                <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-primary neon-glow-primary transition-all duration-1000" style={{ width: `${Math.random() * 40 + 50}%` }}></div>
                </div>
              </div>
              <div className="flex justify-between items-center text-[9px] uppercase tracking-widest font-bold">
                <div className="flex gap-4">
                  <span className="text-on-surface/40">Nodes: <span className="text-on-surface">32/32</span></span>
                  <span className="text-on-surface/40">Temp: <span className="text-tertiary">64°C</span></span>
                </div>
                <button className="text-secondary hover:underline">Manage</button>
              </div>
            </div>
          ))}
        </div>
      </GlassPanel>

      <div className="flex flex-col gap-6">
        <GlassPanel title="AI Auto-scaling">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center">
                <label className="text-[10px] uppercase tracking-[0.2em] text-on-surface/40 font-bold">Scale Threshold</label>
                <span className="text-xs font-mono text-primary font-bold">75%</span>
              </div>
              <input type="range" className="w-full accent-primary h-1 bg-white/5 rounded-lg appearance-none cursor-pointer" />
              <div className="flex justify-between text-[9px] font-mono text-on-surface/20 uppercase tracking-widest">
                <span>Min: 20%</span>
                <span>Max: 95%</span>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-primary/5 border border-primary/20 flex flex-col gap-3 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-2 opacity-10">
                <Zap size={48} className="text-primary" />
              </div>
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></div>
                <span className="text-xs font-bold text-primary uppercase tracking-widest">Predictive Scaling Active</span>
              </div>
              <p className="text-[10px] text-on-surface/60 leading-relaxed font-medium">
                AI has predicted a <span className="text-primary">40% load increase</span> in Tokyo Central within the next 30 minutes. Provisioning 4 additional nodes...
              </p>
            </div>
            <button className="w-full py-3 rounded-xl bg-surface-container-highest border border-white/10 font-headline text-[10px] uppercase tracking-[0.3em] font-bold hover:bg-white/5 transition-all hover:border-primary/30">
              Manual Override
            </button>
          </div>
        </GlassPanel>

        <GlassPanel title="Critical Logs">
          <div className="flex flex-col gap-3">
            {[
              { time: "05:32", msg: "Node NV-01 Rebooted", type: "info" },
              { time: "05:28", msg: "Latency Spike Cluster-04", type: "error" },
              { time: "05:15", msg: "Scaling Up: +2 Nodes", type: "success" },
              { time: "05:02", msg: "Backup Sync Complete", type: "success" },
            ].map((log, i) => (
              <div key={i} className="flex gap-3 items-start p-2 rounded-lg hover:bg-white/5 transition-colors">
                <span className="text-[9px] font-mono text-on-surface/40 mt-0.5">{log.time}</span>
                <span className={cn(
                  "text-[10px] font-medium",
                  log.type === "error" ? "text-error" : log.type === "success" ? "text-primary" : "text-secondary"
                )}>{log.msg}</span>
              </div>
            ))}
          </div>
        </GlassPanel>
      </div>
    </div>
  </div>
);

const CafeManagement = () => (
  <div className="flex flex-col gap-6 animate-in slide-in-from-right-4 duration-500">
    <div className="glass-panel rounded-2xl p-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
        <div>
          <h3 className="font-headline text-sm uppercase tracking-[0.3em] font-bold text-on-surface/60">Active Gaming Centers</h3>
          <p className="text-[10px] text-on-surface/40 uppercase tracking-widest mt-1">Global Fleet Status: <span className="text-primary">Optimal</span></p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:flex-none">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface/40" />
            <input 
              type="text" 
              placeholder="Search Centers..." 
              className="w-full bg-surface-container-low border border-white/5 rounded-xl py-2.5 pl-10 pr-4 text-xs focus:outline-none focus:border-primary/50 transition-all font-medium"
            />
          </div>
          <button className="bg-primary text-on-primary px-5 py-2.5 rounded-xl text-[10px] font-headline uppercase tracking-[0.2em] font-bold neon-glow-primary hover:scale-105 transition-all">Add Center</button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {[
          { name: "Neo Tokyo Central", location: "Shibuya, JP", users: 124, status: "Peak", color: "error", load: 92 },
          { name: "Seoul Cyber Dome", location: "Gangnam, KR", users: 89, status: "Optimal", color: "primary", load: 65 },
          { name: "Mumbai Gaming Hub", location: "Andheri, IN", users: 45, status: "Optimal", color: "primary", load: 42 },
          { name: "Berlin Void", location: "Mitte, DE", users: 67, status: "Optimal", color: "primary", load: 58 },
          { name: "Singapore Nexus", location: "Marina, SG", users: 112, status: "Peak", color: "error", load: 88 },
          { name: "NYC Grid", location: "Manhattan, US", users: 32, status: "Low", color: "secondary", load: 24 },
        ].map((cafe, i) => (
          <div key={i} className="p-6 rounded-2xl bg-surface-container-low border border-white/5 hover:border-primary/30 transition-all cursor-pointer group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -mr-12 -mt-12 blur-2xl group-hover:bg-primary/10 transition-all" />
            
            <div className="flex justify-between items-start mb-6 relative z-10">
              <div>
                <h4 className="font-headline text-sm font-bold group-hover:text-primary transition-colors">{cafe.name}</h4>
                <div className="flex items-center gap-2 mt-1">
                  <Globe size={10} className="text-on-surface/40" />
                  <p className="text-[10px] text-on-surface/40 uppercase tracking-widest font-bold">{cafe.location}</p>
                </div>
              </div>
              <span className={cn(
                "text-[9px] px-2.5 py-1 rounded-full uppercase font-bold tracking-widest", 
                cafe.color === "error" ? "bg-error/10 text-error" : cafe.color === "primary" ? "bg-primary/10 text-primary" : "bg-secondary/10 text-secondary"
              )}>
                {cafe.status}
              </span>
            </div>

            <div className="flex flex-col gap-4 relative z-10">
              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between text-[9px] uppercase tracking-widest text-on-surface/40 font-bold">
                  <span>Hub Load</span>
                  <span>{cafe.load}%</span>
                </div>
                <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                  <div className={cn("h-full transition-all duration-1000", cafe.color === "error" ? "bg-error" : "bg-primary")} style={{ width: `${cafe.load}%` }}></div>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map(j => (
                      <div key={j} className="w-7 h-7 rounded-full border-2 border-surface-container-low bg-surface-container-highest flex items-center justify-center text-[8px] font-bold text-on-surface/60">
                        U{j}
                      </div>
                    ))}
                  </div>
                  <span className="text-[10px] font-bold text-primary">+{cafe.users - 3} Active</span>
                </div>
                <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-primary group-hover:text-on-primary transition-all">
                  <ChevronRight size={16} />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const Revenue = () => (
  <div className="flex flex-col gap-6 animate-in zoom-in-95 duration-500">
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
      <StatCard label="Monthly Revenue" value="$1,240,500" trend="+12.4%" icon={DollarSign} />
      <StatCard label="Active Subscriptions" value="42,891" trend="+8.2%" icon={Users} color="secondary" />
      <StatCard label="Avg Session Value" value="$4.20" trend="+2.1%" icon={Activity} color="tertiary" />
      <StatCard label="Unpaid Dues" value="$12,400" trend="-5.4%" icon={Bell} color="error" />
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <GlassPanel title="Revenue Growth Analytics">
        <div className="h-[300px] w-full bg-surface-container-low/30 rounded-xl border border-white/5 flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 flex items-end px-6 pb-6">
             <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
               <path d="M0,100 L0,80 L10,75 L20,85 L30,60 L40,65 L50,40 L60,45 L70,20 L80,25 L90,10 L100,15 L100,100 Z" fill="url(#grad)" />
               <defs>
                 <linearGradient id="grad" x1="0%" y1="0%" x2="0%" y2="100%">
                   <stop offset="0%" style={{ stopColor: '#94da32', stopOpacity: 0.2 }} />
                   <stop offset="100%" style={{ stopColor: '#94da32', stopOpacity: 0 }} />
                 </linearGradient>
               </defs>
               <path d="M0,80 L10,75 L20,85 L30,60 L40,65 L50,40 L60,45 L70,20 L80,25 L90,10 L100,15" fill="none" stroke="#94da32" strokeWidth="1.5" strokeDasharray="2 2" className="opacity-30" />
               <path d="M0,85 L10,70 L20,75 L30,50 L40,55 L50,30 L60,35 L70,10 L80,15 L90,5 L100,10" fill="none" stroke="#94da32" strokeWidth="2" />
             </svg>
          </div>
          <div className="absolute top-6 right-6 flex flex-col gap-2 items-end">
            <span className="text-2xl font-headline font-bold text-primary">$1.2M</span>
            <span className="text-[9px] uppercase tracking-widest text-on-surface/40 font-bold">Projected Q2</span>
          </div>
          <span className="relative z-10 text-[10px] uppercase tracking-[0.5em] text-on-surface/10 font-headline font-bold">Financial Forecasting Engine</span>
        </div>
      </GlassPanel>
      
      <GlassPanel title="Top Performing Hubs" action={<button className="text-[10px] uppercase tracking-widest text-secondary hover:underline font-bold">View Full Report</button>}>
        <div className="flex flex-col gap-4">
          {[
            { name: "Tokyo Central", revenue: "$420k", growth: "+24%", color: "primary" },
            { name: "Seoul North", revenue: "$310k", growth: "+18%", color: "secondary" },
            { name: "Singapore East", revenue: "$240k", growth: "+12%", color: "tertiary" },
            { name: "Mumbai West", revenue: "$180k", growth: "+32%", color: "primary" },
            { name: "Berlin Central", revenue: "$150k", growth: "+8%", color: "secondary" },
          ].map((hub, i) => (
            <div key={i} className="flex justify-between items-center p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all group">
              <div className="flex items-center gap-4">
                <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center font-headline font-bold text-xs", 
                  hub.color === "primary" ? "bg-primary/10 text-primary" : hub.color === "secondary" ? "bg-secondary/10 text-secondary" : "bg-tertiary/10 text-tertiary"
                )}>
                  0{i+1}
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold group-hover:text-primary transition-colors">{hub.name}</span>
                  <span className="text-[9px] text-on-surface/40 uppercase tracking-widest font-bold">Revenue: {hub.revenue}</span>
                </div>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-xs font-mono text-primary font-bold">{hub.growth}</span>
                <div className="w-16 h-1 bg-white/5 rounded-full overflow-hidden mt-1">
                  <div className="h-full bg-primary" style={{ width: hub.growth.replace('+', '') }}></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </GlassPanel>
    </div>
  </div>
);

const Monitoring = () => (
  <div className="flex flex-col gap-6 animate-in fade-in duration-700">
    <div className="bg-error/10 border border-error/20 p-5 rounded-2xl flex flex-col md:flex-row items-start md:items-center gap-5 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-error/5 rounded-full -mr-16 -mt-16 blur-3xl" />
      <div className="w-12 h-12 rounded-xl bg-error/20 flex items-center justify-center text-error animate-pulse shrink-0">
        <Bell size={24} />
      </div>
      <div className="flex-1 relative z-10">
        <h4 className="text-sm font-bold text-error uppercase tracking-[0.2em] font-headline">Critical Alert: Cluster-04 Latency Spike</h4>
        <p className="text-[11px] text-on-surface/70 mt-1 leading-relaxed">
          Berlin West node is experiencing <span className="text-error font-bold">240ms+ latency</span>. AI Auto-scaling has initiated automated failover protocols to Cluster-05 (Frankfurt).
        </p>
      </div>
      <div className="flex gap-3 relative z-10 w-full md:w-auto">
        <button className="flex-1 md:flex-none px-6 py-2.5 rounded-xl bg-error text-on-error text-[10px] font-bold uppercase tracking-widest hover:scale-105 transition-all">Resolve Now</button>
        <button className="flex-1 md:flex-none px-6 py-2.5 rounded-xl bg-white/5 text-on-surface/60 text-[10px] font-bold uppercase tracking-widest hover:bg-white/10 transition-all">Ignore</button>
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <GlassPanel title="Active Cluster Topology" className="lg:col-span-2">
        <div className="h-[450px] w-full bg-surface-container-low/30 rounded-xl border border-white/5 relative overflow-hidden flex items-center justify-center">
           <div className="absolute inset-0 opacity-30">
              <div className="absolute top-[20%] left-[15%] w-3 h-3 bg-primary rounded-full neon-glow-primary animate-pulse"></div>
              <div className="absolute top-[45%] left-[45%] w-3 h-3 bg-primary rounded-full neon-glow-primary"></div>
              <div className="absolute top-[30%] right-[20%] w-3 h-3 bg-error rounded-full neon-glow-error animate-ping"></div>
              <div className="absolute bottom-[25%] left-[30%] w-3 h-3 bg-primary rounded-full neon-glow-primary"></div>
              <div className="absolute bottom-[40%] right-[35%] w-3 h-3 bg-tertiary rounded-full shadow-[0_0_15px_rgba(0,225,171,0.5)]"></div>
              
              <svg className="absolute inset-0 w-full h-full" stroke="rgba(148, 218, 50, 0.15)" strokeWidth="1.5">
                <line x1="15%" y1="20%" x2="45%" y2="45%" />
                <line x1="45%" y1="45%" x2="80%" y2="30%" stroke="rgba(255, 180, 171, 0.3)" strokeDasharray="4 4" />
                <line x1="45%" y1="45%" x2="30%" y2="75%" />
                <line x1="80%" y1="30%" x2="65%" y2="60%" stroke="rgba(0, 225, 171, 0.2)" />
                <line x1="30%" y1="75%" x2="65%" y2="60%" stroke="rgba(0, 225, 171, 0.2)" />
              </svg>
           </div>
           <div className="flex flex-col items-center gap-4 relative z-10">
              <Globe size={48} className="text-primary/10" />
              <div className="flex flex-col items-center">
                <span className="text-[11px] uppercase tracking-[0.6em] text-on-surface/30 font-headline font-bold">Global Node Mesh Network</span>
                <span className="text-[9px] uppercase tracking-[0.3em] text-primary/40 font-mono mt-2">Active Links: 1,240 | Failover: Enabled</span>
              </div>
           </div>
        </div>
      </GlassPanel>

      <div className="flex flex-col gap-6">
        <GlassPanel title="Region Latency Matrix">
          <div className="flex flex-col gap-2.5">
            {[
              { region: "Tokyo", lat: "12ms", status: "Optimal" },
              { region: "Seoul", lat: "18ms", status: "Optimal" },
              { region: "Mumbai", lat: "24ms", status: "Optimal" },
              { region: "Singapore", lat: "15ms", status: "Optimal" },
              { region: "Berlin", lat: "242ms", status: "Critical" },
              { region: "London", lat: "32ms", status: "Optimal" },
              { region: "New York", lat: "45ms", status: "Optimal" },
              { region: "Sydney", lat: "52ms", status: "Warning" },
              { region: "Dubai", lat: "28ms", status: "Optimal" },
            ].map((r, i) => (
              <div key={i} className="flex justify-between items-center p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all group">
                <div className="flex items-center gap-3">
                  <div className={cn("w-1.5 h-1.5 rounded-full", r.status === "Optimal" ? "bg-primary" : r.status === "Warning" ? "bg-secondary" : "bg-error animate-pulse")}></div>
                  <span className="text-[10px] uppercase tracking-widest font-bold text-on-surface/60 group-hover:text-on-surface transition-colors">{r.region}</span>
                </div>
                <div className="flex gap-4 items-center">
                  <span className={cn("font-mono text-[10px] font-bold", r.status === "Optimal" ? "text-primary" : r.status === "Warning" ? "text-secondary" : "text-error")}>{r.lat}</span>
                  <span className={cn("text-[9px] uppercase tracking-widest font-bold opacity-40 group-hover:opacity-100 transition-opacity", r.status === "Optimal" ? "text-primary" : r.status === "Warning" ? "text-secondary" : "text-error")}>{r.status}</span>
                </div>
              </div>
            ))}
          </div>
        </GlassPanel>

        <GlassPanel title="Traffic Flow">
          <div className="h-24 w-full flex items-end gap-1">
            {[...Array(20)].map((_, i) => (
              <div key={i} className="flex-1 bg-secondary/20 rounded-t-sm" style={{ height: `${Math.random() * 60 + 40}%` }} />
            ))}
          </div>
          <div className="flex justify-between mt-3 text-[9px] uppercase tracking-widest text-on-surface/40 font-bold">
            <span>Inbound: 4.2 GB/s</span>
            <span>Outbound: 1.8 GB/s</span>
          </div>
        </GlassPanel>
      </div>
    </div>
  </div>
);

const UserRoles = () => (
  <div className="flex flex-col gap-6 animate-in slide-in-from-left-4 duration-500">
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <GlassPanel title="User Directory" className="lg:col-span-2" action={<button className="bg-primary text-on-primary px-4 py-2 rounded-lg text-[10px] font-headline uppercase tracking-widest font-bold neon-glow-primary">Provision User</button>}>
        <div className="overflow-x-auto -mx-6">
          <table className="w-full text-left text-xs">
            <thead className="bg-white/5 text-on-surface/40 uppercase tracking-widest text-[9px] font-bold">
              <tr>
                <th className="px-6 py-4">User ID</th>
                <th className="px-6 py-4">Role</th>
                <th className="px-6 py-4">Access Level</th>
                <th className="px-6 py-4">Last Active</th>
                <th className="px-6 py-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {[
                { id: "U-1024-A", role: "Super Admin", level: "God View", active: "Just Now", email: "kailas7pk7pk@gmail.com" },
                { id: "U-1024-B", role: "Regional Manager", level: "Scoped", active: "2m ago", email: "manager_tokyo@gaas.io" },
                { id: "U-1024-C", role: "Cafe Owner", level: "Limited", active: "15m ago", email: "cafe_owner_01@gmail.com" },
                { id: "U-1024-D", role: "Support Tech", level: "Scoped", active: "1h ago", email: "tech_support@gaas.io" },
                { id: "U-1024-E", role: "Analyst", level: "Read-Only", active: "4h ago", email: "data_analyst@gaas.io" },
              ].map((user, i) => (
                <tr key={i} className="hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="font-mono text-secondary group-hover:text-primary transition-colors">{user.id}</span>
                      <span className="text-[9px] text-on-surface/40 lowercase">{user.email}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 font-bold">{user.role}</td>
                  <td className="px-6 py-4">
                    <span className={cn(
                      "text-[9px] px-2 py-0.5 rounded-full uppercase font-bold tracking-widest",
                      user.level === "God View" ? "bg-primary/10 text-primary" : "bg-secondary/10 text-secondary"
                    )}>{user.level}</span>
                  </td>
                  <td className="px-6 py-4 text-on-surface/60">{user.active}</td>
                  <td className="px-6 py-4">
                    <div className="flex gap-3">
                      <button className="text-primary hover:underline font-bold">Edit</button>
                      <button className="text-error hover:underline font-bold">Revoke</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassPanel>

      <div className="flex flex-col gap-6">
        <GlassPanel title="Provisioning Protocol">
          <form className="flex flex-col gap-4" onSubmit={e => e.preventDefault()}>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-widest text-on-surface/40 font-bold">Full Name</label>
              <input type="text" placeholder="Enter name..." className="bg-surface-container-low border border-white/5 rounded-xl p-3 text-xs focus:outline-none focus:border-primary/50 transition-all" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-widest text-on-surface/40 font-bold">Email Address</label>
              <input type="email" placeholder="user@gaas.io" className="bg-surface-container-low border border-white/5 rounded-xl p-3 text-xs focus:outline-none focus:border-primary/50 transition-all" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-widest text-on-surface/40 font-bold">Assigned Role</label>
              <select className="bg-surface-container-low border border-white/5 rounded-xl p-3 text-xs appearance-none cursor-pointer">
                <option>Super Admin</option>
                <option>Regional Manager</option>
                <option>Cafe Owner</option>
                <option>Support Tech</option>
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-widest text-on-surface/40 font-bold">Access Scope</label>
              <div className="grid grid-cols-2 gap-2">
                {['Global', 'Regional', 'Local', 'Custom'].map(scope => (
                  <button key={scope} className="p-2 rounded-lg border border-white/5 text-[10px] uppercase tracking-widest font-bold hover:bg-primary/10 hover:border-primary/30 transition-all">
                    {scope}
                  </button>
                ))}
              </div>
            </div>
            <button className="w-full py-3 mt-2 rounded-xl bg-primary text-on-primary font-headline text-[10px] uppercase tracking-[0.2em] font-bold neon-glow-primary">Generate Credentials</button>
          </form>
        </GlassPanel>

        <GlassPanel title="Scoped Access (RBAC)">
          <div className="flex flex-col gap-4">
            <div className="p-4 rounded-xl bg-secondary/5 border border-secondary/20">
              <div className="flex items-center gap-2 mb-2">
                <Shield size={14} className="text-secondary" />
                <span className="text-xs font-bold text-secondary uppercase tracking-widest">Protocol Active</span>
              </div>
              <p className="text-[10px] text-on-surface/60 leading-relaxed">
                Role-Based Access Control is enforced globally. Any unauthorized access attempts are logged and reported to the Super Admin.
              </p>
            </div>
          </div>
        </GlassPanel>
      </div>
    </div>
  </div>
);

const Settings = () => (
  <div className="flex flex-col gap-6 animate-in zoom-in-95 duration-500">
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 flex flex-col gap-6">
        <GlassPanel title="Global Platform Constants">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-widest text-on-surface/40 font-bold">Engine Version</label>
              <div className="relative">
                <Terminal size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-secondary" />
                <input type="text" value="v4.2.0-stable" readOnly className="w-full bg-surface-container-low border border-white/5 rounded-xl py-3 pl-10 pr-4 text-xs font-mono text-secondary" />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-widest text-on-surface/40 font-bold">Global Latency Cap</label>
              <div className="relative">
                <Zap size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-primary" />
                <input type="text" value="50ms" className="w-full bg-surface-container-low border border-white/5 rounded-xl py-3 pl-10 pr-4 text-xs font-mono text-primary focus:outline-none focus:border-primary/50" />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-widest text-on-surface/40 font-bold">Max Concurrent Sessions</label>
              <input type="number" value="50000" className="bg-surface-container-low border border-white/5 rounded-xl p-3 text-xs font-mono focus:outline-none focus:border-primary/50" />
            </div>
            <div className="flex flex-col gap-2">
              <label className="text-[10px] uppercase tracking-widest text-on-surface/40 font-bold">AI Scaling Sensitivity</label>
              <select className="bg-surface-container-low border border-white/5 rounded-xl p-3 text-xs appearance-none cursor-pointer">
                <option>High (Aggressive)</option>
                <option selected>Medium (Balanced)</option>
                <option>Low (Conservative)</option>
              </select>
            </div>
          </div>
        </GlassPanel>

        <GlassPanel title="Security Protocols">
          <div className="flex flex-col gap-4">
            {[
              { title: "2FA Enforcement", desc: "Require two-factor authentication for all admin roles.", active: true },
              { title: "IP Whitelisting", desc: "Restrict access to known infrastructure IP ranges.", active: false },
              { title: "Hardware Key Required", desc: "Mandatory physical security key for God View access.", active: true },
              { title: "Auto-Revoke Session", desc: "Automatically revoke sessions after 30 minutes of inactivity.", active: true },
            ].map((item, i) => (
              <div key={i} className="flex justify-between items-center p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-all group">
                <div className="flex flex-col gap-1">
                  <span className="text-xs font-bold group-hover:text-primary transition-colors">{item.title}</span>
                  <span className="text-[10px] text-on-surface/40 font-medium">{item.desc}</span>
                </div>
                <button className={cn(
                  "w-12 h-6 rounded-full relative transition-all duration-300",
                  item.active ? "bg-primary" : "bg-white/10"
                )}>
                  <div className={cn(
                    "absolute top-1 w-4 h-4 rounded-full transition-all duration-300",
                    item.active ? "right-1 bg-on-primary" : "left-1 bg-white/40"
                  )} />
                </button>
              </div>
            ))}
          </div>
        </GlassPanel>
      </div>

      <div className="flex flex-col gap-6">
        <GlassPanel title="Core Engine Stats">
          <div className="flex flex-col gap-5">
            <div className="flex justify-between items-center text-xs">
              <span className="text-on-surface/40 uppercase tracking-widest font-bold">Uptime</span>
              <span className="font-mono text-primary font-bold">99.998%</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-on-surface/40 uppercase tracking-widest font-bold">Total Requests</span>
              <span className="font-mono font-bold">1.2B</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-on-surface/40 uppercase tracking-widest font-bold">Active Threads</span>
              <span className="font-mono font-bold">4,291</span>
            </div>
            <div className="flex flex-col gap-2 mt-2">
              <div className="flex justify-between text-[9px] uppercase tracking-widest text-on-surface/40 font-bold">
                <span>CPU Load</span>
                <span>85%</span>
              </div>
              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-primary neon-glow-primary" style={{ width: '85%' }}></div>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex justify-between text-[9px] uppercase tracking-widest text-on-surface/40 font-bold">
                <span>Memory Usage</span>
                <span>42%</span>
              </div>
              <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                <div className="h-full bg-secondary" style={{ width: '42%' }}></div>
              </div>
            </div>
          </div>
        </GlassPanel>

        <div className="flex flex-col gap-3">
          <button className="w-full py-4 rounded-2xl bg-primary text-on-primary font-headline text-xs uppercase tracking-[0.3em] font-bold neon-glow-primary hover:scale-[1.02] active:scale-95 transition-all">
            Save All Changes
          </button>
          <button className="w-full py-4 rounded-2xl bg-surface-container-highest text-on-surface/60 border border-white/5 font-headline text-xs uppercase tracking-[0.3em] font-bold hover:bg-white/5 transition-all">
            Backup Configuration
          </button>
          <button className="w-full py-4 rounded-2xl bg-error/10 text-error border border-error/20 font-headline text-xs uppercase tracking-[0.3em] font-bold hover:bg-error/20 transition-all">
            Emergency Shutdown
          </button>
        </div>

        <div className="p-4 rounded-xl bg-surface-container-low border border-white/5 flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-on-surface/20">
            <Clock size={20} />
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-widest text-on-surface/40 font-bold">Last Sync</span>
            <span className="text-xs font-mono font-bold">2026-03-20 05:30:12</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

// --- Main App ---
export default function App() {
  const [activeTab, setActiveTab] = useState('overview');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const tabs = [
    { id: 'overview', label: 'Global Overview', icon: LayoutDashboard },
    { id: 'infrastructure', label: 'Infrastructure', icon: Cpu },
    { id: 'cafes', label: 'Cafe Management', icon: Coffee },
    { id: 'revenue', label: 'Revenue', icon: DollarSign },
    { id: 'monitoring', label: 'Monitoring', icon: Activity },
    { id: 'users', label: 'User Roles', icon: Users },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ];

  const renderView = () => {
    switch (activeTab) {
      case 'overview': return <GlobalOverview />;
      case 'infrastructure': return <Infrastructure />;
      case 'cafes': return <CafeManagement />;
      case 'revenue': return <Revenue />;
      case 'monitoring': return <Monitoring />;
      case 'users': return <UserRoles />;
      case 'settings': return <Settings />;
      default: return <GlobalOverview />;
    }
  };

  return (
    <div className="min-h-screen flex bg-surface text-on-surface overflow-hidden selection:bg-primary/30 selection:text-primary">
      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-surface-container-lowest border-r border-white/5 transition-transform duration-500 ease-in-out lg:relative lg:translate-x-0",
        !isSidebarOpen && "-translate-x-full"
      )}>
        <div className="h-full flex flex-col p-6">
          <div className="flex items-center gap-3 mb-12 group cursor-pointer">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center neon-glow-primary group-hover:rotate-12 transition-transform duration-500">
              <Zap size={24} className="text-on-primary" />
            </div>
            <div className="flex flex-col">
              <span className="font-headline text-xl font-bold tracking-tighter leading-none group-hover:text-primary transition-colors">KINETIC</span>
              <span className="text-[10px] uppercase tracking-[0.5em] text-primary font-headline font-bold">Engine</span>
            </div>
          </div>

          <nav className="flex-1 flex flex-col gap-2.5">
            {tabs.map(tab => (
              <SidebarItem 
                key={tab.id}
                icon={tab.icon}
                label={tab.label}
                active={activeTab === tab.id}
                onClick={() => {
                  setActiveTab(tab.id);
                  if (window.innerWidth < 1024) setIsSidebarOpen(false);
                }}
              />
            ))}
          </nav>

          <div className="mt-auto pt-6 border-t border-white/5">
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-all cursor-pointer group">
              <div className="w-10 h-10 rounded-xl bg-surface-container-highest flex items-center justify-center text-xs font-bold text-primary group-hover:bg-primary group-hover:text-on-primary transition-all">SA</div>
              <div className="flex flex-col">
                <span className="text-xs font-bold group-hover:text-primary transition-colors">Super Admin</span>
                <span className="text-[9px] text-on-surface/40 uppercase tracking-[0.2em] font-bold">God View Access</span>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden relative">
        {/* Background Gradients */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -mr-64 -mt-64 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/5 rounded-full blur-[120px] -ml-64 -mb-64 pointer-events-none" />

        {/* Top Nav */}
        <header className="h-20 border-b border-white/5 flex items-center justify-between px-8 bg-surface/40 backdrop-blur-xl z-40">
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="lg:hidden p-2.5 hover:bg-white/5 rounded-xl transition-all active:scale-90"
            >
              <Menu size={22} />
            </button>
            <div className="flex flex-col">
              <h2 className="font-headline text-sm uppercase tracking-[0.4em] font-bold text-on-surface/80">
                {tabs.find(t => t.id === activeTab)?.label}
              </h2>
              <div className="flex items-center gap-2 mt-1">
                <div className="w-1 h-1 rounded-full bg-primary"></div>
                <span className="text-[9px] uppercase tracking-widest text-on-surface/30 font-bold">System Protocol: Active</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-8">
            <div className="hidden xl:flex items-center gap-4 px-4 py-2 rounded-2xl bg-white/5 border border-white/5">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse"></div>
                <span className="text-[10px] uppercase tracking-widest font-bold text-primary">Live</span>
              </div>
              <div className="w-px h-3 bg-white/10"></div>
              <span className="text-[10px] font-mono text-on-surface/60 font-bold">
                {currentTime.toISOString().replace('T', ' ').substring(0, 19)} UTC
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button className="p-2.5 hover:bg-white/5 rounded-xl text-on-surface/60 hover:text-primary transition-all relative group">
                <Bell size={20} />
                <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 bg-error rounded-full ring-2 ring-surface"></span>
              </button>
              <button className="p-2.5 hover:bg-white/5 rounded-xl text-on-surface/60 hover:text-primary transition-all">
                <Search size={20} />
              </button>
              <div className="w-px h-6 bg-white/10 mx-2"></div>
              <button className="p-2.5 hover:bg-white/5 rounded-xl text-on-surface/60 hover:text-primary transition-all">
                <SettingsIcon size={20} />
              </button>
            </div>
          </div>
        </header>

        {/* View Content */}
        <div className="flex-1 overflow-y-auto p-8 no-scrollbar relative z-10">
          <div className="max-w-7xl mx-auto">
            {renderView()}
          </div>
        </div>

        {/* Footer Status Bar */}
        <footer className="h-8 bg-surface-container-lowest border-t border-white/5 flex items-center justify-between px-8 text-[9px] uppercase tracking-[0.2em] font-bold text-on-surface/30">
          <div className="flex gap-6">
            <span className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-primary"></div> API: 12ms</span>
            <span className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-primary"></div> DB: 4ms</span>
            <span className="flex items-center gap-2"><div className="w-1 h-1 rounded-full bg-error"></div> NODE-04: 242ms</span>
          </div>
          <div className="flex gap-6">
            <span>KINETIC ENGINE v4.2.0</span>
            <span className="text-primary/40">© 2026 GAAS INFRASTRUCTURE</span>
          </div>
        </footer>
      </main>

      {/* Mobile Sidebar Overlay */}
      {!isSidebarOpen && (
        <button 
          onClick={() => setIsSidebarOpen(true)}
          className="fixed bottom-8 right-8 lg:hidden w-14 h-14 bg-primary text-on-primary rounded-2xl shadow-2xl flex items-center justify-center neon-glow-primary z-50 animate-bounce"
        >
          <Menu size={28} />
        </button>
      )}
    </div>
  );
}
