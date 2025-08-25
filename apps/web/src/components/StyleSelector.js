import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { PuffPrintStyle, PuffStyleManager, PUFF_STYLE_LIBRARY } from '../three/Shirt';
export const StyleSelector = ({ onStyleChange, className = '' }) => {
    const [currentStyle, setCurrentStyle] = useState(PuffStyleManager.getCurrentStyle());
    const handleStyleChange = (style) => {
        PuffStyleManager.switchStyle(style);
        setCurrentStyle(style);
        onStyleChange?.(style);
        console.log(`🎨 Style changed to: ${PUFF_STYLE_LIBRARY[style].name}`);
    };
    const getStyleIcon = (style) => {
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
    const getStyleColor = (style) => {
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
    return (_jsxs("div", { className: `style-selector ${className}`, children: [_jsxs("div", { className: "mb-4", children: [_jsx("h3", { className: "text-lg font-semibold text-gray-800 mb-2", children: "\uD83C\uDFA8 Puff Print Style" }), _jsx("p", { className: "text-sm text-gray-600", children: "Choose your preferred puff print style for different visual effects" })] }), _jsx("div", { className: "grid grid-cols-2 gap-3", children: Object.values(PUFF_STYLE_LIBRARY).map((style) => (_jsxs("button", { onClick: () => handleStyleChange(style.id), className: `
              p-3 rounded-lg border-2 transition-all duration-200 text-left
              hover:scale-105 hover:shadow-md
              ${currentStyle === style.id
                        ? `${getStyleColor(style.id)} shadow-lg`
                        : 'border-gray-200 bg-white hover:border-gray-300'}
            `, children: [_jsxs("div", { className: "flex items-center space-x-2 mb-2", children: [_jsx("span", { className: "text-xl", children: getStyleIcon(style.id) }), _jsx("span", { className: "font-medium text-gray-800", children: style.name })] }), _jsx("p", { className: "text-xs text-gray-600 leading-tight", children: style.description }), currentStyle === style.id && (_jsx("div", { className: "mt-2 pt-2 border-t border-gray-200", children: _jsxs("div", { className: "grid grid-cols-2 gap-2 text-xs", children: [_jsxs("div", { className: "text-gray-600", children: [_jsx("span", { className: "font-medium", children: "Height:" }), " ", style.displacementMultiplier] }), _jsxs("div", { className: "text-gray-600", children: [_jsx("span", { className: "font-medium", children: "Smooth:" }), " ", style.edgeSmoothing] }), _jsxs("div", { className: "text-gray-600", children: [_jsx("span", { className: "font-medium", children: "Texture:" }), " ", style.textureIntensity] }), _jsxs("div", { className: "text-gray-600", children: [_jsx("span", { className: "font-medium", children: "Light:" }), " ", style.lightingIntensity] })] }) }))] }, style.id))) }), _jsx("div", { className: "mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg", children: _jsxs("div", { className: "flex items-center space-x-2 text-blue-800", children: [_jsx("span", { className: "text-lg", children: "\uD83D\uDCA1" }), _jsxs("div", { children: [_jsx("p", { className: "text-sm font-medium", children: "Style Tips" }), _jsxs("p", { className: "text-xs", children: [currentStyle === PuffPrintStyle.SMOOTH && "Smooth style creates professional, rounded puffs perfect for modern designs.", currentStyle === PuffPrintStyle.GRANULAR && "Granular style adds fine texture and cellular structure for unique effects.", currentStyle === PuffPrintStyle.METALLIC && "Metallic style provides shiny, reflective surfaces with dramatic lighting.", currentStyle === PuffPrintStyle.SUBTLE && "Subtle style offers minimal, understated effects for delicate designs.", currentStyle === PuffPrintStyle.BOLD && "Bold style creates high-contrast, dramatic effects for statement pieces.", currentStyle === PuffPrintStyle.ORGANIC && "Organic style produces natural, flowing shapes with organic curves."] })] })] }) })] }));
};
export default StyleSelector;
