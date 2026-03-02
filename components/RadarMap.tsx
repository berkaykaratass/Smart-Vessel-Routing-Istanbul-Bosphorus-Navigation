import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Ship, ShipType } from '../types';
import { COASTLINE_EUROPE, COASTLINE_ASIA, ISLANDS_COASTLINES, DISTRICTS } from '../constants';
import { Maximize2, Minimize2, ZoomIn, ZoomOut, RefreshCw, Crosshair, Navigation, Target, Layers } from 'lucide-react';
import * as THREE from 'three';

interface RadarMapProps {
  ships: Ship[];
}

// -----------------------------------------------------------------------------
// GEOMETRY & UTILS
// -----------------------------------------------------------------------------
const toSvgPoints = (vectors: THREE.Vector2[]) => {
  return vectors.map(v => `${v.x},${v.y}`).join(' ');
};

// -----------------------------------------------------------------------------
// ENC THEME (ADVANCED LAYERS)
// -----------------------------------------------------------------------------
const ENC_THEME = {
  bg: "#020408",          // Pitch Black (Sea)
  land: "#1e293b",        // Dark Slate (Land) - High Contrast
  coastline: "#0ea5e9",   // Cyan Vector Line

  // Bathymetry (Simulated)
  shallowWater: "#0f4c81", // Dark Teal/Blue Glow

  // Chart Elements
  grid: "rgba(148, 163, 184, 0.1)", // Faint Grid
  measureLines: "rgba(148, 163, 184, 0.3)", // Range Rings
  tss: "rgba(249, 115, 22, 0.5)", // Orange Dashed
  text: "#94a3b8",

  // Symbols
  military: "#3b82f6",    // Blue
  civilian: "#eab308",    // Amber/Yellow
  danger: "#ef4444",      // Red

  // Vectors
  vectorLine: "rgba(255, 255, 255, 0.8)", // Bright Leader Line
  trail: "rgba(255, 255, 255, 0.2)"
};

// -----------------------------------------------------------------------------
// TRAFFIC SEPARATION SCHEME (TSS) LANES
// -----------------------------------------------------------------------------
const TSS_LINES = [
  { x1: 20, y1: 1200, x2: -40, y2: 600 },
  { x1: -40, y1: 600, x2: 0, y2: 200 },
  { x1: 0, y1: 200, x2: 30, y2: -200 },
  { x1: 30, y1: -200, x2: 50, y2: -600 },
  { x1: 50, y1: -600, x2: 80, y2: -1200 }
];

export const RadarMap: React.FC<RadarMapProps> = ({ ships }) => {
  const [expanded, setExpanded] = useState(false);

  // Transform State
  const [transform, setTransform] = useState({ x: 0, y: 0, k: 0.8 });
  const [isDragging, setIsDragging] = useState(false);
  const lastMouse = useRef({ x: 0, y: 0 });

  // Reset transform
  useEffect(() => {
    if (expanded) setTransform({ x: 0, y: 0, k: 1.0 });
  }, [expanded]);

  // Handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!expanded) return;
    setIsDragging(true);
    lastMouse.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !expanded) return;
    const dx = e.clientX - lastMouse.current.x;
    const dy = e.clientY - lastMouse.current.y;
    lastMouse.current = { x: e.clientX, y: e.clientY };
    setTransform(prev => ({ ...prev, x: prev.x + dx, y: prev.y + dy }));
  };

  const handleMouseUp = () => setIsDragging(false);

  const handleWheel = (e: React.WheelEvent) => {
    if (!expanded) return;
    const scaleAmount = -e.deltaY * 0.001;
    const newScale = Math.max(0.5, Math.min(15, transform.k * (1 + scaleAmount)));
    setTransform(prev => ({ ...prev, k: newScale }));
  };

  const zoomIn = () => setTransform(prev => ({ ...prev, k: Math.min(15, prev.k * 1.2) }));
  const zoomOut = () => setTransform(prev => ({ ...prev, k: Math.max(0.5, prev.k / 1.2) }));
  const resetView = () => setTransform({ x: 0, y: 0, k: 1.0 });

  // ---------------------------------------------------------------------------
  // GEOMETRY PREP
  // ---------------------------------------------------------------------------
  const { europePoly, asiaPoly } = useMemo(() => {
    const extendPoly = (pts: THREE.Vector2[], dir: 'left' | 'right') => {
      const p = [...pts];
      const first = p[0];
      const last = p[p.length - 1];
      const x = dir === 'left' ? -100000 : 100000;
      p.push(new THREE.Vector2(x, last.y));
      p.push(new THREE.Vector2(x, first.y));
      return toSvgPoints(p);
    };
    return {
      europePoly: extendPoly(COASTLINE_EUROPE, 'left'),
      asiaPoly: extendPoly(COASTLINE_ASIA, 'right')
    };
  }, []);

  const viewBox = "-800 -1400 1600 2800";

  // Range Rings Config
  const RANGE_RINGS = [500, 1000, 1500, 2000, 2500]; // Meters roughly (units in this coord system)

  return (
    <div
      className={`
        fixed z-40 transition-all duration-300 ease-in-out border border-cyan-900/50 shadow-2xl overflow-hidden font-mono select-none
        ${expanded
          ? 'inset-0 bg-black'
          : 'bottom-4 right-4 w-72 h-72 rounded-full border-4 hover:scale-105 cursor-pointer bg-slate-900 ring-2 ring-cyan-500/20'
        }
      `}
      style={{ backgroundColor: ENC_THEME.bg }}
      onClick={() => !expanded && setExpanded(true)}
    >
      {expanded ? (
        <>
          {/* TOP BAR / HEADER */}
          <div className="absolute top-0 left-0 right-0 h-10 bg-slate-950/90 border-b border-cyan-900/50 flex items-center justify-between px-4 z-20 backdrop-blur-sm">
            <div className="flex items-center gap-2 text-cyan-400 font-bold">
              <Target size={18} />
              ENC RADAR <span className="text-slate-500 text-xs">VECTOR CHART</span>
            </div>
            <div className="flex items-center gap-4 text-xs font-mono text-slate-400">
              <span className="text-cyan-600 font-bold">MODE: NORTH UP</span>
              <span>POS: 41°01.400' N  028°58.200' E</span>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={resetView} className="p-1 hover:text-white text-cyan-500"><RefreshCw size={16} /></button>
              <button onClick={(e) => { e.stopPropagation(); setExpanded(false); }} className="p-1 hover:text-white text-red-500"><Minimize2 size={18} /></button>
            </div>
          </div>

          {/* TOOLBAR & LEGEND */}
          <div className="absolute top-14 right-4 z-20 flex flex-col gap-2 bg-slate-950/80 p-2 rounded border border-cyan-900/30 backdrop-blur">
            <button onClick={zoomIn} className="p-2 hover:bg-cyan-900/30 text-cyan-400 rounded"><ZoomIn size={20} /></button>
            <button onClick={zoomOut} className="p-2 hover:bg-cyan-900/30 text-cyan-400 rounded"><ZoomOut size={20} /></button>
            <div className="h-px bg-cyan-900/50 my-1"></div>
            <div className="text-[9px] text-center text-cyan-700">RANGE</div>
            <div className="text-[10px] text-center text-cyan-500 font-bold">{(5 / transform.k).toFixed(1)} NM</div>
            <div className="h-px bg-cyan-900/50 my-1"></div>
            <div className="flex flex-col gap-1 text-[9px] text-slate-400 opacity-80">
              <div className="flex items-center gap-1"><div className="w-2 h-2 bg-blue-500"></div> MIL</div>
              <div className="flex items-center gap-1"><div className="w-2 h-2 bg-yellow-500"></div> CIV</div>
              <div className="flex items-center gap-1"><div className="w-3 h-0.5 bg-orange-500"></div> TSS</div>
            </div>
          </div>

          {/* MAIN MAP INTERACTION AREA */}
          <div
            className="w-full h-full cursor-crosshair"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onWheel={handleWheel}
          >
            <svg viewBox={viewBox} className="w-full h-full">
              <defs>
                {/* LAT/LON GRID PATTERN */}
                <pattern id="gridEnc" width="500" height="500" patternUnits="userSpaceOnUse">
                  <rect width="500" height="500" fill="none" stroke={ENC_THEME.grid} strokeWidth="1" strokeDasharray="4 4" />
                  <path d="M 250 0 L 250 500 M 0 250 L 500 250" stroke={ENC_THEME.grid} strokeWidth="0.5" />
                </pattern>
                {/* ARROWHEAD MARKER FOR VECTORS */}
                <marker id="arrowHead" markerWidth="10" markerHeight="10" refX="9" refY="3" orient="auto">
                  <path d="M0,0 L0,6 L9,3 z" fill={ENC_THEME.vectorLine} />
                </marker>
              </defs>

              <g transform={`translate(${transform.x}, ${transform.y}) scale(${transform.k})`} style={{ transformOrigin: 'center' }}>

                {/* 1. BACKGROUND GRID (LAT/LON) */}
                <rect x="-50000" y="-50000" width="100000" height="100000" fill="url(#gridEnc)" />

                {/* 2. BATHYMETRY SIMULATION (Depth Contours) */}
                {/* We draw wide strokes behind the land to simulate shallow water */}
                <polygon points={europePoly} fill="none" stroke={ENC_THEME.shallowWater} strokeWidth="60" strokeLinejoin="round" opacity="0.6" />
                <polygon points={asiaPoly} fill="none" stroke={ENC_THEME.shallowWater} strokeWidth="60" strokeLinejoin="round" opacity="0.6" />

                {/* 3. LANDMASSES (Dark Slate - High Contrast against Black Sea) */}
                <polygon points={europePoly} fill={ENC_THEME.land} stroke={ENC_THEME.coastline} strokeWidth="2" strokeLinejoin="round" />
                <polygon points={asiaPoly} fill={ENC_THEME.land} stroke={ENC_THEME.coastline} strokeWidth="2" strokeLinejoin="round" />

                {ISLANDS_COASTLINES.map((island, i) => (
                  <g key={i}>
                    <polygon points={toSvgPoints(island)} fill="none" stroke={ENC_THEME.shallowWater} strokeWidth="40" strokeLinejoin="round" opacity="0.6" />
                    <polygon points={toSvgPoints(island)} fill={ENC_THEME.land} stroke={ENC_THEME.coastline} strokeWidth="2" strokeLinejoin="round" />
                  </g>
                ))}

                {/* 4. RANGE RINGS (Radar Distances) */}
                {RANGE_RINGS.map((r, i) => (
                  <circle key={i} cx="0" cy="0" r={r} fill="none" stroke={ENC_THEME.measureLines} strokeWidth="1" opacity="0.5" />
                ))}

                {/* 5. TSS (Traffic Separation Scheme) */}
                {TSS_LINES.map((line, i) => (
                  <line
                    key={i}
                    x1={line.x1} y1={line.y1}
                    x2={line.x2} y2={line.y2}
                    stroke={ENC_THEME.tss}
                    strokeWidth="3"
                    strokeDasharray="15,15"
                  />
                ))}

                {/* 6. GEOGRAPHIC LABELS */}
                {DISTRICTS.map((d, i) => (
                  <text
                    key={i} x={d.pos.x} y={d.pos.z}
                    fill={ENC_THEME.text}
                    fontSize={50 / transform.k}
                    textAnchor="middle"
                    opacity="0.7"
                    fontWeight="bold"
                    style={{ textShadow: "0 2px 4px rgba(0,0,0,1)" }}
                  >
                    {d.name.toUpperCase()}
                  </text>
                ))}

                {/* 7. SHIPS & VECTORS */}
                {ships.map(ship => {
                  const isMil = ship.type === ShipType.MILITARY || ship.type === ShipType.POLICE;
                  const color = isMil ? ENC_THEME.military : (ship.riskFactor > 0.6 ? ENC_THEME.danger : ENC_THEME.civilian);
                  const k = transform.k;
                  const size = (isMil ? 18 : 14) / k;

                  // VECTOR LENGTH = Speed * Factor
                  // 12 knots -> ~200 units length
                  const vecLen = (ship.speed * 25) / k;

                  return (
                    <g key={ship.id} transform={`translate(${ship.position.x}, ${ship.position.z})`}>
                      {/* History Trail */}
                      <circle cx={0} cy={size * 3} r={2 / k} fill={color} opacity="0.4" transform={`rotate(${ship.heading})`} />
                      <circle cx={0} cy={size * 6} r={2 / k} fill={color} opacity="0.2" transform={`rotate(${ship.heading})`} />

                      {/* LEADER LINE (Velocity Vector) - PROMINENT */}
                      <line
                        x1="0" y1="0"
                        x2={0} y2={-vecLen}
                        stroke={color}
                        strokeWidth={2 / k}
                        transform={`rotate(${ship.heading})`}
                        markerEnd=""
                      />
                      {/* Vector End Tick */}
                      {ship.speed > 1 && (
                        <line
                          x1="-4" y1={-vecLen}
                          x2="4" y2={-vecLen}
                          stroke={color}
                          strokeWidth={2 / k}
                          transform={`rotate(${ship.heading})`}
                        />
                      )}

                      {/* Ship Symbol */}
                      <g transform={`rotate(${ship.heading})`}>
                        {isMil ? (
                          // Mil: Hollow Box
                          <rect x={-size / 2} y={-size / 2} width={size} height={size} fill="black" stroke={color} strokeWidth={2 / k} />
                        ) : (
                          // Civ: Filled Triangle
                          <path d={`M 0 ${-size} L ${size / 1.5} ${size} L ${-size / 1.5} ${size} Z`} fill={color} stroke="none" />
                        )}
                      </g>

                      {/* Data Label */}
                      <g transform={`translate(${20 / k}, ${-20 / k})`}>
                        <text fontSize={12 / k} fill={color} fontWeight="bold" fontFamily="monospace" style={{ textShadow: "1px 1px 2px black" }}>
                          {ship.name}
                        </text>
                        {transform.k > 0.8 && (
                          <text y={14 / k} fontSize={10 / k} fill="#94a3b8" fontFamily="monospace" style={{ textShadow: "1px 1px 2px black" }}>
                            {ship.speed.toFixed(1)}kn / {ship.heading.toFixed(0)}°
                          </text>
                        )}
                      </g>
                    </g>
                  );
                })}
              </g>
            </svg>
          </div>
        </>
      ) : (
        // MINIMIZED
        <>
          <div className="absolute top-4 left-4 z-20 flex items-center gap-2 text-cyan-400 font-bold font-mono text-sm bg-slate-950/80 px-2 rounded backdrop-blur border border-cyan-900/50">
            <Navigation size={14} className="animate-pulse" /> RADAR LIVE
          </div>
          <div className="absolute top-4 right-4 z-20 text-slate-500 hover:text-white"><Maximize2 size={18} /></div>

          <div className="absolute inset-0 pointer-events-none z-0 rounded-full overflow-hidden">
            <div className="absolute inset-0 border-t border-cyan-500/50 opacity-50 animate-[spin_4s_linear_infinite] origin-center shadow-[0_0_20px_rgba(14,165,233,0.3)]"></div>
          </div>

          <svg viewBox="-800 -1400 1600 2800" className="w-full h-full rounded-full bg-slate-950">
            <g>
              <polygon points={europePoly} fill={ENC_THEME.land} stroke={ENC_THEME.grid} strokeWidth="10" />
              <polygon points={asiaPoly} fill={ENC_THEME.land} stroke={ENC_THEME.grid} strokeWidth="10" />
              {ships.map(ship => (
                <circle key={ship.id} cx={ship.position.x} cy={ship.position.z} r="40" fill={ship.type === ShipType.MILITARY ? ENC_THEME.military : ENC_THEME.civilian} />
              ))}
            </g>
          </svg>
        </>
      )}
    </div>
  );
};