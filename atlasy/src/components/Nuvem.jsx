import { useFrame } from "react";
import { useTexture } from "@react-three/drei";
import { useRef } from "react";

export default function Nuvem() {
  const tex = useTexture("/textures/clouds.png");
  const ref = useRef();

  useFrame((_s, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.01;
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[1.02, 128, 128]} />
      <meshStandardMaterial
        map={tex}
        transparent
        opacity={0.7}
        depthWrite={false}
      />
    </mesh>
  );
}