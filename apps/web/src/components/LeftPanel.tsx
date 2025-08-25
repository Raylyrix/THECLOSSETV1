import React from 'react';
import { useApp } from '../App';

export function LeftPanel() {
  const {
    modelChoice,
    setModelChoice,
    openModelManager,
    generateBaseLayer,
    backgroundScene,
    openBackgroundManager,
    backgroundIntensity,
    setBackgroundIntensity,
    backgroundRotation,
    setBackgroundRotation,
    layers,
    activeLayerId,
    setActiveLayerId,
    addLayer
  } = useApp();

  return (
    <div className="left-panel">
      {/* Model Choice Section */}
      <div className="panel-section">
        <h3>
          <span>🎯</span>
          Model Choice
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <button 
            className={`btn ${modelChoice === 'tshirt' ? 'active' : ''}`} 
            onClick={() => setModelChoice('tshirt')}
          >
            👕 T-Shirt
          </button>
          <button 
            className={`btn ${modelChoice === 'sphere' ? 'active' : ''}`} 
            onClick={() => setModelChoice('sphere')}
          >
            🔵 Sphere
          </button>
          <button 
            className={`btn ${modelChoice === 'custom' ? 'active' : ''}`} 
            onClick={() => setModelChoice('custom')}
          >
            📁 Custom
          </button>
          <button className="btn primary" onClick={openModelManager}>
            ⚙️ Manage Models
          </button>
        </div>
      </div>

      {/* Background Scene Section */}
      <div className="panel-section">
        <h3>
          <span>🖼️</span>
          Background Scene
        </h3>
        <div style={{ marginBottom: '16px' }}>
          <div style={{ fontSize: '12px', color: '#64748b', marginBottom: '8px' }}>
            Current: {backgroundScene}
          </div>
          <button className="btn primary" onClick={openBackgroundManager}>
            🎨 Change Background
          </button>
        </div>
        
        <div className="form-group">
          <label>Intensity</label>
          <div className="slider-group">
            <input
              type="range"
              className="slider"
              min="0"
              max="2"
              step="0.1"
              value={backgroundIntensity}
              onChange={(e) => setBackgroundIntensity(parseFloat(e.target.value))}
            />
            <span className="slider-value">{backgroundIntensity.toFixed(1)}</span>
          </div>
        </div>

        <div className="form-group">
          <label>Rotation</label>
          <div className="slider-group">
            <input
              type="range"
              className="slider"
              min="0"
              max="360"
              step="1"
              value={backgroundRotation}
              onChange={(e) => setBackgroundRotation(parseFloat(e.target.value))}
            />
            <span className="slider-value">{backgroundRotation}°</span>
          </div>
        </div>
      </div>

      {/* Layers Section */}
      <div className="panel-section">
        <h3>
          <span>📚</span>
          Layers
        </h3>
        <div style={{ marginBottom: '16px' }}>
          <button className="btn primary" onClick={() => addLayer()}>
            ➕ Add Layer
          </button>
          <button className="btn" onClick={generateBaseLayer}>
            🎨 Generate Base
          </button>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {layers.map((layer) => (
            <div
              key={layer.id}
              className={`layer-item ${activeLayerId === layer.id ? 'active' : ''}`}
              onClick={() => setActiveLayerId(layer.id)}
            >
              <div className="layer-visibility">
                {layer.visible ? '👁️' : '👁️‍🗨️'}
              </div>
              <div className="layer-name">{layer.name}</div>
              <div className="layer-actions">
                <button className="layer-action-btn" title="Delete">
                  🗑️
                </button>
                <button className="layer-action-btn" title="Duplicate">
                  📋
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Export Section */}
      <div className="panel-section">
        <h3>
          <span>💾</span>
          Export
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <button className="btn primary">
            🖼️ Export Texture PNG
          </button>
          <button className="btn">
            📦 Export GLB
          </button>
        </div>
      </div>

      {/* Decals Section */}
      <div className="panel-section">
        <h3>
          <span>🖼️</span>
          Decals (Images)
        </h3>
        <div style={{ fontSize: '12px', color: '#64748b', textAlign: 'center', padding: '20px' }}>
          Drag & drop images here to add as decals
        </div>
      </div>
    </div>
  );
}


