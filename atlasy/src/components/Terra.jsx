import { useFrame } from "react";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { useRef } from "react";

export default function Terra() {
  const meshRef = useRef();
  const [colorMap, normalMap, roughMap, nightMap] = useTexture([
    "/textures/earth_color.jpg",
    "/textures/earth_normal.jpg",
    "/textures/earth_roughness.jpg",
    "/textures/earth_night.jpg",
  ]);

  const material = new THREE.MeshPhysicalMaterial({
    map: colorMap,
    normalMap,
    roughnessMap: roughMap,
    roughness: 0.85,
    clearcoat: 0.3,
    clearcoatRoughness: 0.4,
    envMapIntensity: 0.6,
  });

  useFrame((_s, delta) => {
    if (meshRef.current) meshRef.current.rotation.y += delta * 0.015;
  });

  return (
    <>
      <mesh ref={meshRef}>
        <sphereGeometry args={[1, 128, 128]} />
        <meshPhysicalMaterial attach="material" {...material} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.002, 128, 128]} />
        <meshBasicMaterial
          map={nightMap}
          blending={THREE.AdditiveBlending}
          transparent
          opacity={0.35}
        />
      </mesh>
    </>
  );
}