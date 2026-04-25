import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  LayoutDashboard, 
  Map as MapIcon, 
  Layers, 
  Palette, 
  Compass, 
  ExternalLink,
  Search,
  Plus,
  ArrowRight,
  TrendingUp,
  Box,
  PieChart as PieIcon
} from "lucide-react";
import { INITIAL_PROJECTS } from "./constants";
import { DesignProject } from "./types";
import SpaceDiagram from "./components/SpaceDiagram";
import MaterialChart from "./components/MaterialChart";
import GeminiInspiration from "./components/GeminiInspiration";
import { cn } from "./lib/utils";
import { BarChart, Bar, XAxis, YAxis, Tooltip as RechartsTooltip, ResponsiveContainer } from "recharts";

export default function App() {
  const [selectedProject, setSelectedProject] = useState<DesignProject>(INITIAL_PROJECTS[0]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen bg-bg text-text selection:bg-orange-100 overflow-hidden">
      {/* Sidebar */}
      <aside 
        className={cn(
          "bg-white border-r border-border transition-all duration-500 ease-in-out flex flex-col z-20",
          isSidebarOpen ? "w-72" : "w-16"
        )}
      >
        <div className="p-6 flex items-center gap-3 border-b border-border h-20 shrink-0">
          <div className="w-8 h-8 bg-text rounded-full flex items-center justify-center text-white shrink-0">
            <Compass size={18} />
          </div>
          {isSidebarOpen && (
            <div className="flex flex-col">
              <span className="font-display font-black text-xs uppercase tracking-[0.3em]">AURA STUDIO</span>
              <span className="text-[9px] font-mono opacity-50 uppercase tracking-tighter">Visual Insight v.1</span>
            </div>
          )}
        </div>

        <div className="flex-1 overflow-y-auto px-4 py-8 space-y-8 scrollbar-hide">
          <nav className="space-y-1">
            {[
              { icon: LayoutDashboard, label: "Overview", active: true },
              { icon: MapIcon, label: "Systems", active: false },
              { icon: Layers, label: "Materials", active: false },
            ].map((item) => (
              <button
                key={item.label}
                className={cn(
                  "w-full flex items-center gap-4 px-3 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-widest transition-all",
                  item.active ? "bg-text text-white shadow-lg shadow-black/10" : "text-gray-400 hover:text-text hover:bg-muted"
                )}
              >
                <item.icon size={16} />
                {isSidebarOpen && <span>{item.label}</span>}
              </button>
            ))}
          </nav>

          <div>
            {isSidebarOpen && (
              <h3 className="px-3 label-caps mb-4">Current Projects</h3>
            )}
            <div className="space-y-2">
              {INITIAL_PROJECTS.map((project) => (
                <button
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className={cn(
                    "w-full text-left p-3 rounded-2xl transition-all group border",
                    selectedProject.id === project.id 
                      ? "bg-muted border-black/10" 
                      : "border-transparent hover:bg-muted/50"
                  )}
                >
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "w-1 h-8 rounded-full transition-all",
                      selectedProject.id === project.id ? "bg-accent" : "bg-border group-hover:bg-gray-300"
                    )} />
                    {isSidebarOpen && (
                      <div className="overflow-hidden">
                        <div className="text-xs font-bold truncate uppercase tracking-tight">{project.title}</div>
                        <div className="text-[9px] font-mono opacity-40 truncate uppercase">{project.subtitle}</div>
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-border">
           <button className="w-full flex items-center justify-center gap-2 py-3 rounded-full bg-text text-white text-[10px] font-bold uppercase tracking-widest hover:bg-neutral-800 transition-colors">
             <Plus size={14} />
             {isSidebarOpen && <span>New Venture</span>}
           </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-6 md:p-10 space-y-10 scroll-smooth">
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <h1 className="text-2xl font-black uppercase tracking-tight">Interior Insight</h1>
              <span className="px-2 py-0.5 bg-black text-white rounded-full text-[8px] font-mono tracking-tighter">PRJ_v1.0</span>
            </div>
            <p className="label-caps !text-gray-500">Project: {selectedProject.title} &mdash; {selectedProject.subtitle}</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
              <input 
                type="text" 
                placeholder="PROJECTION SEARCH"
                className="pl-9 pr-4 py-2 border border-border bg-white rounded-full text-[10px] font-bold tracking-widest focus:outline-none focus:border-black w-48 focus:w-64 transition-all"
              />
            </div>
            <button className="px-5 py-2 border border-black rounded-full text-[10px] font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all">
              Export Proposal
            </button>
          </div>
        </header>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-[auto_auto_auto] gap-6">
          {/* Main Visual Representation */}
          <motion.div 
            key={selectedProject.id + "-hero"}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:col-span-2 md:row-span-2 bento-card-muted flex flex-col justify-between"
          >
            <div className="flex justify-between items-start">
              <span className="text-[10px] font-bold bg-white px-3 py-1.5 rounded-full border border-border uppercase tracking-widest">Projection A-01</span>
              <span className="text-[10px] font-mono opacity-40 uppercase">45.2427° N, 12.2829° E</span>
            </div>
            
            <div className="grow py-8 flex flex-col gap-6">
              <div className="aspect-video rounded-[1.5rem] overflow-hidden border border-black/5 shadow-inner">
                <img 
                  src={selectedProject.imageUrl} 
                  alt={selectedProject.title}
                  className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <h2 className="text-4xl font-serif italic mb-2">{selectedProject.title}</h2>
                <p className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.3em]">{selectedProject.description.split('.')[0]}.</p>
              </div>
            </div>
          </motion.div>

          {/* Space Breakdown */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="md:col-span-1 bento-card flex flex-col"
          >
            <p className="label-caps mb-6">Space Utility</p>
            <div className="flex-1 flex flex-col items-center justify-center p-4">
               <div className="relative w-32 h-32 rounded-full border-[14px] border-text flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full border-[14px] border-transparent border-t-accent -rotate-45"></div>
                  <span className="text-2xl font-black">64%</span>
               </div>
               <div className="mt-8 grid grid-cols-2 gap-4 w-full text-[9px] font-bold uppercase tracking-widest">
                  <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-text"></div> Living</div>
                  <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-accent"></div> Transit</div>
               </div>
            </div>
          </motion.div>

          {/* Timeline / Status */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="md:col-span-1 bento-card-dark flex flex-col justify-between"
          >
            <p className="text-[10px] font-bold uppercase tracking-widest opacity-40">Development Cycle</p>
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <span className="text-xs font-bold uppercase tracking-widest">Phase 2: Sourcing</span>
                <span className="text-xl font-display font-black leading-none">80%</span>
              </div>
              <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                <div className="bg-accent h-full w-[80%] rounded-full shadow-[0_0_12px_rgba(242,125,38,0.5)]"></div>
              </div>
            </div>
            <p className="text-[10px] font-medium leading-relaxed opacity-60 uppercase tracking-tighter">Next milestone: Material Integration. Estimated finalization Nov '24.</p>
          </motion.div>

          {/* Material Palette */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="md:col-span-2 bento-card"
          >
            <div className="flex justify-between items-center mb-8">
              <p className="label-caps">Material Palette</p>
              <button className="text-[9px] font-bold uppercase tracking-widest underline decoration-accent/40 underline-offset-4 hover:text-accent transition-colors">Catalog Analysis</button>
            </div>
            <div className="grid grid-cols-4 gap-6">
              {selectedProject.materials.map((mat, i) => (
                <div key={i} className="flex flex-col gap-3 group">
                  <div 
                    className="aspect-square rounded-2xl transition-transform group-hover:scale-105 border border-black/10" 
                    style={{ backgroundColor: mat.color }}
                  />
                  <div className="text-[9px] font-black uppercase tracking-widest leading-none truncate">{mat.name}</div>
                  <div className="text-[8px] font-mono opacity-40">{mat.value}% Concentration</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* AI Curator Section */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="md:col-span-2 bento-card overflow-hidden"
          >
            <GeminiInspiration projectTitle={selectedProject.title} />
          </motion.div>

          {/* Schematic Diagram */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="md:col-span-4 bento-card md:flex gap-8 items-stretch"
          >
            <div className="md:w-1/4 border-b md:border-b-0 md:border-r border-border pb-6 md:pb-0 md:pr-8 flex flex-col justify-between">
              <p className="label-caps">Diagram D-04</p>
              <div>
                <h3 className="font-black text-xl leading-tight uppercase mb-4">Spatial Flow & Circulation</h3>
                <p className="text-[11px] font-medium text-gray-500 uppercase leading-snug">Mathematical breakdown of primary traffic lanes and clearance zones.</p>
              </div>
              <button className="mt-6 flex items-center gap-2 label-caps !text-accent hover:!text-text transition-colors">
                Layer Controls <ArrowRight size={10} />
              </button>
            </div>
            <div className="flex-1 pt-6 md:pt-0">
               <SpaceDiagram zones={selectedProject.zones} />
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <footer className="pt-10 pb-6 border-t border-border flex flex-col md:flex-row justify-between items-center gap-6 opacity-30">
          <div className="text-[10px] font-black uppercase tracking-[0.4em]">Integrated Archive 2026 &copy;</div>
          <div className="flex gap-10">
            <span className="text-[10px] font-bold uppercase tracking-widest cursor-pointer hover:opacity-100">Protocols</span>
            <span className="text-[10px] font-bold uppercase tracking-widest cursor-pointer hover:opacity-100">Privacy</span>
            <span className="text-[10px] font-bold uppercase tracking-widest cursor-pointer hover:opacity-100">Metadata</span>
          </div>
        </footer>
      </main>

      {/* Floating Controls */}
      <div className="fixed bottom-10 right-10 flex flex-col gap-4 z-50">
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="w-12 h-12 bg-white border border-border text-text rounded-full shadow-2xl flex items-center justify-center hover:bg-bg transition-all active:scale-95"
        >
          <ArrowRight className={cn("transition-transform duration-500", isSidebarOpen ? "rotate-180" : "rotate-0")} size={20} />
        </button>
      </div>
    </div>
  );
}
