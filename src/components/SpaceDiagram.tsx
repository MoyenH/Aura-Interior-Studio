import { motion } from "motion/react";
import { SpaceZone } from "../types";

interface SpaceDiagramProps {
  zones: SpaceZone[];
}

export default function SpaceDiagram({ zones }: SpaceDiagramProps) {
  return (
    <div className="relative w-full aspect-[21/9] bg-bg rounded-[1.5rem] overflow-hidden border border-black/5 shadow-inner">
      <svg viewBox="0 0 100 42.8" className="w-full h-full"> {/* Adjust aspect ratio to 21:9 */}
        <defs>
          <pattern id="grid" width="5" height="5" patternUnits="userSpaceOnUse">
            <path d="M 5 0 L 0 0 0 5" fill="none" stroke="rgba(0,0,0,0.03)" strokeWidth="0.2"/>
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#grid)" />
        
        {zones.map((zone, index) => (
          <motion.g
            key={zone.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05, duration: 0.8 }}
          >
            <rect
              x={zone.x}
              y={zone.y / 2} // Scale Y for wider aspect
              width={zone.width}
              height={zone.height / 2}
              fill={zone.color}
              fillOpacity={0.15}
              stroke={zone.color}
              strokeWidth="0.5"
              rx="1.5"
            />
            <text
              x={zone.x + 1.5}
              y={(zone.y / 2) + 3.5}
              fontSize="2"
              fontWeight="800"
              className="font-display uppercase tracking-[0.1em] fill-text opacity-80"
            >
              {zone.name}
            </text>
            <text
              x={zone.x + 1.5}
              y={(zone.y / 2) + 6.5}
              fontSize="1.5"
              className="font-mono fill-text opacity-30"
            >
              {zone.area} M²
            </text>
          </motion.g>
        ))}
        
        {/* Decorative architectural markers */}
        <line x1="0" y1="0" x2="100" y2="0" stroke="rgba(0,0,0,0.1)" strokeWidth="0.5" strokeDasharray="2,2" />
        <line x1="0" y1="42.8" x2="100" y2="42.8" stroke="rgba(0,0,0,0.1)" strokeWidth="0.5" strokeDasharray="2,2" />
      </svg>
      
      <div className="absolute top-4 left-4 flex gap-2">
         <div className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
         <span className="text-[8px] font-mono font-bold uppercase tracking-widest opacity-30">Live Schematic</span>
      </div>
    </div>
  );
}
