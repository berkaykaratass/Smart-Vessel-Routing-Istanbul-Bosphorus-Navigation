
import React, { useEffect, useState, useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment } from '@react-three/drei';
import { Ship, Alert, VtsAction, LogEntry, CCTVCamera } from './types';
import { generateRandomShip, updateShipPositionsRaw, generateAlerts, applyShipAction } from './services/simulationService';
import { Terrain3D } from './components/Terrain3D';
import { Ship3D } from './components/Ship3D';
import { ControlPanel, DetailPanel } from './components/Panels';
import { RadarMap } from './components/RadarMap';
import { COLORS } from './constants';
import { Video } from 'lucide-react';
import * as THREE from 'three';

const SimulationController: React.FC<{
  shipsRef: React.MutableRefObject<Ship[]>,
  setUiShips: (ships: Ship[]) => void,
  setUiAlerts: React.Dispatch<React.SetStateAction<Alert[]>>
}> = ({ shipsRef, setUiShips, setUiAlerts }) => {

  const tickCounter = useRef(0);

  useFrame((state, delta) => {
    updateShipPositionsRaw(shipsRef.current, delta);

    // Maintain ship count - Spawning reduced for better traffic flow
    if (Math.random() > 0.99 && shipsRef.current.length < 25) {
      shipsRef.current.push(generateRandomShip(undefined, shipsRef.current));
    }

    tickCounter.current++;
    if (tickCounter.current % 5 === 0) {
      setUiShips([...shipsRef.current]);
    }

    if (tickCounter.current % 120 === 0) {
      const newAlerts = generateAlerts(shipsRef.current);
      if (newAlerts.length > 0) {
        setUiAlerts(prev => [...newAlerts, ...prev].slice(0, 5));
      }
    }
  });

  return null;
};

const KeyboardNavigation = ({ controlsRef, isActive }: { controlsRef: React.RefObject<any>, isActive: boolean }) => {
  const { camera } = useThree();
  const keys = useRef({ w: false, a: false, s: false, d: false, ArrowUp: false, ArrowDown: false, ArrowLeft: false, ArrowRight: false });

  useEffect(() => {
    const handleDown = (e: KeyboardEvent) => { keys.current[e.key as keyof typeof keys.current] = true; };
    const handleUp = (e: KeyboardEvent) => { keys.current[e.key as keyof typeof keys.current] = false; };
    window.addEventListener('keydown', handleDown);
    window.addEventListener('keyup', handleUp);
    return () => {
      window.removeEventListener('keydown', handleDown);
      window.removeEventListener('keyup', handleUp);
    };
  }, []);

  useFrame(() => {
    if (isActive && controlsRef.current) {
      const step = 10;
      const target = controlsRef.current.target;
      const cam = camera;
      let moveX = 0;
      let moveZ = 0;
      if (keys.current.w || keys.current.ArrowUp) moveZ -= step;
      if (keys.current.s || keys.current.ArrowDown) moveZ += step;
      if (keys.current.a || keys.current.ArrowLeft) moveX -= step;
      if (keys.current.d || keys.current.ArrowRight) moveX += step;
      if (moveX !== 0 || moveZ !== 0) {
        target.x += moveX;
        target.z += moveZ;
        cam.position.x += moveX;
        cam.position.z += moveZ;
        controlsRef.current.update();
      }
    }
  });
  return null;
};

const App: React.FC = () => {
  const shipsRef = useRef<Ship[]>([]);
  const [uiShips, setUiShips] = useState<Ship[]>([]);
  const [alerts, setAlerts] = useState<Alert[]>([]);
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [selectedShipId, setSelectedShipId] = useState<string | null>(null);
  const [activeCamera, setActiveCamera] = useState<CCTVCamera | null>(null);
  const controlsRef = useRef<any>(null);
  const cameraRef = useRef<any>(null);

  useEffect(() => {
    // REDUCED INITIAL COUNT: 20 ships for the entire strait is more realistic for this map scale
    const initialCount = 20;
    const ships: Ship[] = [];
    for (let i = 0; i < initialCount; i++) {
      ships.push(generateRandomShip(i / initialCount));
    }
    shipsRef.current = ships;
    setUiShips([...shipsRef.current]);
  }, []);

  const selectedShip = useMemo(() =>
    uiShips.find(s => s.id === selectedShipId) || null
    , [uiShips, selectedShipId]);

  const handleVtsAction = (shipId: string, action: VtsAction) => {
    const shipIndex = shipsRef.current.findIndex(s => s.id === shipId);
    if (shipIndex === -1) return;

    const ship = shipsRef.current[shipIndex];
    const systemResponse = applyShipAction(ship, action, shipsRef.current);

    const newLogId = Math.random().toString(36).substr(2, 9);
    const vtsLog: LogEntry = {
      id: newLogId + '_vts',
      timestamp: new Date(),
      sender: 'VTS',
      shipName: ship.name,
      message: `${action} COMMAND SENT: ${systemResponse}`,
      type: action === 'STOP' || action === 'WARNING' ? 'alert' : 'command'
    };
    setLogs(prev => [vtsLog, ...prev]);

    const delay = 1200 + Math.random() * 1000;
    setTimeout(() => {
      let shipResponse = "";
      switch (action) {
        case 'RADIO_CHECK': shipResponse = "VTS Control, reading you 5/5."; break;
        case 'STOP': shipResponse = "Copy VTS, emergency stop initiated."; break;
        case 'RESUME': shipResponse = "Resuming original speed."; break;
        case 'WARNING': shipResponse = "Warning acknowledged, adjusting course."; break;
        case 'MAKE_WAY': shipResponse = "Copy VTS, moving to clear the channel."; break;
        case 'SILENCE': shipResponse = "All stations, silence is now active."; break;
        default: shipResponse = "Message acknowledged.";
      }
      const shipLog: LogEntry = {
        id: newLogId + '_ship',
        timestamp: new Date(),
        sender: 'SHIP',
        shipName: ship.name,
        message: shipResponse,
        type: 'info'
      };
      setLogs(prev => [shipLog, ...prev]);
    }, delay);

    setUiShips([...shipsRef.current]);
  };

  const handleCameraSelect = (cam: CCTVCamera) => {
    setActiveCamera(cam);
    if (controlsRef.current) {
      controlsRef.current.object.position.set(cam.position.x, cam.position.y, cam.position.z);
      controlsRef.current.target.set(cam.lookAt.x, cam.lookAt.y, cam.lookAt.z);
      controlsRef.current.update();
    }
  };

  const exitCameraMode = () => {
    setActiveCamera(null);
    if (controlsRef.current) {
      controlsRef.current.object.position.set(200, 600, 400);
      controlsRef.current.target.set(0, 0, 0);
      controlsRef.current.update();
    }
  };

  return (
    <div className="w-full h-screen relative bg-slate-50 overflow-hidden select-none">
      <div className="absolute inset-0 z-0">
        <Canvas shadows dpr={[1, 1.5]} gl={{ antialias: true }}>
          <color attach="background" args={['#f0f9ff']} />
          <PerspectiveCamera makeDefault ref={cameraRef} position={[200, 600, 400]} fov={45} />
          <ambientLight intensity={1.2} />
          <directionalLight position={[300, 800, 200]} intensity={2.0} castShadow shadow-bias={-0.0001}>
            <orthographicCamera attach="shadow-camera" args={[-1500, 1500, 1500, -1500]} />
          </directionalLight>
          <fog attach="fog" args={['#f0f9ff', 800, 4000]} />
          <group position={[0, -2, 0]}>
            <Terrain3D onCameraSelect={handleCameraSelect} />
            {uiShips.map(ship => (
              <Ship3D
                key={ship.id}
                ship={ship}
                selected={selectedShipId === ship.id}
                onSelect={setSelectedShipId}
              />
            ))}
          </group>
          <SimulationController shipsRef={shipsRef} setUiShips={setUiShips} setUiAlerts={setAlerts} />
          <KeyboardNavigation controlsRef={controlsRef} isActive={!activeCamera} />
          <OrbitControls
            ref={controlsRef}
            makeDefault
            enablePan={!activeCamera}
            enableZoom={!activeCamera}
            enableRotate={true}
            maxPolarAngle={Math.PI / 2 - 0.05}
            minDistance={20}
            maxDistance={3000}
            target={[0, 0, 0]}
          />
        </Canvas>
      </div>

      <ControlPanel ships={uiShips} alerts={alerts} logs={logs} selectedId={selectedShipId} onSelect={setSelectedShipId} />
      <DetailPanel ship={selectedShip} onClose={() => setSelectedShipId(null)} onAction={handleVtsAction} />
      <RadarMap ships={uiShips} />

      {activeCamera && (
        <div className="absolute top-0 left-0 right-0 h-full pointer-events-none z-40 flex items-start justify-center pt-8">
          <div className="bg-red-900/80 text-white px-6 py-2 rounded border border-red-500 backdrop-blur-md shadow-2xl flex flex-col items-center pointer-events-auto">
            <div className="text-xl font-bold">{activeCamera.name}</div>
            <button onClick={exitCameraMode} className="mt-3 px-4 py-1 bg-slate-800 hover:bg-slate-700 rounded text-xs font-bold transition-colors border border-slate-600">EXIT CAMERA</button>
          </div>
          <div className="absolute top-4 right-4 text-red-500 font-mono text-sm font-bold animate-pulse">REC ●</div>
        </div>
      )}
    </div>
  );
};

export default App;
