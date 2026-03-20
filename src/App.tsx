import { useState } from 'react'
import { GlassElement } from './assets/Liquid Glass/GlassElement'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="app-container">
      <h1 style={{ color: 'white', marginBottom: '40px' }}>
        🌊 Liquid Glass Effect Demo
      </h1>
      
      <div className="glass-grid">
        {/* Ejemplo 1: Botón básico */}
        <GlassElement
          width={200}
          height={200}
          radius={50}
          depth={10}
        >
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center',
            height: '100%',
            color: 'white',
            textAlign: 'center'
          }}>
            <h3 style={{ margin: 0 }}>Click Me</h3>
            <p style={{ fontSize: '14px', opacity: 0.9 }}>Basic Glass</p>
          </div>
        </GlassElement>

        {/* Ejemplo 2: Contador interactivo */}
        <div onClick={() => setCount(count + 1)}>
          <GlassElement
            width={220}
            height={220}
            radius={30}
            depth={15}
            strength={120}
          >
            <div style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              alignItems: 'center', 
              justifyContent: 'center',
              height: '100%',
              color: 'white',
              textAlign: 'center'
            }}>
              <h2 style={{ margin: '0 0 10px 0', fontSize: '48px' }}>{count}</h2>
              <p style={{ margin: 0, fontSize: '14px' }}>Clicks</p>
            </div>
          </GlassElement>
        </div>

        {/* Ejemplo 3: Con aberración cromática */}
        <GlassElement
          width={200}
          height={200}
          radius={100}
          depth={12}
          chromaticAberration={5}
          blur={3}
        >
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center',
            height: '100%',
            color: 'white',
            textAlign: 'center'
          }}>
            <h3 style={{ margin: 0 }}>Chromatic</h3>
            <p style={{ fontSize: '14px', opacity: 0.9 }}>Aberration</p>
          </div>
        </GlassElement>

        {/* Ejemplo 4: Cuadrado */}
        <GlassElement
          width={200}
          height={200}
          radius={20}
          depth={8}
        >
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center',
            height: '100%',
            color: 'white',
            textAlign: 'center'
          }}>
            <h3 style={{ margin: 0 }}>💎</h3>
            <p style={{ fontSize: '14px', marginTop: '10px' }}>Square Glass</p>
          </div>
        </GlassElement>

        {/* Ejemplo 5: Grande con más profundidad */}
        <GlassElement
          width={240}
          height={180}
          radius={40}
          depth={20}
          strength={150}
          blur={4}
        >
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center',
            height: '100%',
            color: 'white',
            textAlign: 'center',
            padding: '20px'
          }}>
            <h3 style={{ margin: '0 0 10px 0' }}>Deep Glass</h3>
            <p style={{ margin: 0, fontSize: '14px' }}>Más profundidad</p>
          </div>
        </GlassElement>

        {/* Ejemplo 6: Modo Debug */}
        <GlassElement
          width={200}
          height={200}
          radius={50}
          depth={10}
          debug={true}
        >
          <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            alignItems: 'center', 
            justifyContent: 'center',
            height: '100%',
            color: '#333',
            textAlign: 'center'
          }}>
            <h3 style={{ margin: 0 }}>Debug Mode</h3>
            <p style={{ fontSize: '12px', opacity: 0.7 }}>
              Displacement Map
            </p>
          </div>
        </GlassElement>
      </div>

      <div style={{ marginTop: '60px', display: 'flex', justifyContent: 'center' }}>
        <GlassElement
          width={700}
          height={100}
          radius={20}
          depth={8}
          blur={2}
        >
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            height: '100%',
            color: 'white',
            textAlign: 'center',
            padding: '20px'
          }}>
            <p style={{ margin: 0, fontSize: '14px', lineHeight: '1.6' }}>
              ✨ Este efecto funciona mejor en navegadores basados en <strong>Chromium</strong> (Chrome, Edge, etc.).
              En Firefox y Safari puede verse diferente debido a limitaciones del navegador.
            </p>
          </div>
        </GlassElement>
      </div>
    </div>
  )
}

export default App
