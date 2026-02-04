'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

const projects = [
  {
    name: 'YOLOv4 Food Detection',
    type: 'predator',
    color: '#ff4444',
    position: [-4, 0, 2] as [number, number, number],
    description: 'Real-time object detection',
  },
  {
    name: 'ML Business Dashboard',
    type: 'coral',
    color: '#00d4ff',
    position: [4, 0, 2] as [number, number, number],
    description: 'Data analytics platform',
  },
  {
    name: 'Django LMS',
    type: 'hive',
    color: '#ffd700',
    position: [0, 0, -4] as [number, number, number],
    description: 'Learning management system',
  },
];

function PredatorOrganism({ project }: { project: typeof projects[0] }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const trailRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.getElapsedTime();
      // Fast, predatory movement
      meshRef.current.position.x = project.position[0] + Math.sin(time * 2) * 2;
      meshRef.current.position.z = project.position[2] + Math.cos(time * 2) * 2;
      meshRef.current.rotation.y = time * 2;
    }
    
    if (trailRef.current) {
      trailRef.current.rotation.z = state.clock.getElapsedTime();
    }
  });

  return (
    <group>
      <mesh ref={meshRef} castShadow position={project.position}>
        {/* Sleek, angular predator shape */}
        <coneGeometry args={[0.5, 1.5, 4]} />
        <meshStandardMaterial
          color={project.color}
          emissive={project.color}
          emissiveIntensity={0.8}
          metalness={0.9}
          roughness={0.1}
        />
        <pointLight color={project.color} intensity={2} distance={3} />
      </mesh>
      
      {/* Motion trail effect */}
      <group ref={trailRef}>
        {[...Array(3)].map((_, i) => (
          <mesh key={i} position={[0, 0, -i * 0.3]}>
            <sphereGeometry args={[0.1 - i * 0.03, 8, 8]} />
            <meshBasicMaterial
              color={project.color}
              transparent
              opacity={0.3 - i * 0.1}
            />
          </mesh>
        ))}
      </group>
      
      <Text
        position={[project.position[0], project.position[1] - 1.5, project.position[2]]}
        fontSize={0.2}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        {project.name}
      </Text>
    </group>
  );
}

function CoralOrganism({ project }: { project: typeof projects[0] }) {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      const time = state.clock.getElapsedTime();
      // Gentle pulsating movement
      groupRef.current.scale.setScalar(1 + Math.sin(time * 2) * 0.15);
      groupRef.current.rotation.y = Math.sin(time * 0.5) * 0.3;
    }
  });

  return (
    <group ref={groupRef} position={project.position}>
      {/* Multiple coral branches */}
      {[...Array(6)].map((_, i) => {
        const angle = (i / 6) * Math.PI * 2;
        const radius = 0.4;
        return (
          <mesh
            key={i}
            position={[
              Math.cos(angle) * radius,
              Math.sin(i * 0.5) * 0.3,
              Math.sin(angle) * radius,
            ]}
            castShadow
          >
            <MeshDistortMaterial
              color={project.color}
              emissive={project.color}
              emissiveIntensity={0.6}
              distort={0.4}
              speed={2}
              roughness={0.4}
            />
            <sphereGeometry args={[0.3, 16, 16]} />
          </mesh>
        );
      })}
      
      {/* Central core */}
      <mesh castShadow>
        <octahedronGeometry args={[0.4, 0]} />
        <meshStandardMaterial
          color={project.color}
          emissive={project.color}
          emissiveIntensity={0.9}
          metalness={0.8}
          roughness={0.2}
        />
      </mesh>
      
      <pointLight color={project.color} intensity={2} distance={4} />
      
      <Text
        position={[0, -1.5, 0]}
        fontSize={0.2}
        color="#ffffff"
        anchorX="center"
      >
        {project.name}
      </Text>
    </group>
  );
}

function HiveOrganism({ project }: { project: typeof projects[0] }) {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <group ref={groupRef} position={project.position}>
      {/* Hexagonal hive structure */}
      {[...Array(3)].map((_, layer) => (
        <group key={layer} position={[0, layer * 0.4, 0]}>
          {[...Array(6)].map((_, i) => {
            const angle = (i / 6) * Math.PI * 2 + (layer * Math.PI / 6);
            const radius = 0.6 - layer * 0.1;
            return (
              <mesh
                key={i}
                position={[
                  Math.cos(angle) * radius,
                  0,
                  Math.sin(angle) * radius,
                ]}
                castShadow
              >
                <boxGeometry args={[0.25, 0.25, 0.25]} />
                <meshStandardMaterial
                  color={project.color}
                  emissive={project.color}
                  emissiveIntensity={0.5 - layer * 0.1}
                  metalness={0.6}
                  roughness={0.4}
                />
              </mesh>
            );
          })}
        </group>
      ))}
      
      <pointLight color={project.color} intensity={1.5} distance={4} />
      
      <Text
        position={[0, -1.5, 0]}
        fontSize={0.2}
        color="#ffffff"
        anchorX="center"
      >
        {project.name}
      </Text>
    </group>
  );
}

export default function ProjectOrganisms() {
  return (
    <group>
      {projects.map((project) => {
        switch (project.type) {
          case 'predator':
            return <PredatorOrganism key={project.name} project={project} />;
          case 'coral':
            return <CoralOrganism key={project.name} project={project} />;
          case 'hive':
            return <HiveOrganism key={project.name} project={project} />;
          default:
            return null;
        }
      })}
    </group>
  );
}
