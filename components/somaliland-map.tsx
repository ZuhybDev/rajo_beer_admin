// "use client"

// import { useState } from "react"

// interface Region {
//   id: string
//   name: string
//   path: string
//   droughtLevel: "low" | "medium" | "high"
//   population: string
//   waterPoints: number
// }

// interface SomalilandMapProps {
//   onRegionClick?: (region: Region) => void
//   selectedRegion?: string
//   showWaterPoints?: boolean
// }

// const regions: Region[] = [
//   {
//     id: "awdal",
//     name: "Awdal",
//     path: "M 50 80 L 120 60 L 150 100 L 130 140 L 60 130 Z",
//     droughtLevel: "low",
//     population: "673,263",
//     waterPoints: 24,
//   },
//   {
//     id: "maroodi-jeex",
//     name: "Maroodi Jeex",
//     path: "M 120 60 L 200 50 L 220 90 L 200 130 L 150 100 Z",
//     droughtLevel: "low",
//     population: "1,242,003",
//     waterPoints: 35,
//   },
//   {
//     id: "togdheer",
//     name: "Togdheer",
//     path: "M 200 50 L 300 40 L 320 100 L 280 150 L 200 130 L 220 90 Z",
//     droughtLevel: "medium",
//     population: "721,363",
//     waterPoints: 28,
//   },
//   {
//     id: "sahil",
//     name: "Sahil",
//     path: "M 150 100 L 200 130 L 180 170 L 130 140 Z",
//     droughtLevel: "low",
//     population: "102,459",
//     waterPoints: 12,
//   },
//   {
//     id: "sanaag",
//     name: "Sanaag",
//     path: "M 300 40 L 420 30 L 450 80 L 420 140 L 320 100 Z",
//     droughtLevel: "high",
//     population: "544,123",
//     waterPoints: 18,
//   },
//   {
//     id: "sool",
//     name: "Sool",
//     path: "M 280 150 L 320 100 L 420 140 L 400 200 L 300 220 Z",
//     droughtLevel: "medium",
//     population: "327,428",
//     waterPoints: 10,
//   },
// ]

// const waterPoints = [
//   { x: 90, y: 100, name: "Borama Well", status: "operational" },
//   { x: 170, y: 80, name: "Hargeisa Reservoir", status: "operational" },
//   { x: 260, y: 90, name: "Burco Borehole", status: "operational" },
//   { x: 160, y: 140, name: "Berbera Desalination", status: "maintenance" },
//   { x: 370, y: 70, name: "Erigavo Spring", status: "low" },
//   { x: 350, y: 160, name: "Las Anod Well", status: "operational" },
// ]

// export function SomalilandMap({ onRegionClick, selectedRegion, showWaterPoints = true }: SomalilandMapProps) {
//   const [hoveredRegion, setHoveredRegion] = useState<string | null>(null)

//   const getDroughtColor = (level: "low" | "medium" | "high") => {
//     switch (level) {
//       case "low":
//         return "fill-drought-low"
//       case "medium":
//         return "fill-drought-medium"
//       case "high":
//         return "fill-drought-high"
//     }
//   }

//   const getWaterPointColor = (status: string) => {
//     switch (status) {
//       case "operational":
//         return "fill-drought-low"
//       case "maintenance":
//         return "fill-drought-medium"
//       case "low":
//         return "fill-drought-high"
//       default:
//         return "fill-muted"
//     }
//   }

//   return (
//     <div className="relative w-full aspect-[2/1] bg-muted/30 rounded-lg overflow-hidden">
//       <svg viewBox="0 0 500 250" className="w-full h-full">
//         {/* Ocean/background */}
//         <rect x="0" y="0" width="500" height="250" className="fill-primary/5" />

//         {/* Regions */}
//         {regions.map((region) => (
//           <g key={region.id}>
//             <path
//               d={region.path}
//               className={`${getDroughtColor(region.droughtLevel)} stroke-background stroke-2 cursor-pointer transition-opacity ${
//                 hoveredRegion === region.id || selectedRegion === region.id ? "opacity-100" : "opacity-80"
//               } hover:opacity-100`}
//               onMouseEnter={() => setHoveredRegion(region.id)}
//               onMouseLeave={() => setHoveredRegion(null)}
//               onClick={() => onRegionClick?.(region)}
//             />
//             <text
//               x={region.id === "sahil" ? 160 : undefined}
//               y={region.id === "sahil" ? 150 : undefined}
//               className="fill-foreground text-[10px] font-medium pointer-events-none"
//               textAnchor="middle"
//               dominantBaseline="middle"
//             >
//               {region.id !== "sahil" && (
//                 <tspan
//                   x={
//                     region.id === "awdal"
//                       ? 90
//                       : region.id === "maroodi-jeex"
//                         ? 175
//                         : region.id === "togdheer"
//                           ? 255
//                           : region.id === "sanaag"
//                             ? 370
//                             : region.id === "sool"
//                               ? 350
//                               : 0
//                   }
//                   y={
//                     region.id === "awdal"
//                       ? 100
//                       : region.id === "maroodi-jeex"
//                         ? 90
//                         : region.id === "togdheer"
//                           ? 90
//                           : region.id === "sanaag"
//                             ? 80
//                             : region.id === "sool"
//                               ? 175
//                               : 0
//                   }
//                 >
//                   {region.name}
//                 </tspan>
//               )}
//             </text>
//           </g>
//         ))}

//         {/* Water points */}
//         {showWaterPoints &&
//           waterPoints.map((point, i) => (
//             <g key={i}>
//               <circle
//                 cx={point.x}
//                 cy={point.y}
//                 r="6"
//                 className={`${getWaterPointColor(point.status)} stroke-background stroke-2`}
//               />
//               <circle cx={point.x} cy={point.y} r="3" className="fill-background" />
//             </g>
//           ))}

//         {/* Gulf of Aden label */}
//         <text x="250" y="20" className="fill-muted-foreground text-[8px]" textAnchor="middle">
//           Gulf of Aden
//         </text>
//       </svg>

//       {/* Hover tooltip */}
//       {hoveredRegion && (
//         <div className="absolute top-2 right-2 bg-card border border-border rounded-lg p-3 shadow-lg text-sm">
//           <div className="font-semibold">{regions.find((r) => r.id === hoveredRegion)?.name}</div>
//           <div className="text-muted-foreground text-xs mt-1">
//             Pop: {regions.find((r) => r.id === hoveredRegion)?.population}
//           </div>
//           <div className="text-muted-foreground text-xs">
//             Water Points: {regions.find((r) => r.id === hoveredRegion)?.waterPoints}
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }
