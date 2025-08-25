import React from 'react';
import { useApp } from '../App';

export function Toolbar() {
  const { activeTool, setTool } = useApp();

  const tools = [
    {
      category: 'Basic Tools',
      tools: [
        { id: 'brush', name: 'Brush', icon: '🖌️', description: 'Freehand drawing' },
        { id: 'eraser', name: 'Eraser', icon: '🧽', description: 'Remove paint' },
        { id: 'fill', name: 'Fill', icon: '🪣', description: 'Fill areas' },
        { id: 'picker', name: 'Picker', icon: '🎨', description: 'Color picker' }
      ]
    },
    {
      category: 'Print Effects',
      tools: [
        { id: 'puffPrint', name: 'Puff', icon: '🫧', description: '3D foam effect' },
        { id: 'embroidery', name: 'Embroidery', icon: '🧵', description: 'Stitch pattern' },
        { id: 'vinyl', name: 'Vinyl', icon: '💎', description: 'Smooth vinyl' },
        { id: 'foil', name: 'Foil', icon: '✨', description: 'Metallic foil' },
        { id: 'glitter', name: 'Glitter', icon: '🌟', description: 'Sparkle effect' },
        { id: 'metallic', name: 'Metallic', icon: '🔩', description: 'Metal finish' },
        { id: 'flock', name: 'Flock', icon: '🧶', description: 'Fuzzy texture' }
      ]
    },
    {
      category: 'Advanced',
      tools: [
        { id: 'vectorPen', name: 'Vector', icon: '✏️', description: 'Vector paths' },
        { id: 'selectionTool', name: 'Select', icon: '🔍', description: 'Area selection' },
        { id: 'gradientMesh', name: 'Gradient', icon: '🌈', description: 'Color gradients' },
        { id: 'patternFill', name: 'Pattern', icon: '🔲', description: 'Pattern fills' }
      ]
    }
  ];

  return (
    <div className="toolbar">
      {/* Logo and Brand */}
      <div className="toolbar-logo">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
          <circle cx="9" cy="7" r="4"/>
          <path d="m22 21-2-2"/>
          <path d="M16 16l4 4"/>
        </svg>
        <span>NewCloset</span>
      </div>

      <div className="toolbar-divider" />

      {/* Tool Categories */}
      {tools.map((category) => (
        <div key={category.category} className="tool-group">
          <h3>{category.category}</h3>
          <div style={{ display: 'flex', gap: '8px' }}>
            {category.tools.map((tool) => (
              <button
                key={tool.id}
                className={`tool-button ${activeTool === tool.id ? 'active' : ''}`}
                onClick={() => setTool(tool.id as any)}
                title={`${tool.name}: ${tool.description}`}
              >
                <span style={{ fontSize: '20px' }}>{tool.icon}</span>
                <span>{tool.name}</span>
              </button>
            ))}
          </div>
        </div>
      ))}

      <div className="toolbar-divider" />

      {/* Quick Actions */}
      <div className="tool-group">
        <h3>Actions</h3>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="tool-button" title="Undo">
            <span style={{ fontSize: '16px' }}>↶</span>
            <span>Undo</span>
          </button>
          <button className="tool-button" title="Redo">
            <span style={{ fontSize: '16px' }}>↷</span>
            <span>Redo</span>
          </button>
        </div>
      </div>

      <div className="toolbar-divider" />

      {/* Model Management */}
      <div className="tool-group">
        <h3>Model</h3>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="tool-button" title="Manage Models">
            <span style={{ fontSize: '16px' }}>⚙️</span>
            <span>Models</span>
          </button>
          <button className="tool-button" title="Background">
            <span style={{ fontSize: '16px' }}>🖼️</span>
            <span>Background</span>
          </button>
        </div>
      </div>
    </div>
  );
}


