import { Canvas } from '@react-three/fiber'
import { Suspense, useState } from 'react'
import { Html } from '@react-three/drei'
import '../styles/globo.css'

import Toolbar from '../components/Toolbar.jsx'
import Painel from '../components/Painel.jsx'
import Terra from '../components/Terra.jsx'
import Nuvem from '../components/Nuvem.jsx'
import Pais from '../components/Pais.jsx'
import PIB from '../components/PIB.jsx'
import Voos from '../components/Voos.jsx'
import Clima from '../components/Clima.jsx'

export default function Globo() {
  const [layers, setLayers] = useState({
    nuvem: true,
    pib: false,
    voos: false,
    clima: false,
  })

  const [modo, setModo] = useState('explorar')
  const [paisSelecionado, setPaisSelecionado] = useState(null)
  const toggleLayer = (key) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  return (
    <div className="globo-wrapper">
      <Toolbar
        layers={layers}
        toggleLayer={toggleLayer}
        modo={modo}
        setModo={setModo}
      />
      <Canvas
        gl={{ antialias: true, alpha: true }}
        camera={{ position: [0, 0, 3.2], fov: 50 }}
        onCreated={({ gl }) => {
          gl.setClearColor('#000000', 1)
          gl.setPixelRatio(Math.min(window.devicePixelRatio, 2))
        }}
      >
        <Suspense fallback={<Html center><div className="loader">Carregando o planeta…</div></Html>}>
          <Terra />
          {layers.nuvem && <Nuvem />}
          <Pais modo={modo} setPaisSelecionado={setPaisSelecionado} />
          {layers.pib && <PIB />}
          {layers.voos && <Voos />}
          {layers.clima && <Clima />}
        </Suspense>
      </Canvas>
      <Painel paisSelecionado={paisSelecionado} layers={layers} />
    </div>
  )
}