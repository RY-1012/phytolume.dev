'use client';

import { useRef, useEffect, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function CommitPulse() {
  const lightRef = useRef<THREE.PointLight>(null);
  const [commitActivity, setCommitActivity] = useState(63); // Default to known value
  
  useFrame((state) => {
    if (lightRef.current) {
      const time = state.clock.getElapsedTime();
      // Pulse intensity based on commit activity
      const baseIntensity = Math.min(commitActivity / 100, 1);
      const pulse = Math.sin(time * 2) * 0.3 + 0.7;
      lightRef.current.intensity = baseIntensity * pulse * 3;
      
      // Slight color shift
      const hue = (Math.sin(time * 0.5) * 0.1 + 0.4) % 1;
      lightRef.current.color.setHSL(hue, 0.8, 0.5);
    }
  });

  // This would be replaced with actual GitHub API data
  useEffect(() => {
    // Placeholder for GitHub API integration
    // In the real implementation, this would fetch from /api/github/activity
  }, []);

  return (
    <>
      {/* Main ecosystem health pulse */}
      <pointLight
        ref={lightRef}
        position={[0, 0, 0]}
        color="#00ff88"
        intensity={2}
        distance={20}
      />
      
      {/* Ambient health indicator */}
      <ambientLight intensity={0.1 + (commitActivity / 1000)} color="#00ff88" />
    </>
  );
}
