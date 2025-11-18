import { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Center } from '@react-three/drei';
import HoodieModel from './HoodieModel';
import './App.css';

function App() {
  const [designImage, setDesignImage] = useState(null);

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file && (file.type === 'image/png' || file.type === 'image/jpeg' || file.type === 'image/jpg')) {
      const imageUrl = URL.createObjectURL(file);
      setDesignImage(imageUrl);
      console.log('Image uploaded:', imageUrl);
    } else {
      alert('Silakan upload file PNG atau JPG');
    }
  };

  const handleReset = () => {
    if (designImage) {
      URL.revokeObjectURL(designImage);
    }
    setDesignImage(null);
  };

  return (
    <div style={{ width: '100vw', height: '100vh', position: 'relative' }}>
      {/* 3D Canvas */}
      <Canvas
        camera={{ position: [0, 0, 5], fov: 50 }}
        style={{ background: '#d1d5db' }}
      >
        <Suspense fallback={null}>
          {/* Lighting */}
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} />
          
          {/* Environment for realistic lighting */}
          <Environment preset="studio" />
          
          {/* Center the model */}
          <Center>
            <HoodieModel designImage={designImage} />
          </Center>
          
          {/* Orbit Controls */}
          <OrbitControls
            enablePan={true}
            enableZoom={true}
            enableRotate={true}
            minDistance={2}
            maxDistance={10}
          />
        </Suspense>
      </Canvas>

      {/* UI Overlay */}
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 10,
        background: 'rgba(255, 255, 255, 0.95)',
        padding: '20px 30px',
        borderRadius: '12px',
        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
        textAlign: 'center',
        minWidth: '300px'
      }}>
        <h1 style={{
          margin: '0 0 15px 0',
          fontSize: '24px',
          fontWeight: 'bold',
          color: '#1f2937'
        }}>
          3D Hoodie Configurator
        </h1>
        
        <p style={{
          margin: '0 0 20px 0',
          fontSize: '14px',
          color: '#6b7280'
        }}>
          Upload desain Anda untuk ditempelkan di hoodie
        </p>

        <div style={{ display: 'flex', gap: '10px', justifyContent: 'center' }}>
          <label style={{
            display: 'inline-block',
            padding: '10px 20px',
            background: '#3b82f6',
            color: 'white',
            borderRadius: '8px',
            cursor: 'pointer',
            fontWeight: '500',
            fontSize: '14px',
            transition: 'background 0.3s'
          }}
          onMouseOver={(e) => e.target.style.background = '#2563eb'}
          onMouseOut={(e) => e.target.style.background = '#3b82f6'}
          >
            📤 Upload Desain
            <input
              type="file"
              accept="image/png, image/jpeg, image/jpg"
              onChange={handleImageUpload}
              style={{ display: 'none' }}
            />
          </label>

          {designImage && (
            <button
              onClick={handleReset}
              style={{
                padding: '10px 20px',
                background: '#ef4444',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: 'pointer',
                fontWeight: '500',
                fontSize: '14px',
                transition: 'background 0.3s'
              }}
              onMouseOver={(e) => e.target.style.background = '#dc2626'}
              onMouseOut={(e) => e.target.style.background = '#ef4444'}
            >
              🗑️ Reset
            </button>
          )}
        </div>

        {designImage && (
          <p style={{
            marginTop: '15px',
            fontSize: '12px',
            color: '#10b981',
            fontWeight: '500'
          }}>
            ✓ Desain berhasil diupload
          </p>
        )}
      </div>

      {/* Instructions */}
      <div style={{
        position: 'absolute',
        bottom: '20px',
        left: '20px',
        zIndex: 10,
        background: 'rgba(255, 255, 255, 0.9)',
        padding: '15px',
        borderRadius: '8px',
        fontSize: '12px',
        color: '#4b5563',
        maxWidth: '250px'
      }}>
        <strong>Kontrol:</strong>
        <ul style={{ margin: '5px 0 0 0', paddingLeft: '20px' }}>
          <li>Klik & drag untuk memutar</li>
          <li>Scroll untuk zoom in/out</li>
          <li>Klik kanan & drag untuk pan</li>
        </ul>
      </div>
    </div>
  );
}

export default App;
