
import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Html, Trail } from '@react-three/drei';
import * as THREE from 'three';
import { Ship, ShipType } from '../types';
import { COLORS } from '../constants';

interface Ship3DProps {
  ship: Ship;
  selected: boolean;
  onSelect: (id: string) => void;
}

// --- PROFESSIONAL SHIP MODELS ---

const ContainerShipModel = () => {
  return (
    <group>
      {/* Hull - Dark Red Bottom, Black Top */}
      <mesh position={[0, 0.5, 0]} castShadow>
        <boxGeometry args={[2.8, 1.2, 12]} />
        <meshStandardMaterial color="#7f1d1d" roughness={0.7} />
      </mesh>
      <mesh position={[0, 1.15, 0]} castShadow>
        <boxGeometry args={[3.0, 0.4, 12.2]} />
        <meshStandardMaterial color="#000000" />
      </mesh>
      
      {/* Bridge Superstructure (Rear) */}
      <mesh position={[0, 2.5, -4.5]} castShadow>
        <boxGeometry args={[2.8, 2.5, 1.5]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      {/* Windows */}
      <mesh position={[0, 3.2, -3.74]}>
         <boxGeometry args={[2.6, 0.4, 0.1]} />
         <meshStandardMaterial color="#38bdf8" roughness={0.1} />
      </mesh>

      {/* Containers */}
      <group position={[0, 1.4, 1.5]}>
         <mesh position={[0, 0.6, 3]} castShadow><boxGeometry args={[2.4, 1.2, 2]} /><meshStandardMaterial color="#dc2626" /></mesh>
         <mesh position={[0, 0.6, 0.5]} castShadow><boxGeometry args={[2.4, 1.2, 2]} /><meshStandardMaterial color="#2563eb" /></mesh>
         <mesh position={[0, 0.6, -2]} castShadow><boxGeometry args={[2.4, 1.2, 2]} /><meshStandardMaterial color="#16a34a" /></mesh>
         <mesh position={[0.6, 1.8, 2.5]} castShadow><boxGeometry args={[1, 1.2, 2]} /><meshStandardMaterial color="#f59e0b" /></mesh>
         <mesh position={[-0.6, 1.8, 0]} castShadow><boxGeometry args={[1, 1.2, 4]} /><meshStandardMaterial color="#ffffff" /></mesh>
      </group>
    </group>
  );
};

const TankerModel = () => {
  return (
    <group>
      <mesh position={[0, 0.6, 0]} castShadow>
        <boxGeometry args={[3, 1.4, 14]} />
        <meshStandardMaterial color="#991b1b" />
      </mesh>
      <mesh position={[0, 1.31, 0]} castShadow>
        <boxGeometry args={[2.8, 0.1, 13]} />
        <meshStandardMaterial color="#3f3f46" />
      </mesh>
      <mesh position={[0, 1.45, 1]} rotation={[Math.PI/2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.2, 0.2, 8]} />
        <meshStandardMaterial color="#cbd5e1" metalness={0.6} />
      </mesh>
      <mesh position={[0, 2.8, -5.5]} castShadow>
        <boxGeometry args={[2.8, 2.5, 1.8]} />
        <meshStandardMaterial color="#f8fafc" />
      </mesh>
       <mesh position={[0, 3.8, -5.5]} castShadow>
        <boxGeometry args={[4.5, 0.2, 0.5]} />
        <meshStandardMaterial color="#f8fafc" />
      </mesh>
    </group>
  );
};

const PassengerFerryModel = () => {
  return (
    <group>
      <mesh position={[0, 0.5, 0]} castShadow>
        <boxGeometry args={[2.2, 1.2, 8]} />
        <meshStandardMaterial color="#000000" />
      </mesh>
      <mesh position={[0, 1.5, 0]} castShadow>
        <boxGeometry args={[2.4, 1.2, 7.5]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0, 2.5, 0.5]} castShadow>
        <boxGeometry args={[2.2, 1, 6]} />
        <meshStandardMaterial color="#ffffff" />
      </mesh>
      <mesh position={[0, 3.5, 0]} castShadow>
        <cylinderGeometry args={[0.4, 0.4, 1.5]} />
        <meshStandardMaterial color="#facc15" />
      </mesh>
      <mesh position={[0, 4.1, 0]} castShadow>
        <cylinderGeometry args={[0.42, 0.42, 0.4]} />
        <meshStandardMaterial color="#000000" />
      </mesh>
      <mesh position={[0, 1.8, 0]}>
         <boxGeometry args={[2.45, 0.4, 7]} />
         <meshStandardMaterial color="#1e293b" />
      </mesh>
    </group>
  );
};

const MilitaryModel = () => {
  return (
    <group>
      <mesh position={[0, 0.6, 0]} castShadow>
        <boxGeometry args={[1.5, 1.4, 9]} />
        <meshStandardMaterial color="#64748b" roughness={0.3} metalness={0.4} />
      </mesh>
      <mesh position={[0, 1.8, -1]} rotation={[0, Math.PI/4, 0]} castShadow>
        <coneGeometry args={[1, 2, 4]} />
        <meshStandardMaterial color="#475569" />
      </mesh>
      <mesh position={[0, 3, -1.5]} castShadow>
        <cylinderGeometry args={[0.1, 0.1, 1.5]} />
        <meshStandardMaterial color="#334155" />
      </mesh>
      <mesh position={[0, 1.4, 3]} castShadow>
        <sphereGeometry args={[0.4]} />
        <meshStandardMaterial color="#334155" />
      </mesh>
      <mesh position={[0, 1.4, 3.5]} rotation={[Math.PI/2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 1]} />
        <meshStandardMaterial color="#334155" />
      </mesh>
    </group>
  );
};

const PoliceModel = () => {
    return (
      <group>
        {/* Fast Hull */}
        <mesh position={[0, 0.4, 0]} castShadow>
          <boxGeometry args={[1.2, 0.8, 4]} />
          <meshStandardMaterial color="#1e3a8a" roughness={0.2} />
        </mesh>
        {/* Stripe */}
        <mesh position={[0, 0.5, 0.5]} rotation={[0,0,0]}>
             <boxGeometry args={[1.25, 0.2, 2]} />
             <meshStandardMaterial color="#ef4444" /> 
        </mesh>
        {/* Cabin */}
        <mesh position={[0, 1.0, -0.5]} castShadow>
          <boxGeometry args={[1, 0.6, 1.2]} />
          <meshStandardMaterial color="#e5e7eb" />
        </mesh>
      </group>
    );
};

const YachtModel = () => {
  return (
    <group>
      <mesh position={[0, 0.4, 0]} castShadow>
        <boxGeometry args={[1, 0.8, 3.5]} />
        <meshStandardMaterial color="#ffffff" roughness={0.1} />
      </mesh>
      <mesh position={[0, 0.8, -0.5]} castShadow>
        <boxGeometry args={[0.8, 0.6, 1.5]} />
        <meshStandardMaterial color="#0ea5e9" transparent opacity={0.6} />
      </mesh>
    </group>
  );
};

// --- EMERGENCY SIREN LIGHTS ---
const SirenLights = () => {
    const lightRef = useRef<THREE.Group>(null);
    useFrame(({ clock }) => {
        if (lightRef.current) {
            // Flash frequency
            const t = clock.getElapsedTime() * 10;
            const isRed = Math.floor(t) % 2 === 0;
            // Toggle visibility of children lights
            lightRef.current.children[0].visible = isRed;
            lightRef.current.children[1].visible = !isRed;
        }
    });

    return (
        <group ref={lightRef} position={[0, 5, 0]}>
            <pointLight color="#ef4444" intensity={2} distance={20} decay={2} position={[0.5, 0, 0]} />
            <pointLight color="#3b82f6" intensity={2} distance={20} decay={2} position={[-0.5, 0, 0]} />
        </group>
    );
};

// --- TUG BOAT ESCORT ---
const TugBoat = ({ offset }: { offset: [number, number, number] }) => (
    <group position={offset}>
        {/* Hull */}
        <mesh position={[0, 0.5, 0]} castShadow>
            <boxGeometry args={[1.5, 1, 3]} />
            <meshStandardMaterial color="#f59e0b" />
        </mesh>
        {/* Cabin */}
        <mesh position={[0, 1.2, -0.5]} castShadow>
            <boxGeometry args={[1, 0.8, 1]} />
            <meshStandardMaterial color="white" />
        </mesh>
        {/* Smoke Stack */}
        <mesh position={[0, 1.8, -0.8]} castShadow>
             <cylinderGeometry args={[0.2, 0.2, 0.8]} />
             <meshStandardMaterial color="#1e293b" />
        </mesh>
        {/* Rope Line simulating attachment */}
        <lineSegments>
             <lineBasicMaterial color="#0f172a" opacity={0.5} transparent />
             <bufferGeometry>
                 <bufferAttribute 
                    attach="attributes-position"
                    count={2}
                    array={new Float32Array([0, 1, 0, -offset[0] * 0.8, 2, 0])} 
                    itemSize={3}
                 />
             </bufferGeometry>
        </lineSegments>
    </group>
);


export const Ship3D: React.FC<Ship3DProps> = ({ ship, selected, onSelect }) => {
  const meshRef = useRef<THREE.Group>(null);
  
  useFrame((state, delta) => {
    if (meshRef.current) {
      const waterLevel = 1.8;
      const targetPos = new THREE.Vector3(ship.position.x, waterLevel, ship.position.z);
      const time = state.clock.getElapsedTime();
      
      const bobFreq = ship.size === 'small' ? 3 : 1;
      const bobAmp = ship.size === 'small' ? 0.15 : 0.05;
      const bobbing = Math.sin(time * bobFreq + parseInt(ship.id, 36)) * bobAmp;
      targetPos.y += bobbing;
      
      meshRef.current.position.lerp(targetPos, 0.05);

      const targetEuler = new THREE.Euler(0, ship.heading * (Math.PI / 180), 0);
      if (ship.size === 'small') targetEuler.z = Math.sin(time * 2) * 0.05;

      let currentY = meshRef.current.rotation.y;
      let targetY = targetEuler.y;
      
      const diff = targetY - currentY;
      if (diff > Math.PI) currentY += 2 * Math.PI;
      else if (diff < -Math.PI) currentY -= 2 * Math.PI;

      meshRef.current.rotation.y += (targetY - currentY) * 0.05;
      meshRef.current.rotation.z = targetEuler.z;
    }
  });

  const ShipModel = useMemo(() => {
     switch(ship.type) {
         case ShipType.CONTAINER: return <ContainerShipModel />;
         case ShipType.TANKER: return <TankerModel />;
         case ShipType.PASSENGER: return <PassengerFerryModel />;
         case ShipType.MILITARY: return <MilitaryModel />;
         case ShipType.POLICE: return <PoliceModel />;
         default: return <YachtModel />;
     }
  }, [ship.type]);

  const scale = ship.size === 'small' ? 1.5 : 2.5; 
  // Removed invalid opacity and transparent variables that were used incorrectly on the group element
  
  // SIREN ACTIVATION CHECK
  const isEmergency = ship.status === 'emergency' && (ship.type === ShipType.MILITARY || ship.type === ShipType.POLICE);

  return (
    <group 
      ref={meshRef} 
      onClick={(e) => { e.stopPropagation(); onSelect(ship.id); }}
    >
      {selected && (
         <mesh position={[0, 0.2, 0]} rotation={[-Math.PI/2, 0, 0]}>
           <ringGeometry args={[scale * 1.5, scale * 1.8, 32]} />
           <meshBasicMaterial color={COLORS.accent} transparent opacity={0.8} />
         </mesh>
      )}

      {/* TUG BOATS (If Escorted) - Added visual escorts on both sides */}
      {ship.isEscorted && (
          <>
            <TugBoat offset={[3.5, 0, 1]} />
            <TugBoat offset={[-3.5, 0, 1]} />
          </>
      )}

      {/* EMERGENCY SIREN */}
      {isEmergency && <SirenLights />}

      <group scale={[scale, scale, scale]}>
          {/* Fixed: Removed invalid opacity and transparent props from the group element as they only apply to materials */}
          <group>
             {ship.isStealth ? (
                 <mesh>
                    <boxGeometry args={[1, 1, 4]} />
                    <meshStandardMaterial color="#818cf8" transparent opacity={0.3} wireframe />
                 </mesh>
             ) : (
                 ShipModel
             )}
          </group>
      </group>

      {/* Wake Trail */}
      {ship.speed > 1 && !ship.isStealth && (
        <Trail
          width={selected ? scale * 1.5 : scale * 1.0} 
          length={15} 
          color="#ffffff" 
          attenuation={(t) => t * t}
        >
          <mesh visible={false}><sphereGeometry args={[0.1]} /><meshBasicMaterial /></mesh>
        </Trail>
      )}

      {/* Label */}
      {!ship.isStealth && (
        <Html position={[0, scale * 3.5, 0]} center distanceFactor={200} zIndexRange={[100, 0]}>
            <div className={`
                px-1.5 py-0.5 rounded shadow-sm text-[8px] font-sans font-bold whitespace-nowrap transition-all select-none border flex flex-col items-center
                ${selected ? 'bg-blue-600 text-white border-blue-500 scale-125' : 'bg-slate-900/60 text-white border-slate-700 backdrop-blur-sm hover:opacity-100'}
                ${!selected && 'opacity-0'}
            `}>
                <span>{ship.name}</span>
                {ship.height > 60 && <span className="text-[6px] text-amber-300 bg-amber-900/50 px-1 rounded mt-0.5">⚠️ H: {ship.height.toFixed(0)}m</span>}
            </div>
        </Html>
      )}
    </group>
  );
};