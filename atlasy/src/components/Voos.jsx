import { useMemo } from "react";
import * as THREE from "three";

function latLonToVec3(latDeg, lonDeg, radius = 1) {
  const lat = THREE.MathUtils.degToRad(latDeg);
  const lon = THREE.MathUtils.degToRad(lonDeg);
  const x = radius * Math.cos(lat) * Math.sin(lon);
  const y = radius * Math.sin(lat);
  const z = radius * Math.cos(lat) * Math.cos(lon);
  return new THREE.Vector3(x, y, z);
}

export default function Voos({ voos = [] }) {
  const group = useMemo(() => {
    const g = new THREE.Group();
    voos.slice(0, 1000).forEach((f) => {
      const a = latLonToVec3(f.origin.lat, f.origin.lon, 1.01);
      const b = latLonToVec3(f.dest.lat, f.dest.lon, 1.01);
      const curve = arco(a, b);
      const geo = new THREE.TubeGeometry(curve, 24, 0.0015, 8, false);
      const mat = new THREE.MeshBasicMaterial({
        color: "#ffcc66",
        transparent: true,
        opacity: 0.85,
      });
      const mesh = new THREE.Mesh(geo, mat);
      g.add(mesh);
    });
    return g;
  }, [voos]);

  return <primitive object={group} />;
}

function arco(a, b, height = 0.12) {
  const va = new THREE.Vector3().copy(a).normalize();
  const vb = new THREE.Vector3().copy(b).normalize();
  const mid = new THREE.Vector3().addVectors(va, vb).normalize();
  const control = new THREE.Vector3().copy(mid).multiplyScalar(1 + height);
  return new THREE.CubicBezierCurve3(va, control, control, vb);
}