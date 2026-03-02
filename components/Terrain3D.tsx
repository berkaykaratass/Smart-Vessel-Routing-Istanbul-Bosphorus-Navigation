import React, { useMemo } from 'react';
import * as THREE from 'three';
import * as BufferGeometryUtils from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { BRIDGES, COLORS, DISTRICTS, COASTLINE_EUROPE, COASTLINE_ASIA, REAL_LANDMARKS, TERMINAL_ZONES, ISLANDS_COASTLINES, CCTV_CAMERAS } from '../constants';
import { Instance, Instances, Line, Text, Html } from '@react-three/drei';
import { Landmark, CCTVCamera } from '../types';
import { Video } from 'lucide-react';

// --- ARCHITECTURAL LANDMARK MODELS ---

const MaidensTower = () => (
  <group>
    {/* The Islet */}
    <mesh position={[0, 1, 0]} castShadow>
      <cylinderGeometry args={[5, 6, 2, 8]} />
      <meshStandardMaterial color="#cbd5e1" />
    </mesh>
    {/* Base Building */}
    <mesh position={[0, 3, 0]} castShadow>
      <boxGeometry args={[4, 3, 4]} />
      <meshStandardMaterial color="#ffffff" />
    </mesh>
    {/* Tower Shaft */}
    <mesh position={[0, 6, 0]} castShadow>
      <cylinderGeometry args={[1.2, 1.2, 5, 8]} />
      <meshStandardMaterial color="#ffffff" />
    </mesh>
    {/* Balcony */}
    <mesh position={[0, 8.5, 0]} castShadow>
      <cylinderGeometry args={[1.8, 1.5, 0.5, 8]} />
      <meshStandardMaterial color="#334155" />
    </mesh>
    {/* Roof */}
    <mesh position={[0, 10, 0]} castShadow>
      <coneGeometry args={[1.2, 3, 8]} />
      <meshStandardMaterial color="#334155" />
    </mesh>
  </group>
);

const GalataTower = () => (
  <group>
    {/* Stone Base */}
    <mesh position={[0, 4, 0]} castShadow>
      <cylinderGeometry args={[3, 3.2, 8, 12]} />
      <meshStandardMaterial color="#94a3b8" />
    </mesh>
    {/* Upper Gallery */}
    <mesh position={[0, 9, 0]} castShadow>
      <cylinderGeometry args={[3.2, 3, 2, 12]} />
      <meshStandardMaterial color="#64748b" />
    </mesh>
    {/* Conical Roof */}
    <mesh position={[0, 12, 0]} castShadow>
      <coneGeometry args={[3, 5, 12]} />
      <meshStandardMaterial color="#1e293b" />
    </mesh>
  </group>
);

const HaydarpasaStation = () => (
  <group>
    {/* Main U-Shape Body */}
    <mesh position={[0, 4, 0]} castShadow>
      <boxGeometry args={[16, 8, 6]} />
      <meshStandardMaterial color="#f97316" roughness={0.8} /> 
    </mesh>
    {/* Distinct Roof */}
    <mesh position={[0, 8.5, 0]} castShadow>
      <boxGeometry args={[16.5, 1.5, 6.5]} />
      <meshStandardMaterial color="#334155" />
    </mesh>
    {/* Left Tower */}
    <mesh position={[-7, 8, 3]} castShadow>
       <cylinderGeometry args={[1.5, 1.5, 6]} />
       <meshStandardMaterial color="#f97316" />
    </mesh>
    <mesh position={[-7, 12, 3]} castShadow>
       <coneGeometry args={[1.8, 3, 4]} />
       <meshStandardMaterial color="#1e293b" />
    </mesh>
    {/* Right Tower */}
    <mesh position={[7, 8, 3]} castShadow>
       <cylinderGeometry args={[1.5, 1.5, 6]} />
       <meshStandardMaterial color="#f97316" />
    </mesh>
    <mesh position={[7, 12, 3]} castShadow>
       <coneGeometry args={[1.8, 3, 4]} />
       <meshStandardMaterial color="#1e293b" />
    </mesh>
  </group>
);

const DolmabahcePalace = () => (
   <group>
      {/* Main Long Hall */}
      <mesh position={[0, 3, 0]} castShadow>
        <boxGeometry args={[24, 5, 6]} />
        <meshStandardMaterial color="#f8fafc" />
      </mesh>
      {/* Central Dome Section */}
      <mesh position={[0, 6, 1]} castShadow>
        <boxGeometry args={[6, 4, 6]} />
        <meshStandardMaterial color="#f1f5f9" />
      </mesh>
      <mesh position={[0, 8.5, 1]} castShadow>
        <sphereGeometry args={[2.5, 16, 8, 0, Math.PI * 2, 0, Math.PI/2]} />
        <meshStandardMaterial color="#cbd5e1" />
      </mesh>
      {/* Pillars */}
      <Instances range={6}>
        <cylinderGeometry args={[0.3, 0.3, 5]} />
        <meshStandardMaterial color="#e2e8f0" />
        <Instance position={[-10, 2.5, 3.2]} />
        <Instance position={[-6, 2.5, 3.2]} />
        <Instance position={[-2, 2.5, 3.2]} />
        <Instance position={[2, 2.5, 3.2]} />
        <Instance position={[6, 2.5, 3.2]} />
        <Instance position={[10, 2.5, 3.2]} />
      </Instances>
   </group>
);

const OrtakoyMosque = () => (
   <group>
      {/* Base */}
      <mesh position={[0, 3, 0]} castShadow>
         <boxGeometry args={[6, 6, 6]} />
         <meshStandardMaterial color="#e2e8f0" />
      </mesh>
      {/* Dome */}
      <mesh position={[0, 6.5, 0]} castShadow>
         <sphereGeometry args={[3, 16, 12, 0, Math.PI * 2, 0, Math.PI/2]} />
         <meshStandardMaterial color="#94a3b8" />
      </mesh>
      {/* Minarets */}
      <mesh position={[3.5, 8, 3.5]} castShadow>
          <cylinderGeometry args={[0.3, 0.4, 14]} />
          <meshStandardMaterial color="#e2e8f0" />
      </mesh>
      <mesh position={[3.5, 15, 3.5]} castShadow>
          <coneGeometry args={[0.4, 1.5]} />
          <meshStandardMaterial color="#64748b" />
      </mesh>
      
      <mesh position={[-3.5, 8, 3.5]} castShadow>
          <cylinderGeometry args={[0.3, 0.4, 14]} />
          <meshStandardMaterial color="#e2e8f0" />
      </mesh>
      <mesh position={[-3.5, 15, 3.5]} castShadow>
          <coneGeometry args={[0.4, 1.5]} />
          <meshStandardMaterial color="#64748b" />
      </mesh>
   </group>
);

const Landmark3D: React.FC<{ data: Landmark }> = ({ data }) => {
  const Model = useMemo(() => {
    switch (data.name) {
      case "Kız Kulesi": return <MaidensTower />;
      case "Galata Kulesi": return <GalataTower />;
      case "Haydarpaşa Garı": return <HaydarpasaStation />;
      case "Dolmabahçe Sarayı": return <DolmabahcePalace />;
      case "Ortaköy Camii": return <OrtakoyMosque />;
      default: return null;
    }
  }, [data.name]);

  return (
    <group position={[data.position.x, data.position.y, data.position.z]} rotation={[0, data.rotation || 0, 0]} scale={[data.scale || 1, data.scale || 1, data.scale || 1]}>
      <Text position={[0, 15, 0]} fontSize={5} color="#0f172a" anchorX="center" anchorY="bottom" outlineWidth={0.2} outlineColor="white">
        {data.name}
      </Text>
      {Model}
    </group>
  );
};

// --- ANIMATED WATER SHADER ---
const WaterShaderMaterial = {
  uniforms: {
    uTime: { value: 0 },
    uColorDeep: { value: new THREE.Color(COLORS.waterDeep) },
    uColorSurface: { value: new THREE.Color(COLORS.water) }
  },
  vertexShader: `
    varying vec2 vUv;
    varying float vElevation;
    uniform float uTime;
    
    void main() {
      vUv = uv;
      vec3 pos = position;
      
      float wave1 = sin(pos.x * 0.02 + uTime * 0.5) * 0.5;
      float wave2 = cos(pos.y * 0.02 + uTime * 0.3) * 0.5;
      
      pos.z += wave1 + wave2; // Z is up in PlaneGeometry
      vElevation = pos.z;
      
      gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
    }
  `,
  fragmentShader: `
    varying vec2 vUv;
    varying float vElevation;
    uniform vec3 uColorDeep;
    uniform vec3 uColorSurface;
    
    void main() {
      float mixStrength = (vElevation + 1.0) * 0.5;
      vec3 color = mix(uColorDeep, uColorSurface, mixStrength);
      gl_FragColor = vec4(color, 0.9); // More opaque
    }
  `,
  transparent: true
};

const CCTVMarkers: React.FC<{ onSelect: (cam: CCTVCamera) => void }> = ({ onSelect }) => {
  return (
    <group>
      {CCTV_CAMERAS.map((cam) => (
        <group key={cam.id} position={[cam.position.x, cam.position.y, cam.position.z]}>
          <Html position={[0, 5, 0]} center distanceFactor={150}>
             <div 
               className="bg-slate-900/90 text-white p-1 rounded-full border border-cyan-500 cursor-pointer hover:scale-110 transition-transform shadow-lg group"
               onClick={(e) => { e.stopPropagation(); onSelect(cam); }}
             >
                <Video size={16} className="text-cyan-400" />
                <div className="absolute top-8 left-1/2 -translate-x-1/2 text-[8px] whitespace-nowrap bg-black/80 px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                  {cam.name}
                </div>
             </div>
          </Html>
          {/* Physical camera model representation */}
          <mesh position={[0, 0, 0]} castShadow>
             <boxGeometry args={[2, 1.5, 3]} />
             <meshStandardMaterial color="#334155" />
          </mesh>
          <mesh position={[0, 0, 1.5]} rotation={[Math.PI/2, 0, 0]}>
             <cylinderGeometry args={[0.8, 0.8, 0.5]} />
             <meshStandardMaterial color="#000000" />
          </mesh>
          <mesh position={[0, -5, 0]}>
             <cylinderGeometry args={[0.2, 0.2, 10]} />
             <meshStandardMaterial color="#64748b" />
          </mesh>
        </group>
      ))}
    </group>
  );
};

interface Terrain3DProps {
  onCameraSelect?: (cam: CCTVCamera) => void;
}

export const Terrain3D: React.FC<Terrain3DProps> = ({ onCameraSelect }) => {
  const waterRef = React.useRef<THREE.ShaderMaterial>(null);

  // Animate Water
  React.useEffect(() => {
     let frame = 0;
     const animate = () => {
       if (waterRef.current) {
         waterRef.current.uniforms.uTime.value += 0.02;
       }
       frame = requestAnimationFrame(animate);
     };
     animate();
     return () => cancelAnimationFrame(frame);
  }, []);

  // Define Merged Geometries for Building Types
  const { residentialGeo, commercialGeo } = useMemo(() => {
    // 1. Residential: Box + Pyramid Roof
    const resBase = new THREE.BoxGeometry(1, 1, 1);
    resBase.translate(0, 0.5, 0); // Pivot at bottom
    
    // Create a roof geometry
    const resRoof = new THREE.ConeGeometry(0.8, 0.5, 4);
    resRoof.translate(0, 1.25, 0);
    resRoof.rotateY(Math.PI / 4); // Align square roof

    const resMerged = BufferGeometryUtils.mergeGeometries([resBase, resRoof]);

    // 2. Commercial: Tiered Skyscraper (Base Box + Top Box)
    const comBase = new THREE.BoxGeometry(1, 1, 1);
    comBase.translate(0, 0.5, 0);

    const comTop = new THREE.BoxGeometry(0.7, 0.5, 0.7);
    comTop.translate(0, 1.25, 0); // Sit on top

    const comMerged = BufferGeometryUtils.mergeGeometries([comBase, comTop]);

    return { residentialGeo: resMerged, commercialGeo: comMerged };
  }, []);

  // Generate Land Meshes and Scatter Objects (Buildings + Trees)
  const { europeGeometry, asiaGeometry, islandsGeometries, residential, commercial, trees } = useMemo(() => {
    const europeShape = new THREE.Shape(COASTLINE_EUROPE);
    const asiaShape = new THREE.Shape(COASTLINE_ASIA);
    
    const islandShapes = ISLANDS_COASTLINES.map(points => new THREE.Shape(points));

    // Procedural Elevation Function (FLAT - No Kabartma/Relief per request)
    const getElevation = (x: number, z: number) => {
        // Very subtle elevation just for variation, basically flat
        return 4.0 + Math.random() * 1.5;
    };

    // DEPTH 1 is strictly for the geometry, we manipulate it manually later
    const extrudeSettings = {
      depth: 1, 
      bevelEnabled: false
    };

    const euroGeo = new THREE.ExtrudeGeometry(europeShape, extrudeSettings);
    const asiaGeo = new THREE.ExtrudeGeometry(asiaShape, extrudeSettings);
    const islandGeos = islandShapes.map(shape => new THREE.ExtrudeGeometry(shape, extrudeSettings));

    // --- MANIPULATE GEOMETRY FOR RELIEF & FIX "FLOODING" ---
    const applyReliefAndColor = (geo: THREE.ExtrudeGeometry) => {
        const posAttribute = geo.attributes.position;
        const count = posAttribute.count;
        const colors = new Float32Array(count * 3);
        
        const colorCoast = new THREE.Color(COLORS.landCoast);
        const colorUrban = new THREE.Color(COLORS.land);
        const colorForest = new THREE.Color(COLORS.landForest);
        const colorConcrete = new THREE.Color(COLORS.concrete);

        for (let i = 0; i < count; i++) {
            const x = posAttribute.getX(i);
            const y = posAttribute.getY(i); // This is Shape Y (World Z in our rotation)
            let z = posAttribute.getZ(i);   // This is Extrude Depth
            
            // Convert to World Coordinates for Logic
            // With Rotation X=90: Shape Y -> World Z. Shape X -> World X. Extrude Z -> World -Y.
            const worldX = x;
            const worldZ = y; 

            // FIX: Invert Extrusion Direction logic.
            // Z < 0.5 is the "Front Face" (Top Surface).
            // Z > 0.5 is the "Back Face" (Bottom Anchor).
            
            const elev = getElevation(worldX, worldZ);
            
            if (z < 0.5) { 
               // Front Face -> Top Surface (Above Water)
               // Map local Z to -elev.
               z = -elev;
            } else {
               // Back Face -> Bottom Anchor (Deep underwater)
               z = 10;
            }
            posAttribute.setZ(i, z);

            // --- VERTEX COLORING ---
            const color = new THREE.Color().copy(colorUrban);
            const actualHeight = z < 0.5 ? elev : -10; // Logic height

            // 1. Check for Terminal/Pier Zones (Concrete)
            let isTerminal = false;
            for (const zone of TERMINAL_ZONES) {
                if (worldX >= zone.minX && worldX <= zone.maxX && worldZ >= zone.minZ && worldZ <= zone.maxZ) {
                    isTerminal = true;
                    break;
                }
            }

            if (isTerminal) {
                color.copy(colorConcrete); 
            } else {
                // Biome Blending - MORE GREEN EVERYWHERE
                // Create patchy green noise across the map for parks/forests
                const noise = (Math.sin(worldX * 0.02) + Math.cos(worldZ * 0.02)) * 0.5 + 0.5;
                
                if (worldZ < -250 || noise > 0.65) { 
                    // Northern Forests OR Local Park Patch
                    const blendFactor = (worldZ < -250) ? 0.6 : (noise - 0.65) * 1.5;
                    color.lerp(colorForest, Math.min(0.7, blendFactor));
                }
                
                // Subtle noise for texture
                const grain = (Math.random() - 0.5) * 0.05;
                color.r += grain; color.g += grain; color.b += grain;
            }

            colors[i * 3] = color.r;
            colors[i * 3 + 1] = color.g;
            colors[i * 3 + 2] = color.b;
        }
        
        geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        geo.computeVertexNormals();
    };

    applyReliefAndColor(euroGeo);
    applyReliefAndColor(asiaGeo);
    islandGeos.forEach(geo => applyReliefAndColor(geo));

    const resList = [];
    const comList = [];
    const tList = [];
    
    const isTerminalZone = (x: number, z: number) => {
        for (const zone of TERMINAL_ZONES) {
            if (x >= zone.minX && x <= zone.maxX && z >= zone.minZ && z <= zone.maxZ) {
                return true;
            }
        }
        return false;
    };

    // Raycasting to place items on the new terrain
    const raycaster = new THREE.Raycaster();
    const down = new THREE.Vector3(0, -1, 0);
    const mat = new THREE.MeshBasicMaterial();
    
    const tempEuroMesh = new THREE.Mesh(euroGeo, mat);
    const tempAsiaMesh = new THREE.Mesh(asiaGeo, mat);
    const tempIslandMeshes = islandGeos.map(g => new THREE.Mesh(g, mat));
    
    // IMPORTANT: Match the scene rotation logic
    tempEuroMesh.rotation.x = Math.PI/2; 
    tempAsiaMesh.rotation.x = Math.PI/2;
    tempEuroMesh.updateMatrixWorld();
    tempAsiaMesh.updateMatrixWorld();
    tempIslandMeshes.forEach(mesh => {
        mesh.rotation.x = Math.PI/2;
        mesh.updateMatrixWorld();
    });

    const getSurfaceHeight = (x: number, z: number): number | null => {
        const origin = new THREE.Vector3(x, 200, z); // Shoot from sky
        raycaster.set(origin, down);
        
        // Check main lands
        let intersects = raycaster.intersectObjects([tempEuroMesh, tempAsiaMesh, ...tempIslandMeshes]);
        if (intersects.length > 0) return intersects[0].point.y;

        return null;
    };

    // Scatter Logic
    const scatterObjects = (count: number, minZ: number, maxZ: number, spreadX: number) => {
        let placed = 0;
        let attempts = 0;
        while(placed < count && attempts < count * 4) {
            attempts++;
            const z = minZ + Math.random() * (maxZ - minZ);
            let x = (Math.random() - 0.5) * spreadX;
            // Updated exclusion zone for WIDER strait (250 instead of 80)
            if (x > -250 && x < 250) continue; 

            if (isTerminalZone(x, z)) continue;

            const y = getSurfaceHeight(x, z);

            // Only place if we hit land above water level
            if (y !== null && y > 3) {
                // Biome Logic
                const northernFactor = Math.max(0, -z / 600); 
                // Reduced Tree Density per request
                const isTree = Math.random() < (0.02 + northernFactor * 0.1); 

                if (isTree) {
                    tList.push({
                        pos: [x, y, z],
                        scale: [1.5 + Math.random(), 2 + Math.random()*2.5, 1.5 + Math.random()]
                    });
                } else {
                    const isCommercialArea = (z > -100 && z < 250 && Math.abs(x) < 250 && Math.random() > 0.85);
                    if (isCommercialArea) {
                         let h = Math.random() * 15 + 8;
                         let w = 1.5 + Math.random() * 1.5;
                         let d = 1.5 + Math.random() * 1.5;
                         comList.push({ pos: [x, y, z], scale: [w, h, d] });
                    } else {
                         let h = Math.random() * 1.5 + 2; 
                         let w = 2.5 + Math.random() * 2;
                         let d = 2.5 + Math.random() * 2;
                         resList.push({ pos: [x, y, z], scale: [w, h, d] });
                    }
                }
                placed++;
            }
        }
    }

    // EXPANDED RANGE for longer map
    scatterObjects(12000, -1100, 900, 1400); 

    return { 
        europeGeometry: euroGeo, 
        asiaGeometry: asiaGeo,
        islandsGeometries: islandGeos,
        residential: resList, 
        commercial: comList, 
        trees: tList 
    };
  }, []);

  return (
    <group>
      {/* CCTV Markers */}
      {onCameraSelect && <CCTVMarkers onSelect={onCameraSelect} />}

      {/* EUROPE LANDMASS */}
      <group>
          <mesh geometry={europeGeometry} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0]} castShadow receiveShadow>
            <meshStandardMaterial vertexColors roughness={0.8} />
          </mesh>
          <lineSegments position={[0, 6.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
             <edgesGeometry args={[europeGeometry]} />
             <lineBasicMaterial color="#000000" opacity={0.15} transparent />
          </lineSegments>
      </group>

      {/* ASIA LANDMASS */}
      <group>
          <mesh geometry={asiaGeometry} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0]} castShadow receiveShadow>
            <meshStandardMaterial vertexColors roughness={0.8} />
          </mesh>
          <lineSegments position={[0, 6.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
             <edgesGeometry args={[asiaGeometry]} />
             <lineBasicMaterial color="#000000" opacity={0.15} transparent />
          </lineSegments>
      </group>

      {/* PRINCES' ISLANDS */}
      {islandsGeometries.map((geo, i) => (
        <group key={i}>
            <mesh geometry={geo} rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0]} castShadow receiveShadow>
                <meshStandardMaterial vertexColors roughness={0.8} />
            </mesh>
            <lineSegments position={[0, 6.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
                <edgesGeometry args={[geo]} />
                <lineBasicMaterial color="#000000" opacity={0.15} transparent />
            </lineSegments>
        </group>
      ))}

      {/* GROUND PLANE (SEA BED - MASSIVE) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -5, 0]} receiveShadow>
        <planeGeometry args={[100000, 100000]} />
        <meshStandardMaterial color={COLORS.seaBed} roughness={1} />
      </mesh>

      {/* ANIMATED WATER (MASSIVE) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 2, 0]} receiveShadow>
        <planeGeometry args={[100000, 100000, 128, 128]} />
        {/* @ts-ignore */}
        <shaderMaterial ref={waterRef} args={[WaterShaderMaterial]} />
      </mesh>

      {/* RESIDENTIAL BUILDINGS (INSTANCED - WHITE) */}
      <Instances range={residential.length} geometry={residentialGeo} castShadow receiveShadow>
         <meshStandardMaterial color={COLORS.buildingResidential} roughness={0.5} />
         {residential.map((data, i) => (
            <Instance key={i} position={data.pos} scale={data.scale} />
         ))}
      </Instances>

      {/* COMMERCIAL BUILDINGS (INSTANCED - GLASS) */}
      <Instances range={commercial.length} geometry={commercialGeo} castShadow receiveShadow>
         <meshStandardMaterial color={COLORS.buildingCommercial} metalness={0.4} roughness={0.2} />
         {commercial.map((data, i) => (
            <Instance key={i} position={data.pos} scale={data.scale} />
         ))}
      </Instances>

      {/* TREES (INSTANCED) */}
      <Instances range={trees.length} castShadow>
         <coneGeometry args={[0.5, 1, 6]} />
         <meshStandardMaterial color={COLORS.tree} />
         {trees.map((data, i) => (
            <Instance key={i} position={data.pos} scale={data.scale} />
         ))}
      </Instances>

      {/* BRIDGES (Procedural) */}
      {BRIDGES.map(bridge => (
        <group key={bridge.id}>
           {/* Bridge Name Label */}
           <Text 
              position={[(bridge.p1.x + bridge.p2.x)/2, 80, bridge.p1.z]} 
              fontSize={15} 
              color="#0f172a" 
              anchorX="center" 
              anchorY="bottom"
              outlineWidth={0.5}
              outlineColor="white"
            >
              {bridge.name}
            </Text>

           {/* Pylons */}
           <mesh position={[bridge.p1.x, 30, bridge.p1.z]} castShadow>
             <boxGeometry args={[4, 60, 4]} />
             <meshStandardMaterial color={COLORS.bridge} />
           </mesh>
           <mesh position={[bridge.p2.x, 30, bridge.p2.z]} castShadow>
             <boxGeometry args={[4, 60, 4]} />
             <meshStandardMaterial color={COLORS.bridge} />
           </mesh>
           {/* Deck */}
           <mesh position={[(bridge.p1.x + bridge.p2.x)/2, 50, bridge.p1.z]} castShadow>
              <boxGeometry args={[Math.abs(bridge.p2.x - bridge.p1.x), 1, 4]} />
              <meshStandardMaterial color="#94a3b8" />
           </mesh>
           {/* Cables (Simplified lines) */}
           <Line 
             points={[
                 [bridge.p1.x, 60, bridge.p1.z], 
                 [(bridge.p1.x + bridge.p2.x)/2, 50, bridge.p1.z],
                 [bridge.p2.x, 60, bridge.p2.z]
             ]} 
             color="#cbd5e1" 
             lineWidth={1} 
           />
        </group>
      ))}

      {/* DISTRICT LABELS */}
      {DISTRICTS.map((d, i) => (
         <Text 
           key={i} 
           position={[d.pos.x, 30, d.pos.z]} 
           fontSize={12} 
           color="#1e293b" 
           anchorX="center" 
           anchorY="middle"
           rotation={[-Math.PI/2, 0, 0]} // Flat on ground-ish
           outlineWidth={1}
           outlineColor="white"
         >
           {d.name}
         </Text>
      ))}

      {/* REAL LANDMARKS */}
      {REAL_LANDMARKS.map((landmark, i) => (
        <Landmark3D key={i} data={landmark} />
      ))}

    </group>
  );
};