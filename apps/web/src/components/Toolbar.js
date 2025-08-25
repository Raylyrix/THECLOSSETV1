import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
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
    return (_jsxs("div", { className: "toolbar", children: [_jsxs("div", { className: "toolbar-logo", children: [_jsxs("svg", { viewBox: "0 0 24 24", fill: "currentColor", children: [_jsx("path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" }), _jsx("circle", { cx: "9", cy: "7", r: "4" }), _jsx("path", { d: "m22 21-2-2" }), _jsx("path", { d: "M16 16l4 4" })] }), _jsx("span", { children: "NewCloset" })] }), _jsx("div", { className: "toolbar-divider" }), tools.map((category) => (_jsxs("div", { className: "tool-group", children: [_jsx("h3", { children: category.category }), _jsx("div", { style: { display: 'flex', gap: '8px' }, children: category.tools.map((tool) => (_jsxs("button", { className: `tool-button ${activeTool === tool.id ? 'active' : ''}`, onClick: () => setTool(tool.id), title: `${tool.name}: ${tool.description}`, children: [_jsx("span", { style: { fontSize: '20px' }, children: tool.icon }), _jsx("span", { children: tool.name })] }, tool.id))) })] }, category.category))), _jsx("div", { className: "toolbar-divider" }), _jsxs("div", { className: "tool-group", children: [_jsx("h3", { children: "Actions" }), _jsxs("div", { style: { display: 'flex', gap: '8px' }, children: [_jsxs("button", { className: "tool-button", title: "Undo", children: [_jsx("span", { style: { fontSize: '16px' }, children: "\u21B6" }), _jsx("span", { children: "Undo" })] }), _jsxs("button", { className: "tool-button", title: "Redo", children: [_jsx("span", { style: { fontSize: '16px' }, children: "\u21B7" }), _jsx("span", { children: "Redo" })] })] })] }), _jsx("div", { className: "toolbar-divider" }), _jsxs("div", { className: "tool-group", children: [_jsx("h3", { children: "Model" }), _jsxs("div", { style: { display: 'flex', gap: '8px' }, children: [_jsxs("button", { className: "tool-button", title: "Manage Models", children: [_jsx("span", { style: { fontSize: '16px' }, children: "\u2699\uFE0F" }), _jsx("span", { children: "Models" })] }), _jsxs("button", { className: "tool-button", title: "Background", children: [_jsx("span", { style: { fontSize: '16px' }, children: "\uD83D\uDDBC\uFE0F" }), _jsx("span", { children: "Background" })] })] })] })] }));
}
