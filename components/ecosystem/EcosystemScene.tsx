'use client';

import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Stars } from '@react-three/drei';
import { Suspense } from 'react';
import SkillCanopy from './SkillCanopy';
import ProjectOrganisms from './ProjectOrganisms';
import ExperienceRoots from './ExperienceRoots';
import CommitPulse from './CommitPulse';

export default function EcosystemScene() {
  return (
    <Canvas
      camera={{ position: [0, 5, 15], fov: 60 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: '#0a0e1a' }}
    >
      <Suspense fallback={null}>
        {/* Lighting */}
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#00ff88" />
        <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00d4ff" />
        <spotLight
          position={[0, 20, 0]}
          angle={0.5}
          penumbra={1}
          intensity={0.8}
          castShadow
          color="#b800ff"
        />

        {/* Environment */}
        <Stars 
          radius={100} 
          depth={50} 
          count={5000} 
          factor={4} 
          saturation={0} 
          fade 
          speed={1} 
        />
        <Environment preset="night" />
        
        {/* Fog for depth */}
        <fog attach="fog" args={['#0a0e1a', 10, 50]} />

        {/* Main Ecosystem Components */}
        <SkillCanopy position={[0, 3, 0]} />
        <ProjectOrganisms />
        <ExperienceRoots position={[0, -5, 0]} />
        <CommitPulse />

        {/* Ground plane with grid effect */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -6, 0]} receiveShadow>
          <planeGeometry args={[100, 100]} />
          <meshStandardMaterial 
            color="#0a0e1a" 
            opacity={0.5} 
            transparent 
            wireframe 
          />
        </mesh>

        {/* Camera Controls */}
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={5}
          maxDistance={30}
          maxPolarAngle={Math.PI / 2}
          autoRotate={true}
          autoRotateSpeed={0.5}
        />
      </Suspense>
    </Canvas>
  );
}
