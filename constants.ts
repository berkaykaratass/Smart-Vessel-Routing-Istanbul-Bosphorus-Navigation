import { ShipType, Landmark, CCTVCamera } from './types';
import * as THREE from 'three';

// --- VISUAL THEME (DAYLIGHT ARCHITECTURAL STYLE - DARK EARTH) ---
export const COLORS = {
  water: '#0ea5e9',       // Vivid Bright Blue (Surface)
  waterDeep: '#0284c7',   // Darker Blue Depth
  seaBed: '#0c4a6e',      // Deep Navy (Underneath water)

  // Biome Colors (Dark Earth Tones)
  land: '#44403c',        // Dark Earth Grey
  landCoast: '#292524',   // Darker Sand/Rock for coast
  landForest: '#16a34a',  // Natural Forest Green
  concrete: '#64748b',    // Concrete Grey for terminals

  // Buildings (Softened Whites)
  buildingResidential: '#f1f5f9', // Off-White Concrete
  buildingCommercial: '#cbd5e1',  // Light Steel/Glass

  text: '#0f172a',        // Dark text for contrast
  accent: '#f59e0b',      // Orange/Amber
  danger: '#ef4444',
  bridge: '#94a3b8',      // Structural grey
  road: '#475569',
  tree: '#15803d'         // Darker Tree Green
};

export const SHIP_CONFIG: Record<ShipType, { color: string; length: number; width: number; height: number }> = {
  [ShipType.CONTAINER]: { color: '#0284c7', length: 18, width: 4.5, height: 25 },
  [ShipType.PASSENGER]: { color: '#f59e0b', length: 12, width: 3, height: 15 },
  [ShipType.TANKER]: { color: '#dc2626', length: 22, width: 5.5, height: 18 },
  [ShipType.BOAT]: { color: '#475569', length: 5, width: 2, height: 4 },
  [ShipType.MILITARY]: { color: '#4c1d95', length: 16, width: 3, height: 12 },
  [ShipType.POLICE]: { color: '#1e3a8a', length: 8, width: 2.5, height: 6 }
};

// --- GEOGRAPHICAL DATA ---
export const GEO_SCALE = 1;

// Zones where buildings/trees should NOT spawn (Concrete Terminals)
export const TERMINAL_ZONES = [
  { name: 'Haydarpasa', minX: 360, maxX: 440, minZ: 550, maxZ: 650 },
  { name: 'Kadikoy', minX: 370, maxX: 430, minZ: 680, maxZ: 750 },
  { name: 'Yenikapi', minX: -450, maxX: -390, minZ: 700, maxZ: 800 },
  { name: 'Sarayburnu', minX: -410, maxX: -380, minZ: 600, maxZ: 660 },
  { name: 'Galataport', minX: -390, maxX: -340, minZ: 450, maxZ: 550 },
  { name: 'Besiktas', minX: -340, maxX: -300, minZ: 300, maxZ: 380 },
  { name: 'Uskudar', minX: 370, maxX: 400, minZ: 400, maxZ: 480 },
  { name: 'Kabatas', minX: -350, maxX: -320, minZ: 380, maxZ: 440 },
];

// AIR DRAFT ZONES (Coordinate ranges where bridges exist)
export const BRIDGE_ZONES = [
  { name: "15 July Bridge", zMin: 300, zMax: 340, limit: 64 },
  { name: "FSM Bridge", zMin: -170, zMax: -130, limit: 64 },
  { name: "YSS Bridge", zMin: -970, zMax: -930, limit: 70 },
];

export const REAL_LANDMARKS: Landmark[] = [
  { name: "Kız Kulesi", type: 'TOWER', position: { x: 200, y: 0, z: 520 }, rotation: 0, scale: 0.5 },
  { name: "Galata Kulesi", type: 'TOWER', position: { x: -380, y: 30, z: 500 }, rotation: 0, scale: 0.6 },
  { name: "Haydarpaşa Garı", type: 'STATION', position: { x: 390, y: 2, z: 620 }, rotation: -Math.PI / 2, scale: 0.6 },
  { name: "Dolmabahçe Sarayı", type: 'PALACE', position: { x: -330, y: 2, z: 400 }, rotation: Math.PI / 6, scale: 0.5 },
  { name: "Ortaköy Camii", type: 'MOSQUE', position: { x: -310, y: 2, z: 340 }, rotation: Math.PI / 4, scale: 0.5 },
];

// CCTV LOCATIONS
export const CCTV_CAMERAS: CCTVCamera[] = [
  { id: 'cam-maiden', name: 'Kız Kulesi Cam', position: { x: 200, y: 30, z: 520 }, lookAt: { x: -300, y: 0, z: 300 } },
  { id: 'cam-15july', name: '15 July Bridge Cam', position: { x: -305, y: 70, z: 320 }, lookAt: { x: 0, y: 0, z: 320 } },
  { id: 'cam-fsm', name: 'FSM Bridge Cam', position: { x: 300, y: 70, z: -150 }, lookAt: { x: 0, y: 0, z: -150 } },
  { id: 'cam-yss', name: 'YSS Bridge Cam', position: { x: 380, y: 100, z: -950 }, lookAt: { x: 0, y: 0, z: -950 } },
  { id: 'cam-blacksea', name: 'Black Sea Exit', position: { x: 370, y: 60, z: -950 }, lookAt: { x: 0, y: 0, z: -1200 } }
];

export const BRIDGES = [
  {
    id: "bogazici",
    name: "15 Temmuz Şehitler Köprüsü",
    start: { lat: 0, lon: 0 },
    end: { lat: 0, lon: 0 },
    p1: { x: -310, z: 320 },
    p2: { x: 340, z: 320 },
    width: 25,
    height: 64
  },
  {
    id: "fatin",
    name: "Fatih Sultan Mehmet Köprüsü",
    start: { lat: 0, lon: 0 },
    end: { lat: 0, lon: 0 },
    p1: { x: -300, z: -150 },
    p2: { x: 300, z: -150 },
    width: 30,
    height: 64
  },
  {
    id: "yss",
    name: "Yavuz Sultan Selim Köprüsü",
    start: { lat: 0, lon: 0 },
    end: { lat: 0, lon: 0 },
    p1: { x: -320, z: -950 },
    p2: { x: 380, z: -950 },
    width: 45,
    height: 85
  }
];


export const BOSPHORUS_PATH_POINTS = [
  new THREE.Vector3(-80, 0, 800),
  new THREE.Vector3(-60, 0, 600),
  new THREE.Vector3(-30, 0, 450),
  new THREE.Vector3(20, 0, 300),    // Near 1st Bridge
  new THREE.Vector3(60, 0, 100),
  new THREE.Vector3(40, 0, -100),   // Near 2nd Bridge
  new THREE.Vector3(20, 0, -300),
  new THREE.Vector3(40, 0, -600),
  new THREE.Vector3(70, 0, -900),   // Near 3rd Bridge
  new THREE.Vector3(100, 0, -1200), // Black Sea Exit
];

// WIDENED COASTLINES: Extended North/South bounds to -1200 / +900
export const COASTLINE_EUROPE = [
  new THREE.Vector2(-650, 900),
  new THREE.Vector2(-410, 750),  // Yenikapi
  new THREE.Vector2(-390, 650),  // Sarayburnu
  new THREE.Vector2(-430, 600),  // Golden Horn Start
  new THREE.Vector2(-450, 580),
  new THREE.Vector2(-470, 550),
  new THREE.Vector2(-470, 500),  // Golden Horn End
  new THREE.Vector2(-400, 520),  // Karakoy
  new THREE.Vector2(-380, 500),
  new THREE.Vector2(-380, 450),
  new THREE.Vector2(-360, 420),
  new THREE.Vector2(-350, 380),
  new THREE.Vector2(-345, 360),
  new THREE.Vector2(-335, 360),
  new THREE.Vector2(-335, 350),
  new THREE.Vector2(-340, 320),
  new THREE.Vector2(-325, 280),
  new THREE.Vector2(-310, 280),
  new THREE.Vector2(-310, 260),
  new THREE.Vector2(-320, 240),
  new THREE.Vector2(-305, 180),  // Ortakoy
  new THREE.Vector2(-290, 100),   // Kurucesme
  new THREE.Vector2(-280, 0),     // Bebek
  new THREE.Vector2(-295, -100),
  new THREE.Vector2(-280, -200),
  new THREE.Vector2(-290, -300),     // Baltalimani
  new THREE.Vector2(-300, -500),  // Istinye
  new THREE.Vector2(-280, -700),  // Sariyer
  new THREE.Vector2(-270, -950),  // Rumeli Feneri
  new THREE.Vector2(-450, -1200),
  new THREE.Vector2(-650, -1200)
];

export const COASTLINE_ASIA = [
  new THREE.Vector2(650, 900),
  new THREE.Vector2(410, 750),
  new THREE.Vector2(410, 700),   // Kadikoy
  new THREE.Vector2(390, 680),
  new THREE.Vector2(390, 660),
  new THREE.Vector2(400, 640),
  new THREE.Vector2(380, 620),   // Haydarpasa
  new THREE.Vector2(360, 580),
  new THREE.Vector2(380, 550),
  new THREE.Vector2(400, 500),
  new THREE.Vector2(390, 450),   // Uskudar South
  new THREE.Vector2(370, 400),   // Uskudar
  new THREE.Vector2(380, 350),   // Pasalimani
  new THREE.Vector2(350, 280),   // Kuzguncuk
  new THREE.Vector2(350, 200),   // Beylerbeyi
  new THREE.Vector2(360, 100),   // Cengelkoy
  new THREE.Vector2(340, 0),    // Kuleli
  new THREE.Vector2(310, -150),     // Anadolu Hisari
  new THREE.Vector2(330, -350),  // Kanlica
  new THREE.Vector2(350, -600),  // Beykoz
  new THREE.Vector2(370, -950),  // Poyrazkoy
  new THREE.Vector2(650, -1200)
];

// PRINCES' ISLANDS (ADALAR) - Shifted East
export const ISLANDS_COASTLINES = [
  // Kınalıada
  [
    new THREE.Vector2(580, 780),
    new THREE.Vector2(570, 770),
    new THREE.Vector2(570, 760),
    new THREE.Vector2(580, 750),
    new THREE.Vector2(590, 760),
    new THREE.Vector2(595, 775),
  ],
  // Burgazada
  [
    new THREE.Vector2(620, 800),
    new THREE.Vector2(605, 790),
    new THREE.Vector2(605, 775),
    new THREE.Vector2(615, 770),
    new THREE.Vector2(630, 780),
    new THREE.Vector2(630, 795),
  ],
  // Heybeliada
  [
    new THREE.Vector2(660, 810),
    new THREE.Vector2(640, 805),
    new THREE.Vector2(635, 790),
    new THREE.Vector2(645, 780),
    new THREE.Vector2(665, 785),
    new THREE.Vector2(670, 800),
  ],
  // Büyükada
  [
    new THREE.Vector2(710, 840),
    new THREE.Vector2(690, 830),
    new THREE.Vector2(680, 810),
    new THREE.Vector2(680, 790),
    new THREE.Vector2(690, 780),
    new THREE.Vector2(710, 785),
    new THREE.Vector2(720, 800),
    new THREE.Vector2(725, 820),
    new THREE.Vector2(720, 835),
  ],
  // Sedef Adası
  [
    new THREE.Vector2(740, 820),
    new THREE.Vector2(730, 815),
    new THREE.Vector2(730, 805),
    new THREE.Vector2(740, 800),
    new THREE.Vector2(750, 810),
  ]
];

export const DISTRICTS = [
  { name: "KADIKÖY", pos: { x: 450, z: 700 } }, // Shifted
  { name: "ÜSKÜDAR", pos: { x: 410, z: 400 } }, // Shifted
  { name: "BEYKOZ", pos: { x: 380, z: -600 } }, // Shifted
  { name: "TARİHİ YARIMADA", pos: { x: -450, z: 650 } }, // Shifted
  { name: "BEŞİKTAŞ", pos: { x: -350, z: 320 } }, // Shifted
  { name: "ORTAKÖY", pos: { x: -340, z: 220 } }, // Shifted
  { name: "SARIYER", pos: { x: -300, z: -700 } }, // Shifted
  { name: "ADALAR", pos: { x: 660, z: 810 } }, // Shifted
];

// HELPER for SVG conversion
export const toSvgPolygon = (vectors: THREE.Vector2[]) => {
  return vectors.map(v => `${v.x},${v.y}`).join(' ');
};