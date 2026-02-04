'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';

const skills = [
  { name: 'Python', color: '#3776ab', intensity: 0.9 },
  { name: 'TensorFlow', color: '#ff6f00', intensity: 0.85 },
  { name: 'Django', color: '#092e20', intensity: 0.8 },
  { name: 'PyTorch', color: '#ee4c2c', intensity: 0.75 },
  { name: 'Scikit-learn', color: '#f7931e', intensity: 0.7 },
  { name: 'Pandas', color: '#150458', intensity: 0.7 },
  { name: 'Computer Vision', color: '#00d4ff', intensity: 0.8 },
  { name: 'Deep Learning', color: '#b800ff', intensity: 0.85 },
];

function SkillLeaf({ position, skill, index }: any) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.getElapsedTime();
      // Gentle floating animation
      meshRef.current.position.y = position[1] + Math.sin(time + index) * 0.1;
      // Pulsing glow based on skill intensity
      const scale = 1 + Math.sin(time * 2 + index) * 0.1 * skill.intensity;
      meshRef.current.scale.setScalar(scale);
    }
  });

  return (
    <group position={position}>
      <mesh ref={meshRef} castShadow>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial
          color={skill.color}
          emissive={skill.color}
          emissiveIntensity={skill.intensity}
          roughness={0.3}
          metalness={0.7}
        />
      </mesh>
      <Text
        position={[0, -0.3, 0]}
        fontSize={0.15}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        {skill.name}
      </Text>
    </group>
  );
}

function Branch({ start, end, thickness }: any) {
  const direction = new THREE.Vector3().subVectors(end, start);
  const length = direction.length();
  const midpoint = new THREE.Vector3().addVectors(start, direction.multiplyScalar(0.5));
  
  return (
    <mesh position={midpoint.toArray()} castShadow>
      <cylinderGeometry args={[thickness, thickness * 0.7, length, 8]} />
      <meshStandardMaterial
        color="#2d5016"
        roughness={0.8}
        metalness={0.2}
      />
    </mesh>
  );
}

export default function SkillCanopy({ position }: { position: [number, number, number] }) {
  const branches = useMemo(() => {
    const branchData = [];
    const trunk = new THREE.Vector3(0, 0, 0);
    
    // Main trunk
    branchData.push({
      start: trunk,
      end: new THREE.Vector3(0, 2, 0),
      thickness: 0.15,
    });

    // Create branches radiating outward
    for (let i = 0; i < skills.length; i++) {
      const angle = (i / skills.length) * Math.PI * 2;
      const radius = 2 + Math.random() * 0.5;
      const height = 1.5 + Math.random() * 0.8;
      
      const branchEnd = new THREE.Vector3(
        Math.cos(angle) * radius,
        height,
        Math.sin(angle) * radius
      );
      
      branchData.push({
        start: new THREE.Vector3(0, 1.5, 0),
        end: branchEnd,
        thickness: 0.08,
      });
    }
    
    return branchData;
  }, []);

  const leafPositions = useMemo(() => {
    return skills.map((_, i) => {
      const angle = (i / skills.length) * Math.PI * 2;
      const radius = 2 + Math.random() * 0.5;
      const height = 1.5 + Math.random() * 0.8;
      
      return [
        Math.cos(angle) * radius,
        height,
        Math.sin(angle) * radius,
      ] as [number, number, number];
    });
  }, []);

  return (
    <group position={position}>
      {/* Render branches */}
      {branches.map((branch, idx) => (
        <Branch key={idx} {...branch} />
      ))}
      
      {/* Render skill leaves */}
      {skills.map((skill, idx) => (
        <SkillLeaf
          key={skill.name}
          position={leafPositions[idx]}
          skill={skill}
          index={idx}
        />
      ))}

      {/* Central glow */}
      <pointLight position={[0, 2, 0]} intensity={1.5} color="#00ff88" distance={5} />
    </group>
  );
}
