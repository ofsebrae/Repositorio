import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, ContactShadows } from '@react-three/drei';
import StandModel from './StandModel';
import { ProductType } from '../types';

interface ThreeSceneProps {
  productType: ProductType;
  area: number;
}

const ThreeScene: React.FC<ThreeSceneProps> = ({ productType, area }) => {
  return (
    <Canvas 
      shadows 
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
    >
      <PerspectiveCamera makeDefault position={[12, 10, 12]} fov={35} />
      
      <Suspense fallback={null}>
        <group position={[0, -1, 0]}>
          <StandModel productType={productType} area={area} />
          <ContactShadows 
            position={[0, 0, 0]} 
            opacity={0.4} 
            scale={20} 
            blur={2} 
            far={4.5} 
          />
        </group>
        <Environment preset="city" />
      </Suspense>

      <ambientLight intensity={0.8} />
      <directionalLight 
        position={[10, 10, 5]} 
        intensity={1} 
        castShadow 
        shadow-mapSize={[1024, 1024]}
      />
      <pointLight position={[-10, 5, -10]} intensity={0.5} color="#4444ff" />
      
      <OrbitControls 
        makeDefault 
        minPolarAngle={Math.PI / 6} 
        maxPolarAngle={Math.PI / 2.1} 
        minDistance={6}
        maxDistance={20}
        enableDamping={true}
        target={[0, 0.5, 0]}
      />
    </Canvas>
  );
};

export default ThreeScene;