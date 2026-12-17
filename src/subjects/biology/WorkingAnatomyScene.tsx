import React, { useState, useRef, useContext, useMemo, Suspense, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Html, Center, useFBX, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { LuminaContext } from '../../App'; // Adjust path if necessary based on your folder structure

// --- Generic FBX Component for Organs ---
interface OrganFBXProps {
  basePath: string;
  fbxName: string;
  scale?: number;
  position?: [number, number, number];
  rotation?: [number, number, number];
}

const OrganFBX = ({ basePath, fbxName, scale = 0.012, position = [0, 0, 0], rotation = [0, 0, 0] }: OrganFBXProps) => {
  const fbx = useFBX(basePath + fbxName);
  const clonedFbx = useMemo(() => fbx.clone(true), [fbx]);

  const baseName = fbxName.replace('.fbx', '');

  const textures = useTexture({
    map: basePath + baseName + '.png',
    normalMap: basePath + baseName + '_normal.png',
    roughnessMap: basePath + baseName + '_roughness.png',
    metalnessMap: basePath + baseName + '_metallic.png',
    emissiveMap: basePath + baseName + '_emission.png'
  }) as Record<string, THREE.Texture>;

  useMemo(() => {
    clonedFbx.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        const mesh = child as THREE.Mesh;
        if (textures.map) textures.map.colorSpace = THREE.SRGBColorSpace;
        mesh.material = new THREE.MeshStandardMaterial({
          map: textures.map || null,
          normalMap: textures.normalMap || null,
          roughnessMap: textures.roughnessMap || null,
          metalnessMap: textures.metalnessMap || null,
          emissiveMap: textures.emissiveMap || null,
          roughness: 0.8,
          metalness: 0.1,
          side: THREE.DoubleSide
        });
      }
    });
  }, [clonedFbx, textures]);

  return <primitive object={clonedFbx} scale={scale} position={position} rotation={rotation} />;
};

// --- Organ Wrapper Component ---
interface OrganProps {
  id: string;
  name: string;
  position: [number, number, number];
  children: React.ReactNode;
  activeOrgan: string | null;
  setActiveOrgan: (id: string | null) => void;
  animationType: 'heartbeat' | 'breathing' | 'churning' | 'filtering' | 'digesting_slow' | 'digesting_fast';
  labellingMode?: boolean;
  isSimulatingVitals?: boolean;
  labelDirection?: 'left' | 'right';
  labelOffset?: [number, number, number];
}

const Organ = ({ id, name, position, children, activeOrgan, setActiveOrgan, animationType, labellingMode, isSimulatingVitals, labelDirection = 'right', labelOffset = [0, 0.5, 0] }: OrganProps) => {
  const groupRef = useRef<THREE.Group>(null);
  const [hovered, setHovered] = useState(false);
  const { updateContext } = useContext(LuminaContext) || {};

  const isActive = activeOrgan === id;

  // Save the original anatomical position
  const originalPos = useMemo(() => new THREE.Vector3(...position), [position]);
  // Define a "pop out" position to the left (negative X) and forward (positive Z)
  const popOutPos = useMemo(() => new THREE.Vector3(-1.8, 1.0, 2.5), []);

  useFrame(({ clock }) => {
    if (!groupRef.current) return;

    const t = clock.getElapsedTime();
    let scale = 1;
    let scaleMultiplier = isActive ? 1.5 : 1.0;

    // Handle position pop-out vs original slot
    if (isActive) {
      groupRef.current.position.lerp(popOutPos, 0.08);
    } else {
      groupRef.current.position.lerp(originalPos, 0.08);
    }

    // Handle procedural animations (if active OR global animate-all is on)
    if (isActive || isSimulatingVitals) {
      switch (animationType) {
        case 'heartbeat':
          scale = scaleMultiplier + Math.max(0, Math.sin(t * 8)) * 0.15 + Math.max(0, Math.sin(t * 8 + 0.5)) * 0.1;
          break;
        case 'breathing':
          scale = scaleMultiplier + Math.sin(t * 2) * 0.15;
          break;
        case 'churning':
          scale = scaleMultiplier + Math.sin(t * 3) * 0.05 + Math.cos(t * 5) * 0.05;
          groupRef.current.rotation.z = Math.sin(t * 2) * 0.05;
          break;
        case 'filtering':
          scale = scaleMultiplier + Math.sin(t * 1.5) * 0.05;
          break;
        case 'digesting_slow':
          scale = scaleMultiplier + Math.sin(t * 0.5) * 0.03 + Math.cos(t * 1.2) * 0.02;
          break;
        case 'digesting_fast':
          scale = scaleMultiplier + Math.sin(t * 2) * 0.04 + Math.sin(t * 4) * 0.02;
          break;
      }
      groupRef.current.scale.setScalar(scale);
    } else {
      groupRef.current.scale.lerp(new THREE.Vector3(1, 1, 1), 0.1);
      if (animationType === 'churning') {
        groupRef.current.rotation.z = 0;
      }
    }
  });

  const handleClick = (e: any) => {
    e.stopPropagation();
    setActiveOrgan(id);
    if (updateContext) {
      updateContext({
        module: 'Biology',
        model_id: 'working_anatomy',
        selected_component: name,
        current_lesson: 'Interactive Working Anatomy',
        student_action: `Started the procedural working animation for the ${name}`
      });
    }
  };

  return (
    <group
      position={position}
      ref={groupRef}
      onClick={handleClick}
      onPointerOver={(e) => { e.stopPropagation(); setHovered(true); document.body.style.cursor = 'pointer'; }}
      onPointerOut={(e) => { e.stopPropagation(); setHovered(false); document.body.style.cursor = 'auto'; }}
    >
      {children}

      {(hovered || labellingMode) && !activeOrgan && (
        <Html position={labelOffset} center pointerEvents="none" zIndexRange={[100, 0]}>
          <div className="relative flex items-center justify-center">
            {/* Center dot at exact 3D point */}
            <div className="w-2 h-2 rounded-full border-2 border-black bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
            
            {/* Connecting Line (SVG) */}
            <svg className="absolute pointer-events-none" style={{ left: '50%', top: '50%', width: 2, height: 2, overflow: 'visible' }}>
              <line 
                x1="0" 
                y1="0" 
                x2={labelDirection === 'left' ? -70 : 70} 
                y2={-30} 
                stroke="white" 
                strokeWidth="1" 
                strokeOpacity="0.5" 
              />
              <line 
                x1={labelDirection === 'left' ? -70 : 70} 
                y1={-30} 
                x2={labelDirection === 'left' ? -90 : 90} 
                y2={-30} 
                stroke="white" 
                strokeWidth="1" 
                strokeOpacity="0.5" 
              />
            </svg>

            {/* Label Box */}
            <div 
              className="absolute bg-black/90 backdrop-blur-md border border-white/20 rounded-lg px-3 py-1.5 shadow-2xl"
              style={{ 
                top: '-30px', 
                transform: 'translateY(-50%)',
                [labelDirection === 'left' ? 'right' : 'left']: '95px',
                width: 'max-content'
              }}
            >
              <div className="text-white text-[11px] font-bold tracking-wider uppercase">{name}</div>
            </div>
          </div>
        </Html>
      )}
    </group>
  );
};

// --- Camera Restrictions ---
const CameraController = () => {
  const { controls } = useThree() as any;

  useEffect(() => {
    if (controls) {
      // Restrict orbit to front view only
      controls.minAzimuthAngle = -Math.PI / 2.5;
      controls.maxAzimuthAngle = Math.PI / 2.5;
      // Restrict vertical angles so user can't go completely top-down or bottom-up
      controls.minPolarAngle = Math.PI / 4;
      controls.maxPolarAngle = Math.PI / 1.5;
    }

    return () => {
      // Reset when switching to other subjects
      if (controls) {
        controls.minAzimuthAngle = -Infinity;
        controls.maxAzimuthAngle = Infinity;
        controls.minPolarAngle = 0;
        controls.maxPolarAngle = Math.PI;
      }
    };
  }, [controls]);

  return null;
};

// --- Main Scene ---
const WorkingAnatomyScene = ({ labellingMode = false, isSimulatingVitals = false }: { labellingMode?: boolean, isSimulatingVitals?: boolean }) => {
  const [activeOrgan, setActiveOrgan] = useState<string | null>(null);

  const organData = {
    lungs: {
      name: "Lungs",
      process: "The lungs are the primary organs of the respiratory system. They expand and contract rhythmically to draw in oxygen from the atmosphere and expel carbon dioxide from the bloodstream."
    },
    heart: {
      name: "Heart",
      process: "The heart functions as a powerful muscular pump. It contracts in continuous systolic and diastolic phases to circulate oxygenated blood, hormones, and vital nutrients throughout the entire body."
    },
    liver: {
      name: "Liver",
      process: "The liver is a vital metabolic organ. It continuously filters blood arriving from the digestive tract, detoxifies harmful chemicals, metabolizes drugs, and secretes bile to aid in lipid digestion."
    },
    stomach: {
      name: "Stomach",
      process: "The stomach acts as a crucial digestive receptacle. It utilizes strong, churning muscular contractions (peristalsis) alongside gastric acids and enzymes to break down food into a digestible liquid mixture called chyme."
    },
    largeIntestine: {
      name: "Large Intestine",
      process: "The large intestine is the final section of the gastrointestinal tract. Its primary role is to absorb remaining water and key electrolytes from indigestible food matter, consolidating it into solid waste."
    },
    smallIntestine: {
      name: "Small Intestine",
      process: "The small intestine is the primary site of nutrient absorption. It relies on a massive internal surface area and segmenting contractions to extract essential vitamins, minerals, and proteins from digested food."
    }
  };

  return (
    <Center>
      <CameraController />
      <group scale={1.5} position={[0, -1.5, 0]}>
        {/* The Torso Shell Placeholder */}
        {/* 
          TODO: When you get a 3D model of a human upper body (like Torso.fbx),
          you can load it right here using the OrganFBX component!
          Just make sure its material is set to transparent.
        */}

        {/* Lungs - Top, centered */}
        <Organ
          id="lungs"
          name="Lungs"
          position={[0, 2.4, 0]}
          animationType="breathing"
          activeOrgan={activeOrgan}
          setActiveOrgan={setActiveOrgan}
          labellingMode={labellingMode}
          isSimulatingVitals={isSimulatingVitals}
          labelDirection="left"
          labelOffset={[-0.35, -0.2, 0]}
        >
          <Suspense fallback={<mesh><capsuleGeometry args={[0.4, 0.8]} /><meshStandardMaterial wireframe /></mesh>}>
            <OrganFBX
              basePath="/models/biology/Meshy_AI_Lungs_and_Trachea_0518181929_texture_fbx/"
              fbxName="Meshy_AI_Lungs_and_Trachea_0518181929_texture.fbx"
              scale={0.015}
              position={[0, -0.6, -0.1]}
            />
          </Suspense>
        </Organ>

        {/* Heart - Snug right between the lungs */}
        <Organ
          id="heart"
          name="Heart"
          position={[0.05, 2.3, 0.15]}
          animationType="heartbeat"
          activeOrgan={activeOrgan}
          setActiveOrgan={setActiveOrgan}
          labellingMode={labellingMode}
          isSimulatingVitals={isSimulatingVitals}
          labelDirection="right"
          labelOffset={[0.05, 0.2, 0.15]}
        >
          <Suspense fallback={<mesh><sphereGeometry args={[0.25]} /><meshStandardMaterial color="#ef4444" wireframe /></mesh>}>
            <OrganFBX
              basePath="/models/biology/Meshy_AI_Anatomical_Heart_with_0518112453_texture_fbx/"
              fbxName="Meshy_AI_Anatomical_Heart_with_0518112453_texture.fbx"
              scale={0.0075}
              position={[0, -0.3, 0]}
            />
          </Suspense>
        </Organ>

        {/* Liver - Dropped down to sit underneath the right lung */}
        <Organ
          id="liver"
          name="Liver"
          position={[-0.3, -0.15, 0.1]}
          animationType="filtering"
          activeOrgan={activeOrgan}
          setActiveOrgan={setActiveOrgan}
          labellingMode={labellingMode}
          labelDirection="left"
          labelOffset={[-0.1, 0.2, 0.1]}
        >
          <Suspense fallback={<mesh><boxGeometry args={[0.4, 0.3, 0.3]} /><meshStandardMaterial color="#991b1b" wireframe /></mesh>}>
            <OrganFBX
              basePath="/models/biology/Meshy_AI_Liver_with_Gallbladde_0518181938_texture_fbx/"
              fbxName="Meshy_AI_Liver_with_Gallbladde_0518181938_texture.fbx"
              scale={0.011}
              position={[-0.1, -0.1, 0]}
              rotation={[0, 3.14, 0]}
            />
          </Suspense>
        </Organ>

        {/* Stomach - Dropped down to sit beside the liver, under the left lung */}
        <Organ
          id="stomach"
          name="Stomach"
          position={[0.3, -0.15, 0.05]}
          animationType="churning"
          activeOrgan={activeOrgan}
          setActiveOrgan={setActiveOrgan}
          labellingMode={labellingMode}
          labelDirection="right"
          labelOffset={[0.25, -0.1, 0.1]}
        >
          <Suspense fallback={<mesh><capsuleGeometry args={[0.2, 0.3]} /><meshStandardMaterial color="#facc15" wireframe /></mesh>}>
            <OrganFBX
              basePath="/models/biology/Meshy_AI_Stomach_0518181855_texture_fbx/"
              fbxName="Meshy_AI_Stomach_0518181855_texture.fbx"
              scale={0.010}
              position={[0.1, -0.1, 0]}
              rotation={[0, 0.1, 0]}
            />
          </Suspense>
        </Organ>

        {/* Large Intestine - Dropped much further down into the lower abdomen */}
        <Organ
          id="largeIntestine"
          name="Large Intestine"
          position={[0, -2.00, 0.05]}
          animationType="digesting_slow"
          activeOrgan={activeOrgan}
          setActiveOrgan={setActiveOrgan}
          labellingMode={labellingMode}
          labelDirection="left"
          labelOffset={[-0.45, 0.1, 0.1]}
        >
          <Suspense fallback={<mesh><torusGeometry args={[0.4, 0.1, 16, 32]} /><meshStandardMaterial color="#c2410c" wireframe /></mesh>}>
            <OrganFBX
              basePath="/models/biology/Meshy_AI_Large_Intestine_Colo_0518181729_texture_fbx/"
              fbxName="Meshy_AI_Large_Intestine_Colo_0518181729_texture.fbx"
              scale={0.014}
              position={[0, 0, 0]}
              rotation={[0, 0, 0]}
            />
          </Suspense>
        </Organ>

        {/* Small Intestine - Centered inside the Large Intestine */}
        <Organ
          id="smallIntestine"
          name="Small Intestine"
          position={[0, -1.70, 0.08]}
          animationType="digesting_fast"
          activeOrgan={activeOrgan}
          setActiveOrgan={setActiveOrgan}
          labellingMode={labellingMode}
          labelDirection="right"
          labelOffset={[0.1, -0.1, 0.1]}
        >
          <group rotation={[0, 0, -3.15]}>
            <Suspense fallback={<mesh><sphereGeometry args={[0.3, 16, 16]} /><meshStandardMaterial color="#f97316" wireframe /></mesh>}>
              <OrganFBX
                basePath="/models/biology/Meshy_AI_Braided_Intestines_0518181813_texture_fbx/"
                fbxName="Meshy_AI_Braided_Intestines_0518181813_texture.fbx"
                scale={0.007}
                position={[0, 0, 0]}
                rotation={[-1.05, 0, 3.14]}
              />
            </Suspense>
          </group>
        </Organ>

      </group>

      {/* UI Overlay for Active Organ */}
      {activeOrgan && (
        <Html fullscreen zIndexRange={[100, 0]}>
          <div className="absolute right-12 top-1/2 -translate-y-1/2 bg-gray-950/90 backdrop-blur-md border border-white/20 p-6 rounded-2xl shadow-2xl w-96 pointer-events-auto flex flex-col">
            <h3 className="text-white text-2xl font-bold mb-3">
              Working Process: {organData[activeOrgan as keyof typeof organData].name}
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              {organData[activeOrgan as keyof typeof organData].process}
            </p>
            <button
              onClick={() => setActiveOrgan(null)}
              className="w-full py-3 bg-white/10 hover:bg-white/20 text-white rounded-lg transition-colors text-sm font-bold"
            >
              Stop Animation & Return to Body
            </button>
          </div>
        </Html>
      )}
    </Center>
  );
};

export default WorkingAnatomyScene;