import { useMemo } from "react";
import * as THREE from "three";
import worldGeo from "../data/world.geo.json";

function latLonToVec3(latDeg, lonDeg, radius = 1) {
  const lat = THREE.MathUtils.degToRad(latDeg);
  const lon = THREE.MathUtils.degToRad(lonDeg);
  const x = radius * Math.cos(lat) * Math.sin(lon);
  const y = radius * Math.sin(lat);
  const z = radius * Math.cos(lat) * Math.cos(lon);
  return new THREE.Vector3(x, y, z);
}

export default function PIB({ gdpPorIso = {}, gdpRange = [0, 1] }) {
  const group = useMemo(() => {
    const g = new THREE.Group();
    const [min, max] = gdpRange;
    const color = new THREE.Color();

    worldGeo.features.forEach((f) => {
      const iso = f.properties.ISO_A3;
      const v = gdpPorIso[iso];
      if (v == null) return;

      const t = (v - min) / (max - min + 1e-9);
      color.setHSL(0.6 - 0.6 * t, 0.85, 0.5);

      const material = new THREE.MeshBasicMaterial({
        color: color.clone(),
        transparent: true,
        opacity: 0.65,
      });

      const coords =
        f.geometry.type === "Polygon"
          ? f.geometry.coordinates[0]
          : f.geometry.coordinates[0][0];
      const shape = new THREE.Shape();
      coords.forEach(([lon, lat], i) => {
        const v3 = latLonToVec3(lat, lon, 1.003);
        const p2 = new THREE.Vector2(v3.x, v3.y);
        if (i === 0) shape.moveTo(p2.x, p2.y);
        else shape.lineTo(p2.x, p2.y);
      });
      const geo = new THREE.ShapeGeometry(shape);
      const mesh = new THREE.Mesh(geo, material);
      g.add(mesh);
    });
    return g;
  }, [gdpPorIso, gdpRange]);

  return <primitive object={group} />;
}