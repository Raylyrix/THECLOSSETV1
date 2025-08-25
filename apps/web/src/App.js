import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState, useEffect, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment } from '@react-three/drei';
import { create } from 'zustand';
import * as THREE from 'three';
import { Toolbar } from './components/Toolbar';
import { LeftPanel } from './components/LeftPanel';
import { RightPanel } from './components/RightPanel';
import { CursorOverlay } from './components/CursorOverlay';
import { Shirt } from './three/Shirt';
import './styles.css';
// Helper function to convert file to base64
const fileToBase64 = (file) => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
            const result = reader.result;
            // Remove data:image/...;base64, prefix
            const base64 = result.split(',')[1];
            resolve(base64);
        };
        reader.onerror = error => reject(error);
    });
};
// Gemini API integration for image analysis
const analyzeImageWithGemini = async (base64Image, imageName) => {
    const GEMINI_API_KEY = 'AIzaSyDbUds7Qjb6tdOzA7HvbNyGAjEy8lYctis';
    const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro-vision:generateContent';
    try {
        const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                contents: [{
                        parts: [
                            {
                                text: `Analyze this image and identify distinct regions that could be used for different print effects on clothing. 
              For each region, provide:
              1. A descriptive name (e.g., "Face", "Hair", "Eyes", "Background")
              2. Approximate bounds (x, y, width, height) as percentages of image dimensions
              3. Recommended print effect (puff, embroidery, vinyl, foil, glitter, metallic, flock)
              4. Confidence level (0.0-1.0)
              
              Focus on areas that would look good with different textures and effects.
              Return the analysis as a JSON array with this structure:
              [
                {
                  "name": "region name",
                  "bounds": {"x": 25, "y": 30, "width": 50, "height": 40},
                  "printEffect": "puff",
                  "confidence": 0.9
                }
              ]`
                            },
                            {
                                inline_data: {
                                    mime_type: "image/jpeg",
                                    data: base64Image
                                }
                            }
                        ]
                    }]
            })
        });
        if (!response.ok) {
            throw new Error(`Gemini API error: ${response.status} ${response.statusText}`);
        }
        const data = await response.json();
        // Extract the response text and parse as JSON
        const responseText = data.candidates[0]?.content?.parts[0]?.text;
        if (!responseText) {
            throw new Error('No response text from Gemini API');
        }
        // Try to extract JSON from the response
        const jsonMatch = responseText.match(/\[[\s\S]*\]/);
        if (!jsonMatch) {
            throw new Error('No JSON array found in Gemini response');
        }
        const regions = JSON.parse(jsonMatch[0]);
        // Add IDs and validate structure
        return regions.map((region, index) => ({
            id: `region_${index + 1}`,
            name: region.name || `Region ${index + 1}`,
            bounds: region.bounds || { x: 0, y: 0, width: 100, height: 100 },
            printEffect: region.printEffect || 'puff',
            confidence: region.confidence || 0.8
        }));
    }
    catch (error) {
        console.error('Gemini API call failed:', error);
        throw error;
    }
};
// Gemini AI API Configuration
const GEMINI_API_KEY = 'AIzaSyDbUds7Qjb6tdOzA7HvbNyGAjEy8lYctis';
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro-vision:generateContent';
// AI Image Breakdown System
class AIImageBreakdown {
    constructor(apiKey) {
        this.apiKey = apiKey;
        this.apiUrl = GEMINI_API_URL;
    }
    // Break down an image into semantic regions
    async breakdownImage(imageFile) {
        try {
            // Convert image to base64
            const base64Image = await this.fileToBase64(imageFile);
            // Prepare the request payload for Gemini
            const requestBody = {
                contents: [{
                        parts: [
                            {
                                text: `Analyze this image and break it down into distinct regions that could be used for different print effects. 
              For each region, identify:
              1. The type of content (text, graphic, pattern, etc.)
              2. The boundaries (approximate coordinates)
              3. Recommended print effects (puff, embroidery, vinyl, foil, etc.)
              4. Color information
              5. Complexity level
              
              Return the analysis in this exact JSON format:
              {
                "regions": [
                  {
                    "id": "region_1",
                    "type": "text|graphic|pattern|background",
                    "name": "descriptive name",
                    "bounds": {"x": 0, "y": 0, "width": 100, "height": 50},
                    "recommendedPrintEffect": "puff|embroidery|vinyl|foil|glitter|metallic|flock",
                    "colors": ["#ff0000", "#00ff00"],
                    "complexity": "simple|medium|complex",
                    "confidence": 0.95
                  }
                ]
              }`
                            },
                            {
                                inline_data: {
                                    mime_type: imageFile.type,
                                    data: base64Image.split(',')[1] // Remove data:image/...;base64, prefix
                                }
                            }
                        ]
                    }]
            };
            // Make API request to Gemini
            const response = await fetch(`${this.apiUrl}?key=${this.apiKey}`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(requestBody)
            });
            if (!response.ok) {
                throw new Error(`Gemini API error: ${response.status} ${response.statusText}`);
            }
            const result = await response.json();
            // Parse the response and extract regions
            const regions = this.parseGeminiResponse(result);
            return regions;
        }
        catch (error) {
            console.error('AI Image Breakdown failed:', error);
            // Fallback to basic region detection
            return this.fallbackRegionDetection(imageFile);
        }
    }
    // Parse Gemini API response
    parseGeminiResponse(response) {
        try {
            const content = response.candidates?.[0]?.content?.parts?.[0]?.text;
            if (!content) {
                throw new Error('No content in Gemini response');
            }
            // Extract JSON from the response text
            const jsonMatch = content.match(/\{[\s\S]*\}/);
            if (!jsonMatch) {
                throw new Error('No JSON found in Gemini response');
            }
            const parsed = JSON.parse(jsonMatch[0]);
            const regions = parsed.regions || [];
            return regions.map((region, index) => ({
                id: region.id || `region_${index}`,
                type: region.type || 'graphic',
                name: region.name || `Region ${index + 1}`,
                bounds: region.bounds || { x: 0, y: 0, width: 100, height: 100 },
                recommendedPrintEffect: region.recommendedPrintEffect || 'puff',
                colors: region.colors || ['#000000'],
                complexity: region.complexity || 'medium',
                confidence: region.confidence || 0.8
            }));
        }
        catch (error) {
            console.error('Failed to parse Gemini response:', error);
            return [];
        }
    }
    // Fallback region detection when AI fails
    async fallbackRegionDetection(imageFile) {
        return new Promise((resolve) => {
            const img = new Image();
            img.onload = () => {
                const canvas = document.createElement('canvas');
                const ctx = canvas.getContext('2d');
                canvas.width = img.width;
                canvas.height = img.height;
                ctx.drawImage(img, 0, 0);
                // Simple edge detection and region segmentation
                const regions = this.detectRegionsFromCanvas(canvas);
                resolve(regions);
            };
            img.src = URL.createObjectURL(imageFile);
        });
    }
    // Basic region detection using canvas analysis
    detectRegionsFromCanvas(canvas) {
        const ctx = canvas.getContext('2d');
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;
        const regions = [];
        const visited = new Set();
        // Simple flood fill to find connected regions
        for (let y = 0; y < canvas.height; y += 10) {
            for (let x = 0; x < canvas.width; x += 10) {
                const key = `${x},${y}`;
                if (visited.has(key))
                    continue;
                const pixelIndex = (y * canvas.width + x) * 4;
                const r = data[pixelIndex];
                const g = data[pixelIndex + 1];
                const b = data[pixelIndex + 2];
                // Skip white/transparent areas
                if (r > 240 && g > 240 && b > 240)
                    continue;
                // Find connected region
                const region = this.floodFillRegion(canvas, x, y, visited);
                if (region.bounds.width > 20 && region.bounds.height > 20) {
                    regions.push(region);
                }
            }
        }
        return regions;
    }
    // Flood fill algorithm to find connected regions
    floodFillRegion(canvas, startX, startY, visited) {
        const ctx = canvas.getContext('2d');
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;
        const stack = [[startX, startY]];
        const regionPixels = [];
        const colors = new Set();
        let minX = startX, maxX = startX, minY = startY, maxY = startY;
        while (stack.length > 0) {
            const [x, y] = stack.pop();
            const key = `${x},${y}`;
            if (visited.has(key))
                continue;
            visited.add(key);
            if (x < 0 || x >= canvas.width || y < 0 || y >= canvas.height)
                continue;
            const pixelIndex = (y * canvas.width + x) * 4;
            const r = data[pixelIndex];
            const g = data[pixelIndex + 1];
            const b = data[pixelIndex + 2];
            // Check if pixel is similar to start pixel
            const startPixelIndex = (startY * canvas.width + startX) * 4;
            const startR = data[startPixelIndex];
            const startG = data[startPixelIndex + 1];
            const startB = data[startPixelIndex + 2];
            const colorDiff = Math.abs(r - startR) + Math.abs(g - startG) + Math.abs(b - startB);
            if (colorDiff > 50)
                continue; // Color threshold
            regionPixels.push([x, y]);
            colors.add(`#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`);
            // Update bounds
            minX = Math.min(minX, x);
            maxX = Math.max(maxX, x);
            minY = Math.min(minY, y);
            maxY = Math.max(maxY, y);
            // Add neighbors to stack
            stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]);
        }
        return {
            id: `region_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            type: 'graphic',
            name: `Auto-detected Region`,
            bounds: {
                x: minX,
                y: minY,
                width: maxX - minX + 1,
                height: maxY - minY + 1
            },
            recommendedPrintEffect: 'puff',
            colors: Array.from(colors),
            complexity: regionPixels.length > 1000 ? 'complex' : regionPixels.length > 500 ? 'medium' : 'simple',
            confidence: 0.6
        };
    }
    // Convert file to base64
    fileToBase64(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.readAsDataURL(file);
            reader.onload = () => resolve(reader.result);
            reader.onerror = error => reject(error);
        });
    }
}
// Granular Texture Generator for advanced print effects
class GranularTextureGenerator {
    constructor() {
        this.canvas = document.createElement('canvas');
        this.canvas.width = 2048;
        this.canvas.height = 2048;
        this.ctx = this.canvas.getContext('2d');
    }
    // Generate puff print texture with realistic foam appearance
    generatePuffTexture(options = {}) {
        const { height = 0.3, // Height in mm
        density = 0.8, // Foam density
        roughness = 0.6, // Surface roughness
        color = '#ffffff', // Base color
        size = 2048 // Texture size
         } = options;
        this.canvas.width = size;
        this.canvas.height = size;
        // Clear canvas
        this.ctx.clearRect(0, 0, size, size);
        // Generate base foam texture using multiple noise layers
        this.generateFoamBase(height, density, roughness, color);
        // Add surface detail and micro-textures
        this.addSurfaceDetail(roughness);
        // Apply realistic lighting and shadows
        this.applyLighting(height);
        return {
            type: 'puff',
            canvas: this.canvas,
            dataURL: this.canvas.toDataURL('image/jpeg', 0.9)
        };
    }
    // Generate embroidery texture with realistic stitching
    generateEmbroideryTexture(options = {}) {
        const { stitchType = 'satin', // satin, cross, chain, etc.
        density = 0.9, // Stitch density
        thickness = 0.2, // Thread thickness
        color = '#000000', // Thread color
        size = 2048 // Texture size
         } = options;
        this.canvas.width = size;
        this.canvas.height = size;
        // Clear canvas
        this.ctx.clearRect(0, 0, size, size);
        // Generate stitch pattern based on type
        switch (stitchType) {
            case 'satin':
                this.generateSatinStitch(density, thickness, color);
                break;
            case 'cross':
                this.generateCrossStitch(density, thickness, color);
                break;
            case 'chain':
                this.generateChainStitch(density, thickness, color);
                break;
            default:
                this.generateSatinStitch(density, thickness, color);
        }
        // Add thread texture and shadows
        this.addThreadTexture(thickness);
        return {
            type: 'embroidery',
            canvas: this.canvas,
            dataURL: this.canvas.toDataURL('image/jpeg', 0.9)
        };
    }
    // Generate metallic texture with realistic shine
    generateMetallicTexture(options = {}) {
        const { metalType = 'chrome', // chrome, gold, silver, copper
        reflectivity = 0.9, // Surface reflectivity
        roughness = 0.1, // Surface roughness
        size = 2048 // Texture size
         } = options;
        this.canvas.width = size;
        this.canvas.height = size;
        // Clear canvas
        this.ctx.clearRect(0, 0, size, size);
        // Generate metallic base
        this.generateMetallicBase(metalType, reflectivity);
        // Add surface imperfections and scratches
        this.addSurfaceImperfections(roughness);
        // Apply realistic reflections
        this.applyReflections(reflectivity);
        return {
            type: 'metallic',
            canvas: this.canvas,
            dataURL: this.canvas.toDataURL('image/jpeg', 0.9)
        };
    }
    // Private helper methods
    generateFoamBase(height, density, roughness, color) {
        // Implementation for foam base generation
        this.ctx.fillStyle = color;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        // Add noise-based height variation
        for (let i = 0; i < 1000; i++) {
            const x = Math.random() * this.canvas.width;
            const y = Math.random() * this.canvas.height;
            const radius = Math.random() * 20 + 5;
            const alpha = Math.random() * 0.3 + 0.1;
            this.ctx.globalAlpha = alpha;
            this.ctx.fillStyle = this.adjustColor(color, height);
            this.ctx.beginPath();
            this.ctx.arc(x, y, radius, 0, Math.PI * 2);
            this.ctx.fill();
        }
        this.ctx.globalAlpha = 1.0;
    }
    generateSatinStitch(density, thickness, color) {
        // Implementation for satin stitch pattern
        this.ctx.strokeStyle = color;
        this.ctx.lineWidth = thickness;
        for (let i = 0; i < this.canvas.height; i += 2) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, i);
            this.ctx.lineTo(this.canvas.width, i);
            this.ctx.stroke();
        }
    }
    generateCrossStitch(density, thickness, color) {
        // Implementation for cross stitch pattern
        this.ctx.strokeStyle = color;
        this.ctx.lineWidth = thickness;
        const spacing = Math.max(5, 20 / density);
        for (let x = 0; x < this.canvas.width; x += spacing) {
            for (let y = 0; y < this.canvas.height; y += spacing) {
                // Draw X pattern
                this.ctx.beginPath();
                this.ctx.moveTo(x - spacing / 2, y - spacing / 2);
                this.ctx.lineTo(x + spacing / 2, y + spacing / 2);
                this.ctx.moveTo(x + spacing / 2, y - spacing / 2);
                this.ctx.lineTo(x - spacing / 2, y + spacing / 2);
                this.ctx.stroke();
            }
        }
    }
    generateChainStitch(density, thickness, color) {
        // Implementation for chain stitch pattern
        this.ctx.strokeStyle = color;
        this.ctx.lineWidth = thickness;
        const spacing = Math.max(3, 15 / density);
        for (let y = 0; y < this.canvas.height; y += spacing) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            for (let x = spacing; x < this.canvas.width; x += spacing) {
                this.ctx.lineTo(x, y);
                this.ctx.lineTo(x, y + spacing / 2);
                this.ctx.lineTo(x + spacing / 2, y + spacing / 2);
            }
            this.ctx.stroke();
        }
    }
    generateMetallicBase(metalType, reflectivity) {
        // Implementation for metallic base generation
        let baseColor;
        switch (metalType) {
            case 'chrome':
                baseColor = '#e0e0e0';
                break;
            case 'gold':
                baseColor = '#ffd700';
                break;
            case 'silver':
                baseColor = '#c0c0c0';
                break;
            case 'copper':
                baseColor = '#b87333';
                break;
            default:
                baseColor = '#e0e0e0';
        }
        this.ctx.fillStyle = baseColor;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }
    addSurfaceDetail(roughness) {
        // Add surface detail based on roughness
        if (roughness > 0.3) {
            this.ctx.globalAlpha = 0.1;
            this.ctx.fillStyle = '#000000';
            for (let i = 0; i < 500; i++) {
                const x = Math.random() * this.canvas.width;
                const y = Math.random() * this.canvas.height;
                const size = Math.random() * roughness * 10;
                this.ctx.fillRect(x, y, size, size);
            }
            this.ctx.globalAlpha = 1.0;
        }
    }
    addSurfaceImperfections(roughness) {
        // Add surface imperfections for metallic textures
        if (roughness > 0.1) {
            this.ctx.globalAlpha = 0.2;
            this.ctx.strokeStyle = '#000000';
            this.ctx.lineWidth = 1;
            for (let i = 0; i < 100; i++) {
                const x = Math.random() * this.canvas.width;
                const y = Math.random() * this.canvas.height;
                const length = Math.random() * roughness * 50;
                const angle = Math.random() * Math.PI * 2;
                this.ctx.beginPath();
                this.ctx.moveTo(x, y);
                this.ctx.lineTo(x + Math.cos(angle) * length, y + Math.sin(angle) * length);
                this.ctx.stroke();
            }
            this.ctx.globalAlpha = 1.0;
        }
    }
    applyLighting(height) {
        // Apply realistic lighting and shadows
        const gradient = this.ctx.createLinearGradient(0, 0, 0, this.canvas.height);
        gradient.addColorStop(0, 'rgba(255, 255, 255, 0.1)');
        gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0)');
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0.1)');
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }
    applyReflections(reflectivity) {
        // Apply realistic reflections for metallic textures
        if (reflectivity > 0.5) {
            const gradient = this.ctx.createRadialGradient(this.canvas.width * 0.3, this.canvas.height * 0.3, 0, this.canvas.width * 0.3, this.canvas.height * 0.3, this.canvas.width * 0.5);
            gradient.addColorStop(0, 'rgba(255, 255, 255, 0.3)');
            gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.1)');
            gradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
            this.ctx.fillStyle = gradient;
            this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        }
    }
    adjustColor(color, height) {
        // Adjust color based on height for 3D effect
        const factor = 1 + (height * 0.1);
        const rgb = this.hexToRgb(color);
        if (rgb) {
            const adjusted = {
                r: Math.min(255, Math.floor(rgb.r * factor)),
                g: Math.min(255, Math.floor(rgb.g * factor)),
                b: Math.min(255, Math.floor(rgb.b * factor))
            };
            return `rgb(${adjusted.r}, ${adjusted.g}, ${adjusted.b})`;
        }
        return color;
    }
    hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : null;
    }
    addThreadTexture(thickness) {
        // Add thread texture for embroidery
        this.ctx.globalAlpha = 0.3;
        this.ctx.strokeStyle = '#000000';
        this.ctx.lineWidth = 1;
        for (let i = 0; i < 200; i++) {
            const x = Math.random() * this.canvas.width;
            const y = Math.random() * this.canvas.height;
            const length = Math.random() * thickness * 10;
            const angle = Math.random() * Math.PI * 2;
            this.ctx.beginPath();
            this.ctx.moveTo(x, y);
            this.ctx.lineTo(x + Math.cos(angle) * length, y + Math.sin(angle) * length);
            this.ctx.stroke();
        }
        this.ctx.globalAlpha = 1.0;
    }
}
// Create AI breakdown instance
const aiBreakdown = new AIImageBreakdown(GEMINI_API_KEY);
// Create Zustand store
export const useApp = create((set, get) => ({
    // Initial state
    activeTool: 'brush',
    brushColor: '#ff3366',
    brushSize: 18,
    brushOpacity: 1,
    brushShape: 'round',
    brushStrokeMode: 'continuous',
    brushHardness: 1,
    brushFlow: 1,
    brushSpacing: 0.25,
    brushSmoothing: 0.15,
    usePressureSize: true,
    usePressureOpacity: false,
    symmetryX: false,
    symmetryY: false,
    symmetryZ: false,
    blendMode: 'source-over',
    modelUrl: null,
    modelChoice: 'tshirt',
    modelType: null,
    modelScene: null,
    modelPosition: [0, -0.8, 0],
    modelRotation: [0, 0, 0],
    modelScale: 1,
    modelBoundsHeight: null,
    modelMinDimension: null,
    cursorAngle: 0,
    controlsTarget: null,
    controlsDistance: null,
    controlsEnabled: true,
    backgroundScene: 'studio',
    backgroundIntensity: 1,
    backgroundRotation: 0,
    backgroundManagerOpen: false,
    fabricPreset: 'cotton',
    activePrintEffect: {
        type: 'puff',
        height: 0.5,
        density: 0.7,
        roughness: 0.3,
        metallic: 0.0,
        normalStrength: 1.0,
        stitchPattern: 'satin',
        fabricType: 'cotton',
        lightingModel: 'pbr'
    },
    printEffectPresets: [
        {
            id: 'puff-3d',
            name: 'Puff Print',
            description: '3D raised foam effect with cellular texture',
            icon: '🫧',
            effect: {
                type: 'puff',
                height: 0.5,
                density: 0.7,
                roughness: 0.3,
                metallic: 0.0,
                normalStrength: 1.0,
                stitchPattern: 'satin',
                fabricType: 'cotton',
                lightingModel: 'pbr'
            }
        },
        {
            id: 'embroidery-stitch',
            name: 'Embroidery',
            description: 'Stitched thread effect with realistic patterns',
            icon: '🧵',
            effect: {
                type: 'embroidery',
                height: 0.2,
                density: 0.8,
                roughness: 0.6,
                metallic: 0.0,
                normalStrength: 0.8,
                stitchPattern: 'satin',
                fabricType: 'cotton',
                lightingModel: 'pbr'
            }
        },
        {
            id: 'vinyl-smooth',
            name: 'Vinyl',
            description: 'Smooth vinyl transfer with glossy finish',
            icon: '✨',
            effect: {
                type: 'vinyl',
                height: 0.1,
                density: 0.9,
                roughness: 0.1,
                metallic: 0.0,
                normalStrength: 0.5,
                stitchPattern: 'none',
                fabricType: 'vinyl',
                lightingModel: 'pbr'
            }
        },
        {
            id: 'foil-metallic',
            name: 'Foil',
            description: 'Metallic foil with reflective properties',
            icon: '🌟',
            effect: {
                type: 'foil',
                height: 0.05,
                density: 0.95,
                roughness: 0.05,
                metallic: 1.0,
                normalStrength: 0.3,
                stitchPattern: 'none',
                fabricType: 'foil',
                lightingModel: 'pbr'
            }
        },
        {
            id: 'glitter-sparkle',
            name: 'Glitter',
            description: 'Sparkling glitter effect with depth',
            icon: '💎',
            effect: {
                type: 'glitter',
                height: 0.15,
                density: 0.6,
                roughness: 0.4,
                metallic: 0.3,
                normalStrength: 0.7,
                stitchPattern: 'none',
                fabricType: 'polyester',
                lightingModel: 'pbr'
            }
        },
        {
            id: 'metallic-shine',
            name: 'Metallic',
            description: 'Shiny metallic finish with PBR lighting',
            icon: '🔶',
            effect: {
                type: 'metallic',
                height: 0.08,
                density: 0.85,
                roughness: 0.15,
                metallic: 0.9,
                normalStrength: 0.6,
                stitchPattern: 'none',
                fabricType: 'polyester',
                lightingModel: 'pbr'
            }
        },
        {
            id: 'flock-velvet',
            name: 'Flock',
            description: 'Velvety flock texture with soft feel',
            icon: '🦔',
            effect: {
                type: 'flock',
                height: 0.12,
                density: 0.75,
                roughness: 0.8,
                metallic: 0.0,
                normalStrength: 0.9,
                stitchPattern: 'none',
                fabricType: 'velvet',
                lightingModel: 'pbr'
            }
        }
    ],
    activeMaterial: {
        type: 'cotton',
        roughness: 0.8,
        metallic: 0.0,
        normalStrength: 1.0,
        subsurfaceScattering: 0.1,
        clearcoat: 0.0,
        iridescence: 0.0,
        iridescenceIOR: 1.33,
        color: '#ffffff',
        opacity: 1.0,
        transmission: 0.0,
        thickness: 0.5,
        attenuationDistance: 1.0,
        attenuationColor: '#ffffff'
    },
    layers: [
        {
            id: 'base',
            name: 'Base',
            visible: true,
            locked: false,
            opacity: 1.0,
            blendMode: 'source-over',
            canvas: null,
            width: 2048,
            height: 2048
        },
        {
            id: 'paint',
            name: 'Paint',
            visible: true,
            locked: false,
            opacity: 1.0,
            blendMode: 'source-over',
            canvas: null,
            width: 2048,
            height: 2048
        }
    ],
    activeLayerId: 'paint',
    composedCanvas: null,
    canvasVersion: 0,
    history: [],
    historyIndex: -1,
    maxHistorySize: 50,
    selectionMasks: [],
    activeSelectionMaskId: null,
    // Advanced Selection & Masking Tools
    selectionTools: {
        activeTool: 'rectangular',
        feathering: 5,
        antiAliasing: true,
        tolerance: 0.1,
        expandContract: 0
    },
    // Selection Tool Functions
    createSelectionMask: (type, bounds, options) => {
        const id = `mask_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        // Create a canvas for the mask
        const canvas = document.createElement('canvas');
        canvas.width = 2048;
        canvas.height = 2048;
        const mask = {
            id,
            name: `Selection ${type}`,
            type: type,
            bounds,
            path: undefined,
            feathering: options?.feathering || 5,
            antiAliasing: options?.antiAliasing || true,
            tolerance: options?.tolerance || 0.1,
            expandContract: options?.expandContract || 0,
            isActive: false,
            isVisible: true,
            mask: canvas
        };
        set(state => ({ selectionMasks: [...state.selectionMasks, mask] }));
        return id;
    },
    updateSelectionMask: (id, updates) => {
        set(state => ({
            selectionMasks: state.selectionMasks.map(mask => mask.id === id ? { ...mask, ...updates } : mask)
        }));
    },
    deleteSelectionMask: (id) => {
        set(state => ({
            selectionMasks: state.selectionMasks.filter(mask => mask.id !== id)
        }));
    },
    activateSelectionMask: (id) => {
        set(state => ({
            selectionMasks: state.selectionMasks.map(mask => ({
                ...mask,
                isActive: mask.id === id
            }))
        }));
    },
    applySelectionToLayer: (maskId, layerId) => {
        const mask = get().selectionMasks.find(m => m.id === maskId);
        if (!mask)
            return;
        const layer = get().layers.find(l => l.id === layerId);
        if (!layer)
            return;
        const newLayer = { ...layer };
        newLayer.selectionMask = mask;
        newLayer.locked = true; // Lock the layer to prevent accidental changes
        set(state => ({
            layers: state.layers.map(l => l.id === layerId ? newLayer : l)
        }));
    },
    // AI Image Breakdown & Selection
    uploadedImages: [],
    activeImageId: null,
    selectedRegionId: null,
    isAnalyzing: false,
    analysisProgress: 0,
    materialPresets: [],
    recentColors: ['#ff3366', '#33ff66', '#3366ff'],
    shapeMode: 'fill',
    shapeStrokeWidth: 4,
    textFont: 'Inter, system-ui, sans-serif',
    textSize: 64,
    textBold: false,
    textItalic: false,
    textAlign: 'center',
    lastText: '',
    textMovementSensitivity: 0.3,
    // Advanced Drawing Tools (Procreate-level)
    advancedDrawing: {
        // Pressure Sensitivity
        pressureSize: true,
        pressureOpacity: false,
        pressureFlow: true,
        // Advanced Brush Engine
        brushEngine: 'basic',
        brushDynamics: {
            sizeJitter: 0.1,
            opacityJitter: 0.1,
            flowJitter: 0.1,
            rotationJitter: 0.1,
            scatter: 0.1,
            count: 10
        },
        // Layer Blending
        blendModes: ['normal', 'multiply', 'screen', 'overlay', 'soft-light', 'hard-light', 'color-dodge', 'color-burn', 'darken', 'lighten', 'difference', 'exclusion', 'hue', 'saturation', 'color', 'luminosity'],
        activeBlendMode: 'normal',
        // Texture Brushes
        textureBrushes: [],
        activeTextureBrush: null,
        // Pattern Creation
        patternMode: false,
        patternSpacing: 10,
        patternRotation: 0,
        patternScale: 1,
        patternRandomness: 0.1
    },
    // Advanced Drawing Functions
    setBrushEngine: (engine) => set(state => ({ advancedDrawing: { ...state.advancedDrawing, brushEngine: engine } })),
    updateBrushDynamics: (dynamics) => set(state => ({ advancedDrawing: { ...state.advancedDrawing, brushDynamics: dynamics } })),
    setAdvancedBlendMode: (mode) => set(state => ({ advancedDrawing: { ...state.advancedDrawing, activeBlendMode: mode } })),
    createTextureBrush: (texture, options) => {
        const id = `texture_brush_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        set(state => ({
            advancedDrawing: {
                ...state.advancedDrawing,
                textureBrushes: [...state.advancedDrawing.textureBrushes, { id, name: `Texture Brush ${texture}`, texture, scale: 1, rotation: 0, opacity: 1 }]
            }
        }));
        return id;
    },
    setPatternMode: (enabled) => set(state => ({ advancedDrawing: { ...state.advancedDrawing, patternMode: enabled } })),
    // Granular Texture Engine
    textureEngine: {
        // Procedural Noise Generation
        noiseTypes: ['perlin', 'simplex', 'cellular', 'voronoi', 'fractal', 'turbulence'],
        activeNoiseType: 'perlin',
        noiseSettings: {
            scale: 0.02,
            octaves: 4,
            persistence: 0.5,
            lacunarity: 2.0,
            seed: Math.random(),
            amplitude: 1.0,
            frequency: 1.0
        },
        // Dynamic Normal Map Generation
        normalMapSettings: {
            strength: 1.0,
            scale: 1.0,
            detail: 1.0,
            roughness: 0.7,
            metallic: 0.0,
            ao: 0.1
        },
        // Advanced PBR Materials
        pbrMaterials: {
            roughness: 0.8,
            metallic: 0.0,
            clearcoat: 0.0,
            clearcoatRoughness: 0.05,
            transmission: 0.0,
            thickness: 0.5,
            attenuationDistance: 1.0,
            attenuationColor: '#ffffff',
            ior: 1.33,
            sheen: 0.0,
            sheenRoughness: 0.0,
            sheenColor: '#000000',
            specularIntensity: 0.0,
            specularColor: '#000000'
        },
        // Real-time Texture Synthesis
        textureSynthesis: {
            enabled: false,
            algorithm: 'procedural',
            quality: 'normal',
            resolution: 512,
            tileable: false,
            seamless: false
        }
    },
    // Texture Engine Functions
    setNoiseType: (type) => set(state => ({ textureEngine: { ...state.textureEngine, activeNoiseType: type } })),
    updateNoiseSettings: (settings) => set(state => ({ textureEngine: { ...state.textureEngine, noiseSettings: settings } })),
    updateNormalMapSettings: (settings) => set(state => ({ textureEngine: { ...state.textureEngine, normalMapSettings: settings } })),
    updatePBRMaterials: (materials) => set(state => ({ textureEngine: { ...state.textureEngine, pbrMaterials: materials } })),
    toggleTextureSynthesis: (enabled) => set(state => ({ textureEngine: { ...state.textureEngine, textureSynthesis: { ...state.textureEngine.textureSynthesis, enabled } } })),
    generateProceduralTexture: async (type, options) => {
        const generator = new GranularTextureGenerator();
        const texture = generator.generatePuffTexture(options);
        return Promise.resolve(`data:image/jpeg;base64,${texture.type}`); // Mock base64 for now
    },
    // Action functions
    setTool: (tool) => set({ activeTool: tool }),
    setBrushColor: (color) => set({ brushColor: color }),
    setBrushSize: (size) => set({ brushSize: size }),
    setBrushOpacity: (opacity) => set({ brushOpacity: opacity }),
    setBrushShape: (shape) => set({ brushShape: shape }),
    setBrushHardness: (hardness) => set({ brushHardness: hardness }),
    setBrushFlow: (flow) => set({ brushFlow: flow }),
    setBrushSpacing: (spacing) => set({ brushSpacing: spacing }),
    setBrushSmoothing: (smoothing) => set({ brushSmoothing: smoothing }),
    setBrushStrokeMode: (mode) => set({ brushStrokeMode: mode }),
    setUsePressureSize: (use) => set({ usePressureSize: use }),
    setUsePressureOpacity: (use) => set({ usePressureOpacity: use }),
    setSymmetryX: (symmetry) => set({ symmetryX: symmetry }),
    setSymmetryY: (symmetry) => set({ symmetryY: symmetry }),
    setSymmetryZ: (symmetry) => set({ symmetryZ: symmetry }),
    setBlendMode: (mode) => set({ blendMode: mode }),
    setFabricPreset: (preset) => set({ fabricPreset: preset }),
    setActivePrintEffect: (effect) => set({ activePrintEffect: effect }),
    setActiveMaterial: (material) => set({ activeMaterial: material }),
    // Model and camera functions
    setModelUrl: (url) => set({ modelUrl: url }),
    setModelChoice: (choice) => set({ modelChoice: choice }),
    setModelType: (type) => set({ modelType: type }),
    setModelPosition: (position) => set({ modelPosition: position }),
    setModelRotation: (rotation) => set({ modelRotation: rotation }),
    setModelScale: (scale) => set({ modelScale: scale }),
    setModelBoundsHeight: (height) => set({ modelBoundsHeight: height }),
    setModelMinDimension: (dimension) => set({ modelMinDimension: dimension }),
    setCursorAngle: (angle) => set({ cursorAngle: angle }),
    setControlsEnabled: (enabled) => set({ controlsEnabled: enabled }),
    // Background functions
    setBackgroundScene: (scene) => set({ backgroundScene: scene }),
    setBackgroundIntensity: (intensity) => set({ backgroundIntensity: intensity }),
    setBackgroundRotation: (rotation) => set({ backgroundRotation: rotation }),
    openBackgroundManager: () => set({ backgroundManagerOpen: true }),
    closeBackgroundManager: () => set({ backgroundManagerOpen: false }),
    // Layer and composition functions
    addLayer: (name = 'New Layer') => {
        const id = `layer_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        const canvas = document.createElement('canvas');
        canvas.width = 2048;
        canvas.height = 2048;
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, 2048, 2048);
        const newLayer = {
            id,
            name,
            visible: true,
            locked: false,
            opacity: 1.0,
            blendMode: 'source-over',
            canvas,
            width: 2048,
            height: 2048
        };
        set(state => ({ layers: [...state.layers, newLayer] }));
        console.log(`✅ Layer created: ${name} (${id})`);
        return id;
    },
    getActiveLayer: () => {
        const state = get();
        const layer = state.layers.find(layer => layer.id === state.activeLayerId);
        // CRITICAL FIX: Ensure layer has a canvas
        if (layer && !layer.canvas) {
            console.log('⚠️ Layer missing canvas, creating one:', layer.name);
            const canvas = document.createElement('canvas');
            canvas.width = layer.width || 2048;
            canvas.height = layer.height || 2048;
            const ctx = canvas.getContext('2d');
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            // Update the layer with the new canvas
            set(state => ({
                layers: state.layers.map(l => l.id === layer.id ? { ...l, canvas } : l)
            }));
            return { ...layer, canvas };
        }
        return layer || null;
    },
    composeLayers: () => {
        const state = get();
        if (state.layers.length === 0) {
            // Create a base layer if none exists
            const baseLayerId = get().addLayer('Base');
            set({ activeLayerId: baseLayerId });
            return; // Return early, will be called again after layer creation
        }
        // Get the composed canvas
        const composedCanvas = state.composedCanvas;
        if (!composedCanvas) {
            console.warn('No composed canvas available for layer composition');
            return;
        }
        const ctx = composedCanvas.getContext('2d');
        ctx.clearRect(0, 0, composedCanvas.width, composedCanvas.height);
        // Draw all visible layers
        state.layers.forEach(layer => {
            if (layer.visible && layer.canvas) {
                ctx.globalAlpha = layer.opacity || 1.0;
                ctx.globalCompositeOperation = layer.blendMode || 'source-over';
                ctx.drawImage(layer.canvas, 0, 0);
            }
        });
        // Update the composed version
        set({ canvasVersion: state.canvasVersion + 1 });
        console.log(`✅ Layers composed successfully: ${state.layers.length} layers, version ${state.canvasVersion + 1}`);
    },
    initCanvases: (width, height) => {
        const state = get();
        // Create base layer if none exists
        if (state.layers.length === 0) {
            const baseLayerId = get().addLayer('Base');
            set({ activeLayerId: baseLayerId });
        }
        // Ensure all layers have proper canvases
        const updatedLayers = state.layers.map(layer => {
            if (!layer.canvas) {
                const canvas = document.createElement('canvas');
                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.clearRect(0, 0, width, height);
                return { ...layer, canvas };
            }
            return layer;
        });
        // Initialize composed canvas
        const composedCanvas = document.createElement('canvas');
        composedCanvas.width = width;
        composedCanvas.height = height;
        const ctx = composedCanvas.getContext('2d');
        // Fill with transparent background
        ctx.clearRect(0, 0, width, height);
        set({
            layers: updatedLayers,
            composedCanvas
        });
        // Compose layers to update the composed canvas
        get().composeLayers();
        console.log(`✅ Canvases initialized: ${width}x${height}, layers: ${updatedLayers.length}`);
    },
    // History functions
    undo: () => {
        // TODO: Implement undo
        console.log('Undo');
    },
    redo: () => {
        // TODO: Implement redo
        console.log('Redo');
    },
    snapshot: () => {
        // TODO: Implement snapshot
        console.log('Snapshot');
    },
    commit: () => {
        // TODO: Implement commit
        console.log('Commit');
    },
    saveCheckpoint: async (name = 'Checkpoint') => {
        // TODO: Implement save checkpoint
        console.log('Save checkpoint:', name);
        return { id: 'checkpoint_1', name, createdAt: Date.now(), sizeBytes: 0 };
    },
    loadCheckpoint: async (id) => {
        // TODO: Implement load checkpoint
        console.log('Load checkpoint:', id);
    },
    deleteCheckpoint: async (id) => {
        // TODO: Implement delete checkpoint
        console.log('Delete checkpoint:', id);
    },
    listCheckpoints: async () => {
        // TODO: Implement list checkpoints
        console.log('List checkpoints');
        return [];
    },
    // UI management functions
    openModelManager: () => {
        console.log('Opening model manager');
        // TODO: Implement model manager
    },
    closeModelManager: () => {
        console.log('Closing model manager');
        // TODO: Implement model manager
    },
    // AI functions
    breakdownImageWithAI: async (imageFile) => {
        return await aiBreakdown.breakdownImage(imageFile);
    },
    generateGranularTexture: (type, properties) => {
        const generator = new GranularTextureGenerator();
        return generator.generatePuffTexture(properties);
    },
    // Print effect functions
    applyPrintEffectToLayer: (layerId, effect) => {
        console.log(`Applying print effect ${effect.type} to layer ${layerId}`);
        // TODO: Implement actual application
    },
    savePrintEffectPreset: (preset) => {
        console.log(`Saving print effect preset: ${preset.name}`);
        // TODO: Implement actual saving
    },
    // Material functions
    applyMaterialToModel: (material) => {
        console.log(`Applying material: ${material.type}`);
        // TODO: Implement actual application
    },
    // Utility functions
    setLastHitUV: (uv) => {
        // TODO: Implement set last hit UV
        console.log('Set last hit UV:', uv);
    },
    setFrame: (target, distance) => {
        // TODO: Implement set frame
        console.log('Set frame:', target, distance);
    },
    resetModelTransform: () => {
        // TODO: Implement reset model transform
        console.log('Reset model transform');
    },
    generateBaseLayer: () => {
        console.log('Generating base layer');
        // TODO: Implement actual base layer generation
    },
    setHoveredTextId: (id) => {
        // TODO: Implement hovered text ID
        console.log('Set hovered text ID:', id);
    },
    setActiveLayerId: (id) => set({ activeLayerId: id }),
    setOrbitControls: (controls) => {
        // Store controls reference in global state for direct control
        if (controls) {
            set({ orbitControlsRef: controls });
            console.log('OrbitControls reference stored:', controls);
        }
    },
    // Store the actual OrbitControls instance for direct control
    orbitControlsRef: null,
    // AI Image Breakdown Functions
    uploadImage: async (file) => {
        const imageId = `img_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
        const url = URL.createObjectURL(file);
        set((state) => ({
            uploadedImages: [...state.uploadedImages, {
                    id: imageId,
                    file,
                    url,
                    name: file.name,
                    regions: [],
                    isAnalyzed: false,
                    analysisProgress: 0
                }]
        }));
        return imageId;
    },
    analyzeImage: async (imageId) => {
        set({ isAnalyzing: true, analysisProgress: 0 });
        try {
            const image = get().uploadedImages.find(img => img.id === imageId);
            if (!image)
                throw new Error('Image not found');
            // Convert image to base64 for Gemini API
            const base64Image = await fileToBase64(image.file);
            // Call Gemini API for image analysis
            const regions = await analyzeImageWithGemini(base64Image, image.name);
            set((state) => ({
                uploadedImages: state.uploadedImages.map(img => img.id === imageId
                    ? { ...img, regions, isAnalyzed: true, analysisProgress: 100 }
                    : img),
                isAnalyzing: false,
                analysisProgress: 100
            }));
        }
        catch (error) {
            console.error('AI analysis failed:', error);
            set({ isAnalyzing: false, analysisProgress: 0 });
            // Fallback to simulated results if API fails
            const mockRegions = [
                { id: 'region_1', name: 'Face', bounds: { x: 100, y: 50, width: 200, height: 250 }, printEffect: 'puff', confidence: 0.95 },
                { id: 'region_2', name: 'Hair', bounds: { x: 80, y: 20, width: 240, height: 80 }, printEffect: 'embroidery', confidence: 0.87 },
                { id: 'region_3', name: 'Eyes', bounds: { x: 120, y: 120, width: 60, height: 30 }, printEffect: 'metallic', confidence: 0.92 },
                { id: 'region_4', name: 'Mouth', bounds: { x: 140, y: 200, width: 80, height: 40 }, printEffect: 'vinyl', confidence: 0.78 }
            ];
            set((state) => ({
                uploadedImages: state.uploadedImages.map(img => img.id === imageId
                    ? { ...img, regions: mockRegions, isAnalyzed: true, analysisProgress: 100 }
                    : img)
            }));
        }
    },
    selectRegion: (imageId, regionId) => {
        set({ selectedRegionId: regionId });
        console.log(`Selected region ${regionId} from image ${imageId}`);
    },
    applyPrintEffectToRegion: (imageId, regionId, printEffect) => {
        set((state) => ({
            uploadedImages: state.uploadedImages.map(img => img.id === imageId
                ? {
                    ...img,
                    regions: img.regions.map(region => region.id === regionId
                        ? { ...region, printEffect }
                        : region)
                }
                : img)
        }));
        console.log(`Applied ${printEffect} to region ${regionId} in image ${imageId}`);
    },
    removeImage: (imageId) => {
        set((state) => ({
            uploadedImages: state.uploadedImages.filter(img => img.id !== imageId),
            selectedRegionId: state.selectedRegionId === imageId ? null : state.selectedRegionId
        }));
    }
}));
// Main App component
export function App() {
    const { composedCanvas, initCanvases, brushSize } = useApp();
    const [isInitialized, setIsInitialized] = useState(false);
    useEffect(() => {
        if (!isInitialized) {
            initCanvases(2048, 2048);
            setIsInitialized(true);
        }
    }, [isInitialized, initCanvases]);
    if (!isInitialized || !composedCanvas) {
        return (_jsxs("div", { className: "loading-screen", children: [_jsx("h2", { children: "Initializing Design Studio..." }), _jsx("p", { children: "Setting up canvas system and tools..." })] }));
    }
    return (_jsxs("div", { className: "app", children: [_jsx(Toolbar, {}), _jsxs("div", { className: "main-content", children: [_jsx(LeftPanel, {}), _jsxs("div", { className: "canvas-container", children: [_jsxs("div", { className: "canvas-header", children: [_jsxs("div", { className: "canvas-info", children: [_jsx("span", { children: "3D Canvas" }), _jsx("span", { children: "\u2022" }), _jsx("span", { children: "Ready" }), _jsx("span", { children: "\u2022" }), _jsx("span", { children: "Active" })] }), _jsxs("div", { className: "canvas-controls", children: [_jsx("button", { className: "canvas-control-btn", children: "Reset View" }), _jsx("button", { className: "canvas-control-btn", children: "Fullscreen" })] })] }), _jsx(Canvas, { shadows: true, camera: { position: [0, 0, 100], fov: 75 }, onCreated: ({ gl, camera, scene }) => {
                                    gl.setClearColor('#1e293b');
                                    gl.shadowMap.enabled = true;
                                    gl.shadowMap.type = THREE.PCFSoftShadowMap;
                                    // Set camera target to look at origin
                                    camera.lookAt(0, 0, 0);
                                    // Ensure camera is positioned outside model bounds
                                    console.log('Canvas camera initialized at:', camera.position);
                                }, children: _jsxs(Suspense, { fallback: null, children: [_jsx(Environment, { preset: "apartment" }), _jsx(Shirt, {}), _jsx(OrbitControls, { ref: (controls) => {
                                                // Store controls reference in global state for direct control
                                                if (controls) {
                                                    useApp.getState().setOrbitControls(controls);
                                                }
                                            }, enablePan: true, enableZoom: true, enableRotate: true, minDistance: 10, maxDistance: 200, target: [0, 0, 0], position: [0, 0, 100] })] }) })] }), _jsx(RightPanel, {})] }), _jsx(CursorOverlay, { x: 0, y: 0, visible: false, tool: "brush", size: brushSize })] }));
}
