import React, { useMemo } from 'react';
import { ProductType } from '../types';
import { COLORS } from '../constants';
import { Text } from '@react-three/drei';

interface StandModelProps {
  productType: ProductType;
  area: number;
}

const StandModel: React.FC<StandModelProps> = ({ productType, area }) => {
  const dims = useMemo(() => {
    switch (productType) {
      case ProductType.CONSTRUIDO_12M2:
        return { w: 4, d: 3, h: 2.8 };
      case ProductType.CONSTRUIDO_9M2:
        return { w: 3, d: 3, h: 2.8 };
      case ProductType.APENAS_PISO:
      default:
        const side = Math.sqrt(area || 9);
        return { w: side, d: side, h: 0 };
    }
  }, [productType, area]);

  const isBuilt = productType !== ProductType.APENAS_PISO;

  return (
    <group>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[dims.w, dims.d]} />
        <meshStandardMaterial color={COLORS.floor} roughness={0.7} metalness={0.1} />
      </mesh>
      
      {/* Visual Guide Grid */}
      <gridHelper args={[20, 20, 0x4444ff, 0x222244]} position={[0, 0.01, 0]} />

      {isBuilt && (
        <>
          {/* Walls */}
          <group position={[0, dims.h / 2, 0]}>
            {/* Back Wall (Teal) */}
            <mesh position={[0, 0, -dims.d / 2 + 0.05]} castShadow receiveShadow>
              <boxGeometry args={[dims.w, dims.h, 0.1]} />
              <meshStandardMaterial color={COLORS.backWall} />
            </mesh>

            {/* Side Wall (Lime) - Left */}
            <mesh position={[-dims.w / 2 + 0.05, 0, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.1, dims.h, dims.d]} />
              <meshStandardMaterial color={COLORS.sideWall} />
            </mesh>
          </group>

          {/* Front Pilar (White) */}
          <mesh position={[-dims.w / 2 + 0.1, dims.h / 2, dims.d / 2 - 0.1]} castShadow>
            <boxGeometry args={[0.2, dims.h, 0.2]} />
            <meshStandardMaterial color={COLORS.pilar} />
          </mesh>

          {/* Top Beam */}
          <mesh position={[0, dims.h - 0.1, dims.d / 2 - 0.1]} castShadow>
             <boxGeometry args={[dims.w, 0.2, 0.15]} />
             <meshStandardMaterial color={COLORS.pilar} />
          </mesh>

          {/* Counter */}
          <group position={[dims.w / 4, 0.5, dims.d / 2 - 0.6]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[1.2, 1, 0.6]} />
              <meshStandardMaterial color={COLORS.counter} />
            </mesh>
            <Text
              position={[0, 0, 0.31]}
              fontSize={0.15}
              color="#0f172a"
              anchorX="center"
              anchorY="middle"
              maxWidth={1}
              textAlign="center"
            >
              INDEX
            </Text>
          </group>

          {/* Meeting Set */}
          <group position={[-0.4, 0, 0.2]} rotation={[0, Math.PI / 4, 0]}>
             {/* Table */}
             <mesh position={[0, 0.4, 0]} castShadow>
               <cylinderGeometry args={[0.45, 0.45, 0.05, 32]} />
               <meshStandardMaterial color={COLORS.furniture} />
             </mesh>
             <mesh position={[0, 0.2, 0]}>
                <cylinderGeometry args={[0.04, 0.04, 0.4, 16]} />
                <meshStandardMaterial color={COLORS.furniture} />
             </mesh>

             {/* 2 Chairs */}
             {[0.6, -0.6].map((z, i) => (
               <group key={i} position={[0, 0, z]} rotation={[0, z > 0 ? Math.PI : 0, 0]}>
                  <mesh position={[0, 0.25, 0]} castShadow>
                    <boxGeometry args={[0.4, 0.06, 0.4]} />
                    <meshStandardMaterial color={COLORS.furniture} />
                  </mesh>
                  <mesh position={[0, 0.55, -0.18]} castShadow>
                    <boxGeometry args={[0.4, 0.6, 0.06]} />
                    <meshStandardMaterial color={COLORS.furniture} />
                  </mesh>
               </group>
             ))}
          </group>
        </>
      )}
    </group>
  );
};

export default StandModel;