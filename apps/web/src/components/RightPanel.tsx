import React, { useState } from 'react';
import { useApp } from '../App';
import StyleSelector from './StyleSelector';

export function RightPanel() {
  const {
    brushColor,
    setBrushColor,
    brushSize,
    setBrushSize,
    brushOpacity,
    setBrushOpacity,
    activePrintEffect,
    setActivePrintEffect,
    activeMaterial,
    setActiveMaterial,
    recentColors,
    printEffectPresets
  } = useApp();

  const [importFormat, setImportFormat] = useState<'png' | 'svg' | 'jpeg' | 'ai'>('png');
  const [autoBreakdown, setAutoBreakdown] = useState(false);
  const [importedImages, setImportedImages] = useState<any[]>([]);
  const [selectedImageId, setSelectedImageId] = useState<string | null>(null);
  const [breakdownRegions, setBreakdownRegions] = useState<any[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const { brushStrokeMode, setBrushStrokeMode } = useApp();

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files) {
      // Handle image upload logic
      console.log('Images uploaded:', files);
    }
  };

  const handleImageDrop = (event: React.DragEvent) => {
    event.preventDefault();
    const files = event.dataTransfer.files;
    if (files) {
      // Handle image drop logic
      console.log('Images dropped:', files);
    }
  };

  const handleAIBreakdown = async () => {
    setIsAnalyzing(true);
    setAnalysisProgress(0);
    
    // Simulate AI analysis progress
    for (let i = 0; i <= 100; i += 10) {
      setAnalysisProgress(i);
      await new Promise(resolve => setTimeout(resolve, 200));
    }
    
    // Simulate results
    setBreakdownRegions([
      { id: 'region_1', name: 'Text Area', type: 'text', recommendedEffect: 'puff' },
      { id: 'region_2', name: 'Logo', type: 'graphic', recommendedEffect: 'embroidery' },
      { id: 'region_3', name: 'Background', type: 'pattern', recommendedEffect: 'vinyl' }
    ]);
    
    setIsAnalyzing(false);
  };

  return (
    <div className="right-panel">
      {/* Brush Settings */}
      <div className="panel-section">
        <h3>Brush Settings</h3>
        
        {/* Color Picker */}
        <div className="form-group">
          <label>Color</label>
          <div className="color-swatches">
            {recentColors.map((color, index) => (
              <button
                key={index}
                className={`color-swatch ${brushColor === color ? 'active' : ''}`}
                style={{ backgroundColor: color }}
                onClick={() => setBrushColor(color)}
                title={color}
              />
            ))}
          </div>
          <input
            type="color"
            value={brushColor}
            onChange={(e) => setBrushColor(e.target.value)}
            className="form-control"
          />
        </div>
        
        {/* Brush Size */}
        <div className="form-group">
          <label>Size: {brushSize}px</label>
          <input
            type="range"
            min="1"
            max="100"
            value={brushSize}
            onChange={(e) => setBrushSize(Number(e.target.value))}
            className="form-control"
          />
        </div>
        
        {/* Brush Opacity */}
        <div className="form-group">
          <label>Opacity: {Math.round(brushOpacity * 100)}%</label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={brushOpacity}
            onChange={(e) => setBrushOpacity(Number(e.target.value))}
            className="form-control"
          />
        </div>
        
        {/* Brush Stroke Mode */}
        <div className="form-group">
          <label>Stroke Mode</label>
          <select
            value={brushStrokeMode}
            onChange={(e) => setBrushStrokeMode(e.target.value as any)}
            className="form-control"
          >
            <option value="continuous">Continuous Lines</option>
            <option value="dots">Dots</option>
            <option value="dashes">Dashes</option>
            <option value="pattern">Pattern</option>
          </select>
        </div>
      </div>

      {/* Print Effects Section */}
      <div className="panel-section">
        <h3>
          <span>🖨️</span>
          Print Effects
        </h3>
        
        <div className="form-group">
          <label>Active Effect</label>
          <div style={{ padding: '12px', background: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '6px', marginBottom: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
              <span style={{ fontSize: '20px' }}>🫧</span>
              <span style={{ fontWeight: '600' }}>{activePrintEffect.type}</span>
            </div>
            <div style={{ fontSize: '12px', color: '#64748b' }}>
              Click and drag on the 3D model to apply this effect
            </div>
          </div>
        </div>

        <div className="print-effect-grid">
          {printEffectPresets.map((preset) => (
            <div
              key={preset.id}
              className={`print-effect-card ${activePrintEffect.type === preset.effect.type ? 'active' : ''}`}
              onClick={() => setActivePrintEffect(preset.effect)}
            >
              <div className="print-effect-icon">{preset.icon}</div>
              <div className="print-effect-name">{preset.name}</div>
              <div className="print-effect-desc">{preset.description}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Style Selection Section */}
      <div className="panel-section">
        <StyleSelector />
      </div>

      {/* Material Properties Section */}
      <div className="panel-section">
        <h3>
          <span>🧵</span>
          Material Properties
        </h3>
        
        <div className="form-group">
          <label>Fabric Type</label>
          <select
            className="form-control"
            value={activeMaterial.type}
            onChange={(e) => setActiveMaterial({ ...activeMaterial, type: e.target.value as any })}
          >
            <option value="cotton">Cotton</option>
            <option value="polyester">Polyester</option>
            <option value="silk">Silk</option>
            <option value="denim">Denim</option>
            <option value="wool">Wool</option>
          </select>
        </div>

        <div className="form-group">
          <label>Roughness: {activeMaterial.roughness}</label>
          <div className="slider-group">
            <input
              type="range"
              className="slider"
              min="0"
              max="1"
              step="0.01"
              value={activeMaterial.roughness}
              onChange={(e) => setActiveMaterial({ ...activeMaterial, roughness: Number(e.target.value) })}
            />
            <span className="slider-value">{activeMaterial.roughness.toFixed(2)}</span>
          </div>
        </div>

        <div className="form-group">
          <label>Metallic: {activeMaterial.metallic}</label>
          <div className="slider-group">
            <input
              type="range"
              className="slider"
              min="0"
              max="1"
              step="0.01"
              value={activeMaterial.metallic}
              onChange={(e) => setActiveMaterial({ ...activeMaterial, metallic: Number(e.target.value) })}
            />
            <span className="slider-value">{activeMaterial.metallic.toFixed(2)}</span>
          </div>
        </div>
      </div>

      {/* Image Import Section */}
      <div className="panel-section">
        <h3>
          <span>📷</span>
          Image Import & AI Breakdown
        </h3>
        
        <div className="form-group">
          <label>Import Format</label>
          <select
            className="form-control"
            value={importFormat}
            onChange={(e) => setImportFormat(e.target.value as any)}
          >
            <option value="png">PNG</option>
            <option value="svg">SVG</option>
            <option value="jpeg">JPEG</option>
            <option value="ai">AI</option>
          </select>
        </div>

        <div className="form-group">
          <label>
            <input
              type="checkbox"
              checked={autoBreakdown}
              onChange={(e) => setAutoBreakdown(e.target.checked)}
              style={{ marginRight: '8px' }}
            />
            Auto AI Breakdown
          </label>
        </div>

        <div
          className={`drag-drop-zone ${isAnalyzing ? 'dragover' : ''}`}
          onDrop={handleImageDrop}
          onDragOver={(e) => e.preventDefault()}
        >
          <div className="drag-drop-icon">📁</div>
          <div className="drag-drop-text">Drag & Drop Images Here</div>
          <div className="drag-drop-hint">Supports PNG, SVG, JPEG, AI formats</div>
          <input
            type="file"
            multiple
            accept="image/*,.svg,.ai"
            onChange={handleImageUpload}
            style={{ display: 'none' }}
            id="image-upload"
          />
          <button className="btn primary" onClick={() => document.getElementById('image-upload')?.click()}>
            Browse Files
          </button>
        </div>

        {isAnalyzing && (
          <div style={{ marginTop: '16px', textAlign: 'center' }}>
            <div style={{ fontSize: '14px', marginBottom: '8px' }}>AI Analysis in Progress...</div>
            <div style={{ width: '100%', height: '4px', background: '#e2e8f0', borderRadius: '2px', overflow: 'hidden' }}>
              <div
                style={{
                  width: `${analysisProgress}%`,
                  height: '100%',
                  background: '#3b82f6',
                  transition: 'width 0.2s ease'
                }}
              />
            </div>
            <div style={{ fontSize: '12px', color: '#64748b', marginTop: '4px' }}>{analysisProgress}%</div>
          </div>
        )}

        {!isAnalyzing && breakdownRegions.length > 0 && (
          <div style={{ marginTop: '16px' }}>
            <div style={{ fontSize: '14px', fontWeight: '600', marginBottom: '8px' }}>AI Analysis Results:</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {breakdownRegions.map((region) => (
                <div
                  key={region.id}
                  style={{
                    padding: '8px 12px',
                    background: '#f8fafc',
                    border: '1px solid #e2e8f0',
                    borderRadius: '6px',
                    fontSize: '12px'
                  }}
                >
                  <div style={{ fontWeight: '600', marginBottom: '4px' }}>{region.name}</div>
                  <div style={{ color: '#64748b' }}>
                    Type: {region.type} | Recommended: {region.recommendedEffect}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        <button
          className="btn primary"
          onClick={handleAIBreakdown}
          disabled={isAnalyzing}
          style={{ marginTop: '16px', width: '100%' }}
        >
          {isAnalyzing ? 'Analyzing...' : 'AI Breakdown'}
        </button>
      </div>

      {/* Advanced Tools Section */}
      <div className="panel-section">
        <h3>
          <span>⚡</span>
          Advanced Tools
        </h3>
        
        <div className="advanced-tools">
          <button className="advanced-tool-btn">Vector Pen</button>
          <button className="advanced-tool-btn">Selection</button>
          <button className="advanced-tool-btn">Gradient</button>
          <button className="advanced-tool-btn">Pattern</button>
          <button className="advanced-tool-btn">Symmetry</button>
          <button className="advanced-tool-btn">Clone</button>
          <button className="advanced-tool-btn">Liquify</button>
          <button className="advanced-tool-btn">Warp</button>
        </div>
      </div>

      {/* Performance Settings Section */}
      <div className="panel-section">
        <h3>
          <span>⚙️</span>
          Performance Settings
        </h3>
        
        <div className="performance-settings">
          <div className="performance-option active">
            <div className="performance-label">Draft</div>
            <div className="performance-desc">Fast preview</div>
          </div>
          <div className="performance-option">
            <div className="performance-label">Normal</div>
            <div className="performance-desc">Balanced</div>
          </div>
          <div className="performance-option">
            <div className="performance-label">High</div>
            <div className="performance-desc">Quality</div>
          </div>
          <div className="performance-option">
            <div className="performance-label">Ultra</div>
            <div className="performance-desc">Best quality</div>
          </div>
        </div>
      </div>
    </div>
  );
}


