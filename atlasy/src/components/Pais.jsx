import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useThree } from "@react-three/fiber";
import worldGeo from "../data/world.geo.json";

function latLonToVec3(latDeg, lonDeg, radius = 1) {
  const lat = THREE.MathUtils.degToRad(latDeg);
  const lon = THREE.MathUtils.degToRad(lonDeg);
  const x = radius * Math.cos(lat) * Math.sin(lon);
  const y = radius * Math.sin(lat);
  const z = radius * Math.cos(lat) * Math.cos(lon);
  return new THREE.Vector3(x, y, z);
}

export default function Pais({ modo = "explorar", setPaisSelecionado }) {
  const groupRef = useRef();
  const { gl, camera } = useThree();

  const lines = useMemo(() => {
    const positions = [];
    worldGeo.features.forEach((f) => {
      const coords = f.geometry.coordinates;
      const type = f.geometry.type;
      const pushRing = (ring) => {
        for (let i = 0; i < ring.length - 1; i++) {
          const a = latLonToVec3(ring[i][1], ring[i][0], 1.001);
          const b = latLonToVec3(ring[i + 1][1], ring[i + 1][0], 1.001);
          positions.push(a.x, a.y, a.z, b.x, b.y, b.z);
        }
      };
      if (type === "Polygon") coords.forEach((ring) => pushRing(ring));
      else if (type === "MultiPolygon")
        coords.forEach((poly) => poly.forEach((ring) => pushRing(ring)));
    });
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute(
      "position",
      new THREE.Float32BufferAttribute(positions, 3)
    );
    const material = new THREE.LineBasicMaterial({ color: "#7fb3ff" });
    return new THREE.LineSegments(geometry, material);
  }, []);

  useEffect(() => {
    if (groupRef.current && lines) groupRef.current.add(lines);
  }, [lines]);

  useEffect(() => {
    const handleClick = (ev) => {
      if (modo !== "selecionar") return;
      const rect = gl.domElement.getBoundingClientRect();
      const mouse = new THREE.Vector2(
        ((ev.clientX - rect.left) / rect.width) * 2 - 1,
        -((ev.clientY - rect.top) / rect.height) * 2 + 1
      );
      const raycaster = new THREE.Raycaster();
      raycaster.setFromCamera(mouse, camera);
      const sphere = new THREE.Mesh(
        new THREE.SphereGeometry(1.03),
        new THREE.MeshBasicMaterial()
      );
      const itx = raycaster.intersectObject(sphere);
      if (itx.length) {
        setPaisSelecionado({ name: "País Exemplo", iso: "XXX", gdp: null });
      }
    };
    gl.domElement.addEventListener("click", handleClick);
    return () => gl.domElement.removeEventListener("click", handleClick);
  }, [gl, camera, modo, setPaisSelecionado]);

  return <group ref={groupRef} />;
}