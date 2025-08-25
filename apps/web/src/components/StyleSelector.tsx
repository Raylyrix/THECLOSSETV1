import React, { useState } from 'react';
import { PuffPrintStyle, PuffStyleManager, PUFF_STYLE_LIBRARY } from '../three/Shirt';

interface StyleSelectorProps {
  onStyleChange?: (style: PuffPrintStyle) => void;
  className?: string;
}

export const StyleSelector: React.FC<StyleSelectorProps> = ({ onStyleChange, className = '' }) => {
  const [currentStyle, setCurrentStyle] = useState<PuffPrintStyle>(PuffStyleManager.getCurrentStyle());

  const handleStyleChange = (style: PuffPrintStyle) => {
    PuffStyleManager.switchStyle(style);
    setCurrentStyle(style);
    onStyleChange?.(style);
    
    console.log(`🎨 Style changed to: ${PUFF_STYLE_LIBRARY[style].name}`);
  };

  const getStyleIcon = (style: PuffPrintStyle) => {
    switch (style) {
      case PuffPrintStyle.SMOOTH:
        return '🟢';
      case PuffPrintStyle.GRANULAR:
        return '🧠';
      case PuffPrintStyle.METALLIC:
        return '✨';
      case PuffPrintStyle.SUBTLE:
        return '🌸';
      case PuffPrintStyle.BOLD:
        return '🔥';
      case PuffPrintStyle.ORGANIC:
        return '🌿';
      default:
        return '🎨';
    }
  };

  const getStyleColor = (style: PuffPrintStyle) => {
    switch (style) {
      case PuffPrintStyle.SMOOTH:
        return 'border-green-500 bg-green-50';
      case PuffPrintStyle.GRANULAR:
        return 'border-blue-500 bg-blue-50';
      case PuffPrintStyle.METALLIC:
        return 'border-yellow-500 bg-yellow-50';
      case PuffPrintStyle.SUBTLE:
        return 'border-pink-500 bg-pink-50';
      case PuffPrintStyle.BOLD:
        return 'border-red-500 bg-red-50';
      case PuffPrintStyle.ORGANIC:
        return 'border-emerald-500 bg-emerald-50';
      default:
        return 'border-gray-500 bg-gray-50';
    }
  };

  return (
    <div className={`style-selector ${className}`}>
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-800 mb-2">🎨 Puff Print Style</h3>
        <p className="text-sm text-gray-600">
          Choose your preferred puff print style for different visual effects
        </p>
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        {Object.values(PUFF_STYLE_LIBRARY).map((style) => (
          <button
            key={style.id}
            onClick={() => handleStyleChange(style.id)}
            className={`
              p-3 rounded-lg border-2 transition-all duration-200 text-left
              hover:scale-105 hover:shadow-md
              ${currentStyle === style.id 
                ? `${getStyleColor(style.id)} shadow-lg` 
                : 'border-gray-200 bg-white hover:border-gray-300'
              }
            `}
          >
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-xl">{getStyleIcon(style.id)}</span>
              <span className="font-medium text-gray-800">{style.name}</span>
            </div>
            <p className="text-xs text-gray-600 leading-tight">
              {style.description}
            </p>
            
            {currentStyle === style.id && (
              <div className="mt-2 pt-2 border-t border-gray-200">
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="text-gray-600">
                    <span className="font-medium">Height:</span> {style.displacementMultiplier}
                  </div>
                  <div className="text-gray-600">
                    <span className="font-medium">Smooth:</span> {style.edgeSmoothing}
                  </div>
                  <div className="text-gray-600">
                    <span className="font-medium">Texture:</span> {style.textureIntensity}
                  </div>
                  <div className="text-gray-600">
                    <span className="font-medium">Light:</span> {style.lightingIntensity}
                  </div>
                </div>
              </div>
            )}
          </button>
        ))}
      </div>
      
      <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
        <div className="flex items-center space-x-2 text-blue-800">
          <span className="text-lg">💡</span>
          <div>
            <p className="text-sm font-medium">Style Tips</p>
            <p className="text-xs">
              {currentStyle === PuffPrintStyle.SMOOTH && "Smooth style creates professional, rounded puffs perfect for modern designs."}
              {currentStyle === PuffPrintStyle.GRANULAR && "Granular style adds fine texture and cellular structure for unique effects."}
              {currentStyle === PuffPrintStyle.METALLIC && "Metallic style provides shiny, reflective surfaces with dramatic lighting."}
              {currentStyle === PuffPrintStyle.SUBTLE && "Subtle style offers minimal, understated effects for delicate designs."}
              {currentStyle === PuffPrintStyle.BOLD && "Bold style creates high-contrast, dramatic effects for statement pieces."}
              {currentStyle === PuffPrintStyle.ORGANIC && "Organic style produces natural, flowing shapes with organic curves."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StyleSelector;

