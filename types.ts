
import { ThreeElements } from '@react-three/fiber';

declare global {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {
      group: any;
      mesh: any;
      cylinderGeometry: any;
      meshStandardMaterial: any;
      boxGeometry: any;
      coneGeometry: any;
      lineSegments: any;
      edgesGeometry: any;
      lineBasicMaterial: any;
      planeGeometry: any;
      sphereGeometry: any;
      ringGeometry: any;
      meshBasicMaterial: any;
      shaderMaterial: any;
      color: any;
      ambientLight: any;
      directionalLight: any;
      pointLight: any;
      orthographicCamera: any;
      fog: any;
      bufferGeometry: any;
      bufferAttribute: any;
    }
  }
}

export enum ShipType {
  CONTAINER = 'CONTAINER',
  PASSENGER = 'PASSENGER',
  TANKER = 'TANKER',
  BOAT = 'BOAT',
  MILITARY = 'MILITARY',
  POLICE = 'POLICE'
}

export type VtsAction = 'STOP' | 'RESUME' | 'WARNING' | 'RADIO_CHECK' | 'DEPLOY_TUG' | 'ACTIVATE_STEALTH' | 'PRIORITY_OVERRIDE' | 'INSPECT_CARGO' | 'DISPATCH_POLICE' | 'MAKE_WAY' | 'SILENCE';

export interface LogEntry {
  id: string;
  timestamp: Date;
  sender: 'VTS' | 'SHIP';
  shipName: string;
  message: string;
  type: 'info' | 'alert' | 'command';
}

export interface CCTVCamera {
  id: string;
  name: string;
  position: { x: number; y: number; z: number };
  lookAt: { x: number; y: number; z: number };
}

export interface Landmark {
  name: string;
  type: string;
  position: { x: number; y: number; z: number };
  rotation?: number;
  scale?: number;
}

export interface Ship {
  id: string;
  mmsi: string;
  name: string;
  type: ShipType;
  position: { x: number; y: number; z: number };
  geo: { lat: number; lng: number };
  heading: number;
  speed: number;
  flag: string;
  destination: string;
  hasPermission: boolean;
  priority: number;
  cargo?: string;
  size: 'small' | 'medium' | 'large';
  status: 'normal' | 'warning' | 'emergency';
  pathProgress: number;
  direction: 'north' | 'south';
  isStealth?: boolean;
  height: number;
  draft: number;
  isEscorted?: boolean;
  interceptTargetId?: string;
  riskFactor: number;
  laneOffset: number; // Her geminin şerit içindeki kendine has offseti
}

export interface Weather {
  visibility: number;
  windSpeed: number;
  currentSpeed: number;
  seaState: number;
}

export interface Alert {
  id: string;
  severity: 'low' | 'medium' | 'critical';
  message: string;
  timestamp: Date;
  shipId?: string;
}
