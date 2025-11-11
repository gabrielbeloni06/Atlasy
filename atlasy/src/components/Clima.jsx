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

export default function Clima({ eventos = [] }) {
  const group = useMemo(() => {
    const g = new THREE.Group();
    eventos.forEach((e) => {
      const pos = latLonToVec3(e.lat, e.lon, 1.04);
      const spriteMat = new THREE.SpriteMaterial({
        color: e.tipo === "tempestade" ? "#ff3333" : "#66ccff",
        opacity: 0.9,
        transparent: true,
      });
      const s = new THREE.Sprite(spriteMat);
      s.position.copy(pos);
      s.scale.setScalar(0.03 + 0.02 * (e.intensidade || 1));
      g.add(s);
    });
    return g;
  }, [eventos]);

  return <primitive object={group} />;
}