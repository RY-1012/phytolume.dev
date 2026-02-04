'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Line } from '@react-three/drei';
import * as THREE from 'three';

const experiences = [
  {
    title: 'Google AI Essentials',
    year: '2024',
    type: 'certification',
    depth: 0,
  },
  {
    title: 'Forage Virtual Experience',
    year: '2024',
    type: 'virtual-role',
    depth: 1,
  },
  {
    title: 'Machine Learning Projects',
    year: '2023-2024',
    type: 'practical',
    depth: 2,
  },
  {
    title: 'Computer Vision Research',
    year: '2023',
    type: 'research',
    depth: 3,
  },
];

function Root({ experience, index }: { experience: typeof experiences[0]; index: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const angle = (index / experiences.length) * Math.PI * 2;
  const radius = 2 + experience.depth * 0.5;
  
  const position: [number, number, number] = [
    Math.cos(angle) * radius,
    -experience.depth * 1.5,
    Math.sin(angle) * radius,
  ];

  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.getElapsedTime();
      // Gentle pulsing to show "nourishment"
      const scale = 1 + Math.sin(time * 0.5 + index) * 0.1;
      meshRef.current.scale.setScalar(scale);
    }
  });

  // Root path from center to position
  const rootPath = [
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(position[0] * 0.3, position[1] * 0.5, position[2] * 0.3),
    new THREE.Vector3(position[0], position[1], position[2]),
  ];

  return (
    <group>
      {/* Root tendril */}
      <Line
        points={rootPath}
        color="#8B4513"
        lineWidth={2}
        opacity={0.7}
        transparent
      />
      
      {/* Root node */}
      <mesh ref={meshRef} position={position} castShadow>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial
          color="#654321"
          emissive="#ffd700"
          emissiveIntensity={0.3}
          roughness={0.6}
          metalness={0.4}
        />
      </mesh>

      {/* Experience label */}
      <Text
        position={[position[0], position[1] - 0.4, position[2]]}
        fontSize={0.15}
        color="#ffd700"
        anchorX="center"
        anchorY="middle"
        maxWidth={2}
      >
        {experience.title}
      </Text>
      
      <Text
        position={[position[0], position[1] - 0.6, position[2]]}
        fontSize={0.1}
        color="#999"
        anchorX="center"
        anchorY="middle"
      >
        {experience.year}
      </Text>
    </group>
  );
}

export default function ExperienceRoots({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      // Very subtle rotation to show vitality
      groupRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.2) * 0.1;
    }
  });

  return (
    <group ref={groupRef} position={position}>
      {/* Central root mass */}
      <mesh castShadow>
        <sphereGeometry args={[0.4, 16, 16]} />
        <meshStandardMaterial
          color="#3d2817"
          roughness={0.9}
          metalness={0.1}
        />
      </mesh>

      {/* Individual experience roots */}
      {experiences.map((exp, idx) => (
        <Root key={exp.title} experience={exp} index={idx} />
      ))}

      {/* Subtle glow from accumulated knowledge */}
      <pointLight position={[0, 0, 0]} color="#ffd700" intensity={0.5} distance={5} />
    </group>
  );
}
