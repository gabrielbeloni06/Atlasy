import { useEffect } from "react"
import * as THREE from "three"
import "../styles/home.css"

export default function Home() {
  useEffect(() => {
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x000000)

    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      2000
    )
    camera.position.z = 5

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
    renderer.setSize(window.innerWidth, window.innerHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    document.getElementById("bg").appendChild(renderer.domElement)
    const starTextureCanvas = document.createElement("canvas")
    starTextureCanvas.width = 64
    starTextureCanvas.height = 64
    const ctx = starTextureCanvas.getContext("2d")
    const gradient = ctx.createRadialGradient(32, 32, 0, 32, 32, 32)
    gradient.addColorStop(0, "rgba(255,255,255,1)")
    gradient.addColorStop(0.5, "rgba(255,255,255,0.6)")
    gradient.addColorStop(1, "rgba(255,255,255,0)")
    ctx.fillStyle = gradient
    ctx.beginPath()
    ctx.arc(32, 32, 32, 0, Math.PI * 2)
    ctx.fill()
    const starTexture = new THREE.CanvasTexture(starTextureCanvas)
    const createStars = (count, size, opacity, colorOptions, distanceRange) => {
      const geometry = new THREE.BufferGeometry()
      const positions = new Float32Array(count * 3)

      for (let i = 0; i < count; i++) {
        const r = distanceRange[0] + Math.random() * (distanceRange[1] - distanceRange[0])
        const theta = Math.random() * Math.PI * 2
        const phi = Math.acos(2 * Math.random() - 1)
        const x = r * Math.sin(phi) * Math.cos(theta)
        const y = r * Math.sin(phi) * Math.sin(theta)
        const z = r * Math.cos(phi)
        positions[i * 3] = x
        positions[i * 3 + 1] = y
        positions[i * 3 + 2] = z
      }

      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3))

      const color = colorOptions[Math.floor(Math.random() * colorOptions.length)]
      const material = new THREE.PointsMaterial({
        map: starTexture,
        color,
        size,
        transparent: true,
        opacity,
        depthWrite: false
      })

      return new THREE.Points(geometry, material)
    }

    const nearStars = createStars(
      1000,
      3.2,
      0.9,
      [0xffffff, 0xfff4e0, 0xaaccff, 0xffcccc],
      [200, 600]
    )

    const farStars = createStars(
      1500,
      2.0,
      0.6,
      [0xffffff, 0xfff4e0, 0xaaccff],
      [600, 1200]
    )

    const starsGroup = new THREE.Group()
    starsGroup.add(nearStars)
    starsGroup.add(farStars)
    scene.add(starsGroup)
    const mouse = { x: 0, y: 0 }
    window.addEventListener("mousemove", (e) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1
    })

    window.addEventListener("resize", () => {
      camera.aspect = window.innerWidth / window.innerHeight
      camera.updateProjectionMatrix()
      renderer.setSize(window.innerWidth, window.innerHeight)
    })

    let t = 0
    const animate = () => {
      requestAnimationFrame(animate)
      t += 0.02

      starsGroup.position.x += (mouse.x * 5 - starsGroup.position.x) * 0.02
      starsGroup.position.y += (mouse.y * 5 - starsGroup.position.y) * 0.02

      nearStars.rotation.y += 0.0003
      farStars.rotation.y += 0.0001

      const twinkle = 0.7 + 0.3 * Math.sin(t * 0.5)
      nearStars.material.opacity = twinkle
      farStars.material.opacity = twinkle * 0.8

      renderer.render(scene, camera)
    }
    animate()

    return () => {
      renderer.dispose()
      const bg = document.getElementById("bg")
      if (bg) while (bg.firstChild) bg.removeChild(bg.firstChild)
    }
  }, [])

  return (
    <div className="home-container">
      <div id="bg"></div>
      <div className="overlay">
        <img src="/logo.png" alt="AtlasZ Logo" className="logo" />
        <p>Explore o espaço de forma interativa</p>
        <button>Entrar</button>
      </div>
    </div>
  )
}
