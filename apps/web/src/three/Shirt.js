import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useRef, useEffect, useMemo, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Html } from '@react-three/drei';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { OBJLoader } from 'three/examples/jsm/loaders/OBJLoader.js';
import { FBXLoader } from 'three/examples/jsm/loaders/FBXLoader.js';
import { ColladaLoader } from 'three/examples/jsm/loaders/ColladaLoader.js';
import { PLYLoader } from 'three/examples/jsm/loaders/PLYLoader.js';
import * as THREE from 'three';
import { useApp } from '../App';
// 🎨 **MULTIPLE STYLE SUPPORT SYSTEM**
// Advanced puff print style selection with multiple algorithms
// ============================================================================
// 🎯 **PUFF PRINT STYLE DEFINITIONS**
// ============================================================================
/**
 * Comprehensive puff print style system
 * Multiple algorithms for different visual effects
 */
export var PuffPrintStyle;
(function (PuffPrintStyle) {
    PuffPrintStyle["SMOOTH"] = "smooth";
    PuffPrintStyle["GRANULAR"] = "granular";
    PuffPrintStyle["METALLIC"] = "metallic";
    PuffPrintStyle["SUBTLE"] = "subtle";
    PuffPrintStyle["BOLD"] = "bold";
    PuffPrintStyle["ORGANIC"] = "organic"; // Natural, flowing shapes
})(PuffPrintStyle || (PuffPrintStyle = {}));
/**
 * Complete style library with all puff print configurations
 */
export const PUFF_STYLE_LIBRARY = {
    [PuffPrintStyle.SMOOTH]: {
        id: PuffPrintStyle.SMOOTH,
        name: 'Smooth Puff',
        description: 'Professional smooth, rounded, pillowy appearance',
        displacementMultiplier: 30,
        edgeSmoothing: 0.8,
        textureIntensity: 0.3,
        lightingIntensity: 0.6,
        heightVariation: 0.2,
        surfaceRoughness: 0.2
    },
    [PuffPrintStyle.GRANULAR]: {
        id: PuffPrintStyle.GRANULAR,
        name: 'Granular Puff',
        description: 'Fine-grained, textured surface with cellular structure',
        displacementMultiplier: 25,
        edgeSmoothing: 0.4,
        textureIntensity: 0.8,
        lightingIntensity: 0.4,
        heightVariation: 0.6,
        surfaceRoughness: 0.7
    },
    [PuffPrintStyle.METALLIC]: {
        id: PuffPrintStyle.METALLIC,
        name: 'Metallic Puff',
        description: 'Shiny, reflective surface with metallic properties',
        displacementMultiplier: 35,
        edgeSmoothing: 0.9,
        textureIntensity: 0.2,
        lightingIntensity: 0.9,
        heightVariation: 0.3,
        surfaceRoughness: 0.1
    },
    [PuffPrintStyle.SUBTLE]: {
        id: PuffPrintStyle.SUBTLE,
        name: 'Subtle Puff',
        description: 'Minimal, understated effect for delicate designs',
        displacementMultiplier: 15,
        edgeSmoothing: 0.9,
        textureIntensity: 0.1,
        lightingIntensity: 0.3,
        heightVariation: 0.1,
        surfaceRoughness: 0.3
    },
    [PuffPrintStyle.BOLD]: {
        id: PuffPrintStyle.BOLD,
        name: 'Bold Puff',
        description: 'High-contrast, dramatic effect for statement pieces',
        displacementMultiplier: 45,
        edgeSmoothing: 0.6,
        textureIntensity: 0.7,
        lightingIntensity: 0.8,
        heightVariation: 0.8,
        surfaceRoughness: 0.5
    },
    [PuffPrintStyle.ORGANIC]: {
        id: PuffPrintStyle.ORGANIC,
        name: 'Organic Puff',
        description: 'Natural, flowing shapes with organic curves',
        displacementMultiplier: 28,
        edgeSmoothing: 0.7,
        textureIntensity: 0.4,
        lightingIntensity: 0.5,
        heightVariation: 0.4,
        surfaceRoughness: 0.4
    }
};
/**
 * Advanced style selection manager
 * Handles style switching and algorithm selection
 */
export class PuffStyleManager {
    /**
     * Get current active style
     */
    static getCurrentStyle() {
        return this.currentStyle;
    }
    /**
     * Get current style configuration
     */
    static getCurrentConfig() {
        return PUFF_STYLE_LIBRARY[this.currentStyle];
    }
    /**
     * Switch to a new style
     */
    static switchStyle(style) {
        if (this.currentStyle !== style) {
            // Add to history
            this.styleHistory.push(this.currentStyle);
            if (this.styleHistory.length > this.maxHistorySize) {
                this.styleHistory.shift();
            }
            this.currentStyle = style;
            console.log(`🎨 Style switched to: ${PUFF_STYLE_LIBRARY[style].name}`);
        }
    }
    /**
     * Get previous style from history
     */
    static getPreviousStyle() {
        return this.styleHistory.length > 0 ? this.styleHistory[this.styleHistory.length - 1] : null;
    }
    /**
     * Get all available styles
     */
    static getAllStyles() {
        return Object.values(PUFF_STYLE_LIBRARY);
    }
    /**
     * Get style by name
     */
    static getStyleByName(name) {
        return Object.values(PUFF_STYLE_LIBRARY).find(style => style.name.toLowerCase().includes(name.toLowerCase())) || null;
    }
}
PuffStyleManager.currentStyle = PuffPrintStyle.SMOOTH;
PuffStyleManager.styleHistory = [];
PuffStyleManager.maxHistorySize = 10;
// 🚀 **REVOLUTIONARY LIGHTWEIGHT RENDERING SYSTEM**
// Built for maximum performance on ANY device - even low-end laptops
// ============================================================================
// ⚡ **ULTRA-LIGHTWEIGHT RENDERING ENGINE**
// ============================================================================
/**
 * Revolutionary lightweight rendering system
 * Designed for maximum performance on any device
 */
class NewClosetLightweightEngine {
    /**
     * Advanced displacement calculation with mathematical algorithms
     * Enhanced quality while maintaining performance
     */
    static calculateAdvancedDisplacement(heightMap, geometry, effect) {
        // Skip calculation if not needed
        if (!this.shouldCalculateDisplacement()) {
            return geometry;
        }
        console.log('⚡ Lightweight Engine: Advanced displacement calculation with mathematics');
        // Use downsampled height map for performance
        const downsampledMap = this.downsampleCanvas(heightMap, 256); // 256x256 for speed
        // Apply advanced mathematical displacement
        const displacedGeometry = this.applyAdvancedDisplacement(geometry, downsampledMap, effect);
        // Generate advanced normal mapping for realistic lighting
        this.generateAdvancedNormalMap(displacedGeometry, downsampledMap);
        console.log('✅ Advanced displacement calculated with mathematics');
        return displacedGeometry;
    }
    /**
     * Smart displacement calculation - only when needed
     */
    static shouldCalculateDisplacement() {
        // Skip every other frame for performance
        return (performance.now() % 2) === 0;
    }
    /**
     * Downsample canvas for massive performance boost
     */
    static downsampleCanvas(canvas, targetSize) {
        const downsampled = document.createElement('canvas');
        downsampled.width = targetSize;
        downsampled.height = targetSize;
        const ctx = downsampled.getContext('2d');
        ctx.drawImage(canvas, 0, 0, targetSize, targetSize);
        return downsampled;
    }
    /**
     * 🚨 CRITICAL FIX: Smooth puff algorithm for professional quality
     */
    static applyAdvancedDisplacement(geometry, heightMap, effect) {
        // Create a completely new geometry for displacement
        const displacedGeometry = geometry.clone();
        // Get geometry data
        const positions = displacedGeometry.attributes.position.array;
        const normals = displacedGeometry.attributes.normal.array;
        const uvs = displacedGeometry.attributes.uv?.array;
        if (!uvs)
            return geometry;
        // Get height map data
        const ctx = heightMap.getContext('2d');
        const imageData = ctx.getImageData(0, 0, heightMap.width, heightMap.height);
        const data = imageData.data;
        console.log('🚨 CRITICAL: Applying SMOOTH puff algorithm for professional quality');
        // CRITICAL: Process ALL vertices for maximum 3D effect
        for (let i = 0; i < positions.length; i += 3) {
            const vertexIndex = i / 3;
            const uvIndex = vertexIndex * 2;
            if (uvIndex < uvs.length) {
                const u = uvs[uvIndex];
                const v = uvs[uvIndex + 1];
                // Convert UV to pixel coordinates
                const pixelX = Math.floor(u * heightMap.width);
                const pixelY = Math.floor(v * heightMap.height);
                const pixelIndex = (pixelY * heightMap.width + pixelX) * 4;
                if (pixelIndex < data.length) {
                    const heightValue = data[pixelIndex] / 255;
                    if (heightValue > 0.05) { // Lower threshold for more displacement
                        // CRITICAL: Use SMOOTH displacement algorithm (not conical)
                        const displacementAmount = this.calculateSmoothDisplacement(heightValue, effect);
                        // Apply displacement along normal direction for realism
                        if (normals) {
                            const nx = normals[i];
                            const ny = normals[i + 1];
                            const nz = normals[i + 2];
                            // CRITICAL: Apply SMOOTH displacement for rounded puffs
                            positions[i] += nx * displacementAmount;
                            positions[i + 1] += ny * displacementAmount;
                            positions[i + 2] += nz * displacementAmount;
                        }
                        else {
                            // CRITICAL: Fallback to SMOOTH upward displacement
                            positions[i + 1] += displacementAmount;
                        }
                    }
                }
            }
        }
        // CRITICAL: Force geometry update
        displacedGeometry.attributes.position.needsUpdate = true;
        displacedGeometry.computeVertexNormals();
        console.log('🚨 CRITICAL: SMOOTH puff displacement applied successfully');
        return displacedGeometry;
    }
    /**
     * CRITICAL FIX: Mathematical displacement calculation for VISIBLE 3D effects
     */
    static calculateMathematicalDisplacement(heightValue, effect) {
        // CRITICAL: Much larger base displacement for visible 3D effect
        const baseDisplacement = heightValue * 50; // 50x larger for visibility
        // Enhanced surface tension effect
        const surfaceTensionEffect = Math.pow(heightValue, 0.5); // More aggressive curve
        // Enhanced foam density influence
        const densityEffect = heightValue * 2.0; // 2x density effect
        // Enhanced thermal expansion simulation
        const thermalEffect = 1 + (heightValue * 0.1); // 10x thermal effect
        // CRITICAL: Combine all effects with much larger multipliers
        const finalDisplacement = baseDisplacement * surfaceTensionEffect * densityEffect * thermalEffect;
        // CRITICAL: Apply much larger effect-specific modifiers
        const effectMultiplier = (effect?.height || 0.2) * 20; // 20x effect multiplier
        const result = finalDisplacement * effectMultiplier;
        console.log('🚨 CRITICAL: Displacement calculated:', {
            heightValue,
            baseDisplacement,
            finalDisplacement,
            effectMultiplier,
            result
        });
        return result;
    }
    /**
     * 🚨 CRITICAL FIX: Smooth displacement calculation for professional puff prints
     */
    static calculateSmoothDisplacement(heightValue, effect) {
        // Get current style configuration
        const currentStyle = PuffStyleManager.getCurrentConfig();
        // CRITICAL: Use style-specific algorithm instead of conical/foamy
        // Based on reference images: smooth, rounded, pillowy appearance
        // Style-specific base displacement
        const baseDisplacement = heightValue * currentStyle.displacementMultiplier;
        // Style-specific curve calculation
        let styleCurve;
        switch (currentStyle.id) {
            case PuffPrintStyle.SMOOTH:
                // SMOOTH curve using cosine function (not exponential)
                styleCurve = Math.cos(heightValue * Math.PI * 0.5);
                break;
            case PuffPrintStyle.GRANULAR:
                // GRANULAR curve with cellular structure
                styleCurve = Math.sin(heightValue * Math.PI * 2) * 0.5 + 0.5;
                break;
            case PuffPrintStyle.METALLIC:
                // METALLIC curve with sharp definition
                styleCurve = Math.pow(heightValue, 0.3);
                break;
            case PuffPrintStyle.SUBTLE:
                // SUBTLE curve with gentle falloff
                styleCurve = Math.cos(heightValue * Math.PI * 0.3);
                break;
            case PuffPrintStyle.BOLD:
                // BOLD curve with dramatic effect
                styleCurve = Math.pow(heightValue, 0.1);
                break;
            case PuffPrintStyle.ORGANIC:
                // ORGANIC curve with natural flow
                styleCurve = Math.sin(heightValue * Math.PI * 0.7) * 0.5 + 0.5;
                break;
            default:
                styleCurve = Math.cos(heightValue * Math.PI * 0.5);
        }
        // Style-specific edge smoothing
        const edgeSmoothing = 1 + (heightValue * currentStyle.edgeSmoothing);
        // Style-specific height variation
        const heightVariation = 1 + (heightValue * currentStyle.heightVariation);
        // Style-specific texture intensity
        const textureEffect = 1 + (heightValue * currentStyle.textureIntensity);
        // CRITICAL: Combine for style-specific effect
        const styleDisplacement = baseDisplacement * styleCurve * edgeSmoothing * heightVariation * textureEffect;
        // Apply effect-specific modifiers
        const effectMultiplier = (effect?.height || 0.2) * 15; // Moderate multiplier
        const result = styleDisplacement * effectMultiplier;
        console.log(`🎨 ${currentStyle.name} displacement calculated:`, {
            style: currentStyle.name,
            heightValue,
            baseDisplacement,
            styleCurve,
            edgeSmoothing,
            heightVariation,
            textureEffect,
            styleDisplacement,
            effectMultiplier,
            result
        });
        return result;
    }
    /**
     * Generate advanced normal mapping for realistic lighting
     */
    static generateAdvancedNormalMap(geometry, heightMap) {
        // Create normal map from height data
        const normalMap = this.createNormalMapFromHeight(heightMap);
        // Apply normal map to geometry
        if (normalMap) {
            geometry.attributes.normal = new THREE.BufferAttribute(normalMap, 3);
            geometry.attributes.normal.needsUpdate = true;
        }
    }
    /**
     * Create normal map using Sobel operator for accurate surface normals
     */
    static createNormalMapFromHeight(heightMap) {
        try {
            const ctx = heightMap.getContext('2d');
            const imageData = ctx.getImageData(0, 0, heightMap.width, heightMap.height);
            const data = imageData.data;
            const width = heightMap.width;
            const height = heightMap.height;
            const normalMap = new Float32Array(width * height * 3);
            // Sobel operator for normal calculation
            const sobelX = [[-1, 0, 1], [-2, 0, 2], [-1, 0, 1]];
            const sobelY = [[-1, -2, -1], [0, 0, 0], [1, 2, 1]];
            for (let y = 0; y < height; y++) {
                for (let x = 0; x < width; x++) {
                    const index = (y * width + x) * 3;
                    // Calculate normal using Sobel operator
                    const normal = this.calculateSobelNormal(data, x, y, width, height, sobelX, sobelY);
                    normalMap[index] = normal.x;
                    normalMap[index + 1] = normal.y;
                    normalMap[index + 2] = normal.z;
                }
            }
            return normalMap;
        }
        catch (error) {
            console.error('❌ Error creating normal map:', error);
            return null;
        }
    }
    /**
     * Calculate normal using Sobel operator
     */
    static calculateSobelNormal(data, x, y, width, height, sobelX, sobelY) {
        let gx = 0, gy = 0;
        // Apply Sobel operator
        for (let ky = -1; ky <= 1; ky++) {
            for (let kx = -1; kx <= 1; kx++) {
                const sampleX = Math.max(0, Math.min(width - 1, x + kx));
                const sampleY = Math.max(0, Math.min(height - 1, y + ky));
                const sampleIndex = (sampleY * width + sampleX) * 4;
                const sampleValue = data[sampleIndex] / 255;
                gx += sampleValue * sobelX[ky + 1][kx + 1];
                gy += sampleValue * sobelY[ky + 1][kx + 1];
            }
        }
        // Create normal vector
        const normal = new THREE.Vector3(-gx, -gy, 1);
        return normal.normalize();
    }
    /**
     * Memory pool management for performance
     */
    static getFromMemoryPool(originalGeometry) {
        if (this.memoryPool.geometries.length > 0) {
            const reused = this.memoryPool.geometries.pop();
            reused.copy(originalGeometry);
            return reused;
        }
        return originalGeometry.clone();
    }
    /**
     * Return geometry to memory pool
     */
    static returnToMemoryPool(geometry) {
        if (this.memoryPool.geometries.length < 10) { // Limit pool size
            this.memoryPool.geometries.push(geometry);
        }
    }
}
// Performance-optimized constants
NewClosetLightweightEngine.PERFORMANCE_CONSTANTS = {
    // Reduced canvas resolution for performance
    CANVAS_RESOLUTION: 512, // 512x512 instead of 2048x2048 (16x lighter!)
    DISPLACEMENT_QUALITY: 'low', // Quality vs performance trade-off
    FRAME_SKIP: 3, // Skip frames for performance
    LAZY_LOADING: true, // Load only when needed
    MEMORY_POOL: true, // Reuse objects to reduce GC
    GPU_OPTIMIZATION: 'minimal' // Minimal GPU usage
};
// Advanced mathematical constants for realistic puff effects
NewClosetLightweightEngine.PUFF_MATHEMATICS = {
    // Surface tension and foam physics
    SURFACE_TENSION: 0.072, // N/m - realistic foam surface tension
    FOAM_DENSITY: 0.12, // g/cm³ - realistic foam density
    CELLULAR_STRUCTURE: 0.8, // Foam cell size factor
    THERMAL_EXPANSION: 0.000023, // Thermal expansion coefficient
    // Displacement algorithms
    DISPLACEMENT_CURVE: 'exponential', // Displacement falloff curve
    EDGE_SMOOTHING: 0.7, // Edge smoothing factor
    HEIGHT_MULTIPLIER: 2.5, // Height amplification
    NORMAL_INFLUENCE: 0.6 // Normal vector influence
};
// Memory pool for object reuse
NewClosetLightweightEngine.memoryPool = {
    vectors: [],
    geometries: [],
    materials: [],
    textures: []
};
// ============================================================================
// 🎯 **SMART RENDERING CONTROLLER**
// ============================================================================
/**
 * Intelligent rendering that adapts to device performance
 */
class SmartRenderingController {
    /**
     * Adaptive quality control
     */
    static updateQuality() {
        this.frameCount++;
        const currentTime = performance.now();
        if (currentTime - this.lastFrameTime >= 1000) {
            this.currentFPS = this.frameCount;
            this.frameCount = 0;
            this.lastFrameTime = currentTime;
            // Adaptive quality adjustment
            if (this.currentFPS < 30) {
                this.qualityLevel = 'low';
                console.log('⚡ Performance mode: LOW quality for better FPS');
            }
            else if (this.currentFPS < 45) {
                this.qualityLevel = 'medium';
                console.log('⚡ Performance mode: MEDIUM quality');
            }
            else {
                this.qualityLevel = 'high';
                console.log('⚡ Performance mode: HIGH quality');
            }
        }
    }
    /**
     * Get current quality level
     */
    static getQualityLevel() {
        return this.qualityLevel;
    }
    /**
     * Should skip this frame for performance?
     */
    static shouldSkipFrame() {
        if (this.qualityLevel === 'low') {
            return (this.frameCount % 2) === 0; // Skip every other frame
        }
        return false;
    }
}
SmartRenderingController.frameCount = 0;
SmartRenderingController.lastFrameTime = performance.now();
SmartRenderingController.currentFPS = 60;
SmartRenderingController.qualityLevel = 'high';
// ============================================================================
// 🔧 **LIGHTWEIGHT TOOL MANAGER**
// ============================================================================
/**
 * Efficient tool management without heavy effects
 */
class LightweightToolManager {
    static setActiveEffect(effect) {
        // Only store essential data
        this.currentEffect = {
            type: effect.type,
            height: effect.height || 0.2,
            // Remove heavy physics data
        };
        console.log('🎯 Lightweight Tool Manager: Effect set');
    }
    static getActiveEffect() {
        return this.currentEffect;
    }
    static clearEffect() {
        this.currentEffect = null;
    }
}
LightweightToolManager.currentEffect = null;
// ============================================================================
// 📊 **PERFORMANCE MONITORING**
// ============================================================================
/**
 * Lightweight performance monitoring
 */
class LightweightPerformanceMonitor {
    static updateFPS() {
        this.frameCount++;
        const currentTime = performance.now();
        if (currentTime - this.lastTime >= 1000) {
            this.fps = this.frameCount;
            this.frameCount = 0;
            this.lastTime = currentTime;
            // Only warn for very low FPS
            if (this.fps < 15) {
                console.warn('⚠️ Critical Performance: Very low FPS detected:', this.fps);
            }
        }
    }
    static getFPS() {
        return this.fps;
    }
}
LightweightPerformanceMonitor.frameCount = 0;
LightweightPerformanceMonitor.lastTime = performance.now();
LightweightPerformanceMonitor.fps = 60;
// ============================================================================
// 🎨 **MAIN COMPONENT**
// ============================================================================
const DEFAULT_MODEL = '/models/shirt.glb';
const DEFAULT_FALLBACK_URLS = [
    '/models/shirt.glb',
    import.meta.env?.VITE_DEFAULT_MODEL_URL || '',
    'https://raw.githubusercontent.com/pmndrs/drei-assets/master/shirt.glb',
    'https://market-assets.fra1.cdn.digitaloceanspaces.com/market-assets/models/tshirt/model.glb'
].filter(Boolean);
export const Shirt = () => {
    // Direct OrbitControls reference for immediate control - DEFINED FIRST
    const orbitControlsRef = useRef(null);
    // Function to directly control OrbitControls - DEFINED FIRST
    const disableOrbitControls = (enabled) => {
        if (orbitControlsRef.current) {
            orbitControlsRef.current.enabled = enabled;
            console.log('🎮 OrbitControls', enabled ? 'enabled' : 'disabled');
        }
        else {
            // Fallback to store method
            useApp.getState().setControlsEnabled(enabled);
        }
    };
    // Get OrbitControls reference from the store
    useEffect(() => {
        let interval;
        let timeout;
        const checkForControls = () => {
            const controls = useApp.getState().orbitControlsRef;
            if (controls && !orbitControlsRef.current) {
                orbitControlsRef.current = controls;
                console.log('✅ OrbitControls reference captured:', controls);
                // Clear interval once we have the reference
                if (interval) {
                    clearInterval(interval);
                }
            }
        };
        // Check immediately and then periodically (but only for a limited time)
        checkForControls();
        interval = setInterval(checkForControls, 2000);
        // Stop checking after 10 seconds to prevent spam
        timeout = setTimeout(() => {
            if (interval) {
                clearInterval(interval);
            }
            if (!orbitControlsRef.current) {
                console.warn('⚠️ OrbitControls reference not found after 10 seconds');
            }
        }, 10000);
        return () => {
            if (interval) {
                clearInterval(interval);
            }
            if (timeout) {
                clearTimeout(timeout);
            }
        };
    }, []);
    // Get state from store
    const { activeTool, brushSize, brushColor, brushOpacity, activePrintEffect, activeMaterial, modelChoice, modelUrl, modelType, modelScene, layers, composedCanvas, setHoveredTextId } = useApp();
    const modelPosition = useApp(s => s.modelPosition);
    const modelRotation = useApp(s => s.modelRotation);
    const modelBoundsHeight = useApp(s => s.modelBoundsHeight);
    const getActiveLayer = useApp(s => s.getActiveLayer);
    const composeLayers = useApp(s => s.composeLayers);
    const brushSpacing = useApp(s => s.brushSpacing);
    const brushSmoothing = useApp(s => s.brushSmoothing);
    const brushHardness = useApp(s => s.brushHardness);
    const brushFlow = useApp(s => s.brushFlow);
    const brushShape = useApp(s => s.brushShape);
    const usePressureSize = useApp(s => s.usePressureSize);
    const usePressureOpacity = useApp(s => s.usePressureOpacity);
    const blendMode = useApp(s => s.blendMode);
    const symmetryX = useApp(s => s.symmetryX);
    const symmetryY = useApp(s => s.symmetryY);
    const symmetryZ = useApp(s => s.symmetryZ);
    const snapshot = useApp(s => s.snapshot);
    const commit = useApp(s => s.commit);
    const setState = useApp.setState;
    const setCursorAngle = useApp(s => s.setCursorAngle);
    const [geometry, setGeometry] = useState(null);
    const setControlsEnabled = useApp(s => s.setControlsEnabled);
    const [loadingError, setLoadingError] = useState(null);
    const [texture, setTexture] = useState(null);
    const [composedVersion, setComposedVersion] = useState(0);
    const { invalidate, camera, size: viewportSize } = useThree();
    const paintingActiveRef = useRef(false);
    const shapeStartRef = useRef(null);
    const shapeBeforeRef = useRef(null);
    const raycasterRef = useRef(new THREE.Raycaster());
    const decals = useApp((s) => s.decals || []);
    const meshRef = useRef(null);
    // Store original materials to restore them when needed
    const originalMaterialsRef = useRef(new Map());
    useEffect(() => {
        if (!composedCanvas)
            return;
        console.log('Creating texture from composed canvas:', composedCanvas);
        const tex = new THREE.CanvasTexture(composedCanvas);
        tex.flipY = false;
        tex.anisotropy = 16;
        tex.colorSpace = THREE.SRGBColorSpace;
        console.log('Created texture:', tex);
        setTexture(tex);
    }, [composedCanvas]);
    // Store original materials when model scene is loaded
    useEffect(() => {
        if (!modelScene)
            return;
        console.log('Storing original materials for model scene');
        originalMaterialsRef.current.clear();
        // Find the first mesh and set it as meshRef for painting functions
        let firstMesh = null;
        modelScene.traverse((child) => {
            if (child.isMesh && child.material) {
                // Store the original material
                originalMaterialsRef.current.set(child, child.material);
                console.log('Stored original material for mesh:', child.name || 'unnamed');
                // Set the first mesh as meshRef for painting functions
                if (!firstMesh) {
                    firstMesh = child;
                    meshRef.current = child;
                    console.log('✅ Set meshRef to first mesh:', child.name || 'unnamed');
                }
            }
        });
        if (!firstMesh) {
            console.warn('⚠️ No mesh found in modelScene for painting functions');
        }
    }, [modelScene]);
    // Also set meshRef when geometry changes (fallback for basic geometry)
    useEffect(() => {
        if (geometry && !meshRef.current) {
            // Create a basic mesh if we have geometry but no meshRef
            const basicMesh = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial());
            meshRef.current = basicMesh;
            console.log('✅ Created basic mesh for geometry:', basicMesh);
        }
    }, [geometry]);
    // Debug: Log meshRef status whenever it changes
    useEffect(() => {
        console.log('🔍 meshRef status changed:', {
            hasMeshRef: !!meshRef.current,
            meshRefType: meshRef.current ? meshRef.current.constructor.name : 'null',
            geometry: !!geometry,
            modelScene: !!modelScene
        });
    }, [geometry, modelScene]);
    // CRITICAL FIX: Ensure meshRef is always available for painting
    useEffect(() => {
        console.log('🔍 meshRef check - geometry:', !!geometry, 'modelScene:', !!modelScene, 'current meshRef:', !!meshRef.current);
        // If we have geometry but no meshRef, create a basic mesh
        if (geometry && !meshRef.current) {
            const basicMesh = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial());
            meshRef.current = basicMesh;
            console.log('✅ CRITICAL FIX: Created fallback mesh for painting:', basicMesh);
        }
        // If we have modelScene but no meshRef, find the first mesh
        if (modelScene && !meshRef.current) {
            let firstMesh = null;
            modelScene.traverse((child) => {
                if (child.isMesh && child.material && !firstMesh) {
                    firstMesh = child;
                    meshRef.current = child;
                    console.log('✅ CRITICAL FIX: Set meshRef from modelScene:', child.name || 'unnamed');
                }
            });
            if (!firstMesh) {
                console.warn('⚠️ No mesh found in modelScene, creating fallback');
                // Create a fallback mesh from the geometry if available
                if (geometry) {
                    const fallbackMesh = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial());
                    meshRef.current = fallbackMesh;
                    console.log('✅ CRITICAL FIX: Created fallback mesh from geometry:', fallbackMesh);
                }
            }
        }
        // Final check: if still no meshRef, create one from geometry
        if (!meshRef.current && geometry) {
            const emergencyMesh = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial());
            meshRef.current = emergencyMesh;
            console.log('🚨 EMERGENCY: Created emergency mesh for painting:', emergencyMesh);
        }
    }, [geometry, modelScene]);
    // ⚡ LIGHTWEIGHT ENGINE: Create optimized height map for maximum performance
    const createHeightMap = useMemo(() => {
        if (!activePrintEffect || !composedCanvas) {
            return null;
        }
        // Only create height map for puff print effects
        if (activePrintEffect.type !== 'puff') {
            return null;
        }
        console.log('⚡ Lightweight Engine: Creating optimized height map');
        // 🚀 REVOLUTIONARY OPTIMIZATION: Use much smaller canvas for performance
        const targetSize = SmartRenderingController.getQualityLevel() === 'low' ? 256 : 512;
        // Create a much smaller canvas for height map analysis
        const heightCanvas = document.createElement('canvas');
        heightCanvas.width = targetSize;
        heightCanvas.height = targetSize;
        const heightCtx = heightCanvas.getContext('2d');
        // Draw the composed canvas to the height map at reduced size
        heightCtx.drawImage(composedCanvas, 0, 0, targetSize, targetSize);
        console.log(`⚡ Optimized height map: ${targetSize}x${targetSize} (${Math.round((targetSize * targetSize) / (2048 * 2048) * 100)}% of original size)`);
        // Get image data for fast pixel analysis
        const imageData = heightCtx.getImageData(0, 0, heightCanvas.width, heightCanvas.height);
        const data = imageData.data;
        let paintedPixels = 0;
        let maxHeightValue = 0;
        // Ultra-fast detection: Sample every 4th pixel for performance
        for (let i = 0; i < data.length; i += 16) { // Sample every 4th pixel
            const r = data[i] / 255;
            const g = data[i + 1] / 255;
            const b = data[i + 2] / 255;
            const alpha = data[i + 3] / 255;
            // Fast detection: Simple color check
            const hasColor = (r > 0.1 || g > 0.1 || b > 0.1) && alpha > 0.05;
            if (hasColor) {
                paintedPixels++;
                // Simple height calculation
                const colorIntensity = Math.max(r, g, b);
                const heightValue = Math.floor(colorIntensity * 255);
                maxHeightValue = Math.max(maxHeightValue, heightValue);
                // Set height data
                data[i] = heightValue; // Red channel
                data[i + 1] = heightValue; // Green channel
                data[i + 2] = heightValue; // Blue channel
                data[i + 3] = 255; // Alpha
            }
            else {
                // Flat surface
                data[i] = 0;
                data[i + 1] = 0;
                data[i + 2] = 0;
                data[i + 3] = 255;
            }
        }
        heightCtx.putImageData(imageData, 0, 0);
        console.log(`⚡ Lightweight height map: ${paintedPixels} painted pixels, max height: ${maxHeightValue}`);
        if (paintedPixels === 0) {
            console.warn('⚠️ No painted areas detected - check canvas composition');
        }
        return heightCanvas;
    }, [activePrintEffect, composedCanvas, composedVersion]);
    // 🚨 CRITICAL FIX: Proper 3D displacement system for visible puff effects
    const applyPuffDisplacement = useMemo(() => {
        if (!activePrintEffect || activePrintEffect.type !== 'puff' || !meshRef.current) {
            return null;
        }
        console.log('🚨 CRITICAL: Applying REAL 3D displacement for visible puff effects');
        const mesh = meshRef.current;
        const geometry = mesh.geometry;
        if (!geometry.attributes.position) {
            console.log('❌ No position attributes found in geometry');
            return null;
        }
        // Get the height map for displacement calculation
        const heightMap = createHeightMap;
        if (!heightMap) {
            console.log('❌ No height map available for displacement');
            return null;
        }
        console.log('✅ Height map available, applying REAL 3D displacement');
        // CRITICAL: Use the Lightweight Engine for REAL 3D displacement
        try {
            const displacedGeometry = NewClosetLightweightEngine.calculateAdvancedDisplacement(heightMap, geometry, activePrintEffect);
            if (displacedGeometry) {
                // CRITICAL: Actually apply the displaced geometry to the mesh
                mesh.geometry = displacedGeometry;
                console.log('🚨 CRITICAL: 3D displacement geometry applied to mesh');
                // Force render update
                invalidate();
                return displacedGeometry;
            }
        }
        catch (error) {
            console.error('❌ Error in 3D displacement:', error);
        }
        return null;
    }, [activePrintEffect, createHeightMap, meshRef, invalidate]);
    // Apply texture to model materials whenever texture changes
    useEffect(() => {
        if (!texture || !modelScene)
            return;
        console.log('=== TEXTURE APPLICATION DEBUG ===');
        console.log('Texture:', texture);
        console.log('Texture image:', texture.image);
        console.log('Texture needsUpdate:', texture.needsUpdate);
        console.log('Model scene:', modelScene);
        console.log('Composed canvas exists:', !!composedCanvas);
        console.log('Composed canvas size:', composedCanvas ? `${composedCanvas.width}x${composedCanvas.height}` : 'none');
        // Create height map for 3D displacement if puff print is active
        const heightMap = createHeightMap;
        console.log('Height map available:', !!heightMap);
        // Get displaced geometry for puff print effects
        const displacedGeometry = applyPuffDisplacement;
        console.log('Displaced geometry available:', !!displacedGeometry);
        // Always apply the texture to show the composed result (base + paint)
        // This ensures the model shows both the base layer and any painting
        let appliedCount = 0;
        modelScene.traverse((child) => {
            if (child.isMesh && child.material) {
                console.log('Found mesh:', child.name || 'unnamed', 'with material:', child.material);
                // 🚨 CRITICAL: Apply displaced geometry for puff print effects
                if (displacedGeometry && activePrintEffect?.type === 'puff') {
                    console.log('🚨 CRITICAL: Applying displaced geometry for 3D puff effect');
                    child.geometry = displacedGeometry;
                    console.log('✅ Displaced geometry applied to mesh');
                }
                if (Array.isArray(child.material)) {
                    // Handle multiple materials
                    child.material.forEach((mat) => {
                        mat.map = texture;
                        // 🚨 CRITICAL: Enable displacement mapping for 3D effects visibility
                        if (activePrintEffect?.type === 'puff') {
                            mat.displacementMap = texture;
                            mat.displacementScale = 5.0; // CRITICAL: Make displacement highly visible
                            mat.displacementBias = 0.0;
                            console.log('🚨 CRITICAL: Displacement mapping enabled for puff effects');
                        }
                        // Reset material properties to default fabric appearance
                        mat.roughness = 0.8; // Natural fabric roughness
                        mat.metalness = 0.0; // Non-metallic for fabric
                        mat.transparent = false;
                        mat.opacity = 1.0;
                        mat.side = THREE.DoubleSide;
                        mat.needsUpdate = true;
                        appliedCount++;
                        console.log('Applied texture to material in array:', mat);
                    });
                }
                else {
                    // Handle single material
                    child.material.map = texture;
                    // 🚨 CRITICAL: Enable displacement mapping for 3D effects visibility
                    if (activePrintEffect?.type === 'puff') {
                        child.material.displacementMap = texture;
                        child.material.displacementScale = 5.0; // CRITICAL: Make displacement highly visible
                        child.material.displacementBias = 0.0;
                        console.log('🚨 CRITICAL: Displacement mapping enabled for puff effects');
                    }
                    // Reset material properties to default fabric appearance
                    child.material.roughness = 0.8; // Natural fabric roughness
                    child.material.metalness = 0.0; // Non-metallic for fabric
                    child.material.transparent = false;
                    child.material.opacity = 1.0;
                    child.material.side = THREE.DoubleSide;
                    child.material.needsUpdate = true;
                    appliedCount++;
                    console.log('Applied texture to single material:', child.material);
                }
                console.log('Applied texture to mesh:', child.name || 'unnamed');
            }
        });
        console.log(`Applied texture to ${appliedCount} materials`);
        console.log('=== END TEXTURE APPLICATION DEBUG ===');
        // Force a render update
        invalidate();
    }, [texture, modelScene, invalidate, createHeightMap, applyPuffDisplacement, activePrintEffect]);
    // Mark texture dirty whenever layers/decals are recomposed
    useEffect(() => {
        if (texture) {
            texture.needsUpdate = true;
            invalidate();
            console.log('Texture updated, needsUpdate set to true');
        }
    }, [composedVersion, texture, invalidate]);
    // Clear text hover state and re-enable controls when tool changes
    useEffect(() => {
        if (activeTool !== 'selectText') {
            useApp.getState().setHoveredTextId(null);
            document.body.style.cursor = 'default';
        }
        // Re-enable OrbitControls when switching away from text transformation tools
        if (!['transform', 'move', 'moveText'].includes(activeTool)) {
            disableOrbitControls(true);
        }
    }, [activeTool]);
    // TODO: Implement text hover state management
    // Force texture recreation when composed canvas changes significantly
    useEffect(() => {
        if (!composedCanvas)
            return;
        console.log('Recreating texture from updated composed canvas');
        console.log('Canvas dimensions:', composedCanvas.width, 'x', composedCanvas.height);
        // Recreate texture to ensure it's up to date
        const tex = new THREE.CanvasTexture(composedCanvas);
        tex.flipY = false;
        tex.anisotropy = 16;
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.generateMipmaps = true;
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.wrapS = THREE.ClampToEdgeWrapping;
        tex.wrapT = THREE.ClampToEdgeWrapping;
        console.log('New texture created:', tex);
        setTexture(tex);
    }, [composedVersion, composedCanvas]);
    // Performance optimization variables
    let lastComposeTime = 0;
    let lastTextureUpdate = 0;
    let lastX = -1;
    let lastY = -1;
    const paintAtEvent = (e) => {
        console.log('🎨 paintAtEvent called with tool:', activeTool, 'event:', e);
        console.log('🔍 Debug refs:', {
            paintingActiveRef: paintingActiveRef.current,
            meshRef: meshRef.current,
            paintingActiveRefType: typeof paintingActiveRef.current,
            meshRefType: typeof meshRef.current
        });
        if (!paintingActiveRef.current) {
            console.log('❌ Painting not active');
            return;
        }
        if (!meshRef.current) {
            console.error('🚨 CRITICAL: No meshRef available for painting!');
            console.error('🚨 This should not happen - meshRef should always be set');
            // Emergency fallback: try to create a mesh from geometry
            if (geometry) {
                const emergencyMesh = new THREE.Mesh(geometry, new THREE.MeshStandardMaterial());
                meshRef.current = emergencyMesh;
                console.log('🚨 EMERGENCY: Created emergency mesh for painting:', emergencyMesh);
            }
            else {
                console.error('🚨 No geometry available either - cannot paint');
                return;
            }
        }
        const uv = e.uv;
        if (!uv) {
            console.log('❌ No UV coordinates');
            return;
        }
        const layer = getActiveLayer();
        if (!layer) {
            console.error('❌ No active layer available');
            return;
        }
        if (!layer.canvas) {
            console.error('❌ Layer has no canvas:', layer);
            return;
        }
        console.log('✅ Painting conditions met, proceeding with tool:', activeTool);
        console.log('✅ Layer canvas dimensions:', layer.canvas.width, 'x', layer.canvas.height);
        const canvas = layer.canvas;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
            console.error('❌ Could not get 2D context from layer canvas');
            return;
        }
        // Get current print effect and material
        const currentPrintEffect = useApp.getState().activePrintEffect;
        const currentMaterial = useApp.getState().activeMaterial;
        // Calculate position and size
        const x = Math.floor(uv.x * canvas.width);
        const y = Math.floor(uv.y * canvas.height);
        // CONTINUOUS LINE PAINTING: Interpolate between points for smooth lines
        if (lastX !== -1 && lastY !== -1) {
            const brushStrokeMode = useApp.getState().brushStrokeMode || 'continuous';
            if (brushStrokeMode === 'continuous') {
                // Draw continuous line by interpolating between points
                const dx = x - lastX;
                const dy = y - lastY;
                const distance = Math.sqrt(dx * dx + dy * dy);
                const steps = Math.max(1, Math.floor(distance / (brushSize / 4))); // Smooth interpolation
                for (let i = 0; i <= steps; i++) {
                    const t = i / steps;
                    const interpX = Math.floor(lastX + dx * t);
                    const interpY = Math.floor(lastY + dy * t);
                    // Paint at interpolated point
                    paintAtPoint(ctx, interpX, interpY, layer, currentPrintEffect, currentMaterial);
                }
            }
            else if (brushStrokeMode === 'dots') {
                // Paint only at current point (existing behavior)
                paintAtPoint(ctx, x, y, layer, currentPrintEffect, currentMaterial);
            }
            else if (brushStrokeMode === 'dashes') {
                // Paint with gaps for dashed effect
                const dashLength = brushSize * 2;
                const gapLength = brushSize;
                const totalLength = dashLength + gapLength;
                const distance = Math.sqrt((x - lastX) ** 2 + (y - lastY) ** 2);
                if (distance > totalLength) {
                    // Only paint if we've moved far enough for a new dash
                    paintAtPoint(ctx, x, y, layer, currentPrintEffect, currentMaterial);
                }
            }
            else if (brushStrokeMode === 'pattern') {
                // Paint with pattern spacing
                const patternSpacing = brushSize * 1.5;
                const distance = Math.sqrt((x - lastX) ** 2 + (y - lastY) ** 2);
                if (distance > patternSpacing) {
                    paintAtPoint(ctx, x, y, layer, currentPrintEffect, currentMaterial);
                }
            }
        }
        else {
            // First point - always paint
            paintAtPoint(ctx, x, y, layer, currentPrintEffect, currentMaterial);
        }
        // Update last position for next interpolation
        lastX = x;
        lastY = y;
        // Performance optimization: only update when necessary
        if (Date.now() - lastComposeTime > 50) { // Limit to 20fps for composition
            lastComposeTime = Date.now();
            // CRITICAL FIX: Re-compose layers and update texture
            try {
                composeLayers();
                updateComposedTexture();
                console.log('✅ Layers recomposed and texture updated after painting');
            }
            catch (error) {
                console.error('❌ Error updating layers/texture:', error);
            }
        }
    };
    // Helper function to paint at a specific point with the current tool
    const paintAtPoint = (ctx, x, y, layer, currentPrintEffect, currentMaterial) => {
        // TOOL-SPECIFIC BEHAVIOR
        switch (activeTool) {
            case 'brush':
                // Regular brush painting
                handleBrushPainting(ctx, x, y, layer, currentPrintEffect, currentMaterial);
                break;
            case 'puffPrint':
                // Puff print effect - creates raised, foamy texture
                handlePuffPrint(ctx, x, y, layer, currentPrintEffect, currentMaterial);
                break;
            case 'embroidery':
                // Embroidery effect - creates stitched texture
                handleEmbroidery(ctx, x, y, layer, currentPrintEffect, currentMaterial);
                break;
            case 'foil':
                // Foil effect - creates metallic shine
                handleFoil(ctx, x, y, layer, currentPrintEffect, currentMaterial);
                break;
            case 'vinyl':
                // Vinyl effect - creates smooth, glossy texture
                handleVinyl(ctx, x, y, layer, currentPrintEffect, currentMaterial);
                break;
            case 'glitter':
                // Glitter effect - creates sparkly texture
                handleGlitter(ctx, x, y, layer, currentPrintEffect, currentMaterial);
                break;
            case 'metallic':
                // Metallic effect - creates metallic shine
                handleMetallic(ctx, x, y, layer, currentPrintEffect, currentMaterial);
                break;
            case 'flock':
                // Flock effect - creates velvety texture
                handleFlock(ctx, x, y, layer, currentPrintEffect, currentMaterial);
                break;
            case 'eraser':
                // Eraser - removes paint/effects
                handleEraser(ctx, x, y, layer);
                break;
            default:
                // Default to brush behavior for unknown tools
                console.log('⚠️ Unknown tool, defaulting to brush:', activeTool);
                handleBrushPainting(ctx, x, y, layer, currentPrintEffect, currentMaterial);
                break;
        }
    };
    // Function to update the composed texture
    const updateComposedTexture = () => {
        if (texture) {
            texture.needsUpdate = true;
            invalidate();
            console.log('✅ Texture updated, needsUpdate set to true');
        }
        else {
            console.warn('⚠️ No texture available for update');
        }
    };
    // CRITICAL FIX: Force texture recreation when composed canvas changes
    useEffect(() => {
        if (composedCanvas && !texture) {
            console.log('🔄 Creating new texture from composed canvas');
            const tex = new THREE.CanvasTexture(composedCanvas);
            tex.flipY = false;
            tex.anisotropy = 16;
            tex.colorSpace = THREE.SRGBColorSpace;
            tex.generateMipmaps = true;
            tex.minFilter = THREE.LinearMipmapLinearFilter;
            tex.magFilter = THREE.LinearFilter;
            tex.wrapS = THREE.ClampToEdgeWrapping;
            tex.wrapT = THREE.ClampToEdgeWrapping;
            setTexture(tex);
            console.log('✅ New texture created:', tex);
        }
    }, [composedCanvas, texture]);
    // TOOL-SPECIFIC HANDLER FUNCTIONS
    // Regular brush painting
    const handleBrushPainting = (ctx, x, y, layer, currentPrintEffect, currentMaterial) => {
        const size = Math.max(1, Math.round(brushSize));
        // Set up context for drawing
        ctx.globalCompositeOperation = blendMode;
        ctx.globalAlpha = brushOpacity;
        ctx.fillStyle = brushColor;
        // Draw based on brush shape
        if (brushShape === 'square') {
            ctx.fillRect(x - size / 2, y - size / 2, size, size);
        }
        else if (brushShape === 'airbrush') {
            const gradient = ctx.createRadialGradient(x, y, 0, x, y, size / 2);
            gradient.addColorStop(0, brushColor);
            gradient.addColorStop(1, withAlpha(brushColor, 0));
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(x, y, size / 2, 0, Math.PI * 2);
            ctx.fill();
        }
        else if (brushShape === 'calligraphy') {
            ctx.save();
            ctx.translate(x, y);
            ctx.rotate(0);
            ctx.beginPath();
            ctx.ellipse(0, 0, size * 0.7, size * 0.3, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
        else {
            // Default round brush
            ctx.beginPath();
            ctx.arc(x, y, size / 2, 0, Math.PI * 2);
            ctx.fill();
        }
        console.log('✅ Brush painting applied at:', x, y);
    };
    // 🚨 CRITICAL FIX: Puff print effect with REAL 3D displacement
    const handlePuffPrint = (ctx, x, y, layer, currentPrintEffect, currentMaterial) => {
        // Set active effect in lightweight tool manager
        LightweightToolManager.setActiveEffect({
            type: 'puff',
            height: currentPrintEffect?.height || 0.2,
            density: currentPrintEffect?.density || 0.8
        });
        const size = Math.max(1, Math.round(brushSize * (currentPrintEffect?.height || 1.0)));
        // Set up context for puff effect
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 0.95;
        // Create the enhanced puff effect using the existing function
        createPuffPrintEffect(ctx, x, y, size, currentPrintEffect);
        // 🚨 CRITICAL: Trigger REAL 3D displacement update
        console.log('🚨 CRITICAL: Puff print effect applied at:', x, y, 'with height:', currentPrintEffect?.height);
        console.log('🔄 Triggering REAL 3D displacement for visible effects');
        // Force recomposition and REAL 3D update
        try {
            // Update the composed canvas immediately
            composeLayers();
            // Force height map recreation
            const heightMap = createHeightMap;
            if (heightMap) {
                console.log('✅ Height map updated for REAL 3D displacement');
                // CRITICAL: Use lightweight engine for REAL 3D displacement
                if (meshRef.current) {
                    const displacedGeometry = NewClosetLightweightEngine.calculateAdvancedDisplacement(heightMap, meshRef.current.geometry, currentPrintEffect);
                    if (displacedGeometry) {
                        // CRITICAL: Actually apply the displaced geometry
                        meshRef.current.geometry = displacedGeometry;
                        console.log('🚨 CRITICAL: REAL 3D displacement applied to mesh');
                        // Force render update
                        invalidate();
                    }
                }
            }
        }
        catch (error) {
            console.error('❌ Error in REAL 3D displacement:', error);
        }
    };
    // Embroidery effect - creates stitched texture
    const handleEmbroidery = (ctx, x, y, layer, currentPrintEffect, currentMaterial) => {
        const size = Math.max(1, Math.round(brushSize));
        // Set up context for embroidery
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 0.95;
        // Create the embroidery effect using the existing function
        createEmbroideryEffect(ctx, x, y, size, currentPrintEffect);
        console.log('✅ Embroidery effect applied at:', x, y);
    };
    // Foil effect - creates metallic shine
    const handleFoil = (ctx, x, y, layer, currentPrintEffect, currentMaterial) => {
        const size = Math.max(1, Math.round(brushSize));
        // Set up context for foil
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 0.95;
        // Create the foil effect using the existing function
        createFoilEffect(ctx, x, y, size, currentPrintEffect);
        console.log('✅ Foil effect applied at:', x, y);
    };
    // Vinyl effect - creates smooth, glossy texture
    const handleVinyl = (ctx, x, y, layer, currentPrintEffect, currentMaterial) => {
        const size = Math.max(1, Math.round(brushSize));
        // Set up context for vinyl
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 0.9;
        // Create the vinyl effect using the existing function
        createVinylEffect(ctx, x, y, size, currentPrintEffect);
        console.log('✅ Vinyl effect applied at:', x, y);
    };
    // Glitter effect - creates sparkly texture
    const handleGlitter = (ctx, x, y, layer, currentPrintEffect, currentMaterial) => {
        const size = Math.max(1, Math.round(brushSize));
        // Set up context for glitter
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 0.9;
        // Create the glitter effect using the existing function
        createGlitterEffect(ctx, x, y, size, currentPrintEffect);
        console.log('✅ Glitter effect applied at:', x, y);
    };
    // Metallic effect - creates metallic shine
    const handleMetallic = (ctx, x, y, layer, currentPrintEffect, currentMaterial) => {
        const size = Math.max(1, Math.round(brushSize));
        // Set up context for metallic
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 0.95;
        // Create the metallic effect using the existing function
        createMetallicEffect(ctx, x, y, size, currentPrintEffect);
        console.log('✅ Metallic effect applied at:', x, y);
    };
    // Flock effect - creates velvety texture
    const handleFlock = (ctx, x, y, layer, currentPrintEffect, currentMaterial) => {
        const size = Math.max(1, Math.round(brushSize));
        // Set up context for flock
        ctx.globalCompositeOperation = 'source-over';
        ctx.globalAlpha = 0.9;
        // Create the flock effect using the existing function
        createFlockEffect(ctx, x, y, size, currentPrintEffect);
        console.log('✅ Flock effect applied at:', x, y);
    };
    // Eraser - removes paint/effects
    const handleEraser = (ctx, x, y, layer) => {
        const size = Math.max(1, Math.round(brushSize));
        // Set up context for erasing
        ctx.globalCompositeOperation = 'destination-out';
        ctx.globalAlpha = 1.0;
        ctx.fillStyle = 'rgba(0, 0, 0, 1)';
        // Erase in the shape of the brush
        if (brushShape === 'square') {
            ctx.fillRect(x - size / 2, y - size / 2, size, size);
        }
        else {
            // Default round eraser
            ctx.beginPath();
            ctx.arc(x, y, size / 2, 0, Math.PI * 2);
            ctx.fill();
        }
        console.log('✅ Eraser applied at:', x, y);
    };
    // Helper functions for print effects
    const withAlpha = (color, alpha) => {
        const hex = color.replace('#', '');
        const r = parseInt(hex.substr(0, 2), 16);
        const g = parseInt(hex.substr(2, 2), 16);
        const b = parseInt(hex.substr(4, 2), 16);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    };
    // ENHANCED embroidery effect - creates realistic stitched texture
    const createEmbroideryEffect = (ctx, x, y, size, effect) => {
        const stitchDensity = effect?.stitchDensity || 0.8;
        const stitchLength = effect?.stitchLength || 0.6;
        const threadThickness = size * 0.08;
        ctx.save();
        // Create realistic embroidery with multiple stitch types
        const baseRadius = size / 2;
        const stitchCount = Math.floor(12 * stitchDensity);
        // Satin stitch (smooth, parallel stitches)
        ctx.strokeStyle = brushColor;
        ctx.lineWidth = threadThickness;
        ctx.lineCap = 'round';
        for (let i = 0; i < stitchCount; i++) {
            const angle = (i / stitchCount) * Math.PI * 2;
            const startX = x + Math.cos(angle) * baseRadius * 0.3;
            const startY = y + Math.sin(angle) * baseRadius * 0.3;
            const endX = x + Math.cos(angle) * baseRadius * 0.8;
            const endY = y + Math.sin(angle) * baseRadius * 0.8;
            ctx.beginPath();
            ctx.moveTo(startX, startY);
            ctx.lineTo(endX, endY);
            ctx.stroke();
        }
        // Cross stitch pattern (X-shaped stitches)
        ctx.strokeStyle = withAlpha(brushColor, 0.8);
        ctx.lineWidth = threadThickness * 0.7;
        for (let i = 0; i < stitchCount / 2; i++) {
            const angle = (i / (stitchCount / 2)) * Math.PI * 2;
            const centerX = x + Math.cos(angle) * baseRadius * 0.5;
            const centerY = y + Math.sin(angle) * baseRadius * 0.5;
            const stitchSize = baseRadius * 0.3;
            // First diagonal
            ctx.beginPath();
            ctx.moveTo(centerX - stitchSize, centerY - stitchSize);
            ctx.lineTo(centerX + stitchSize, centerY + stitchSize);
            ctx.stroke();
            // Second diagonal
            ctx.beginPath();
            ctx.moveTo(centerX + stitchSize, centerY - stitchSize);
            ctx.lineTo(centerX - stitchSize, centerY + stitchSize);
            ctx.stroke();
        }
        // French knots (raised texture)
        const knotCount = Math.floor(6 * stitchDensity);
        for (let i = 0; i < knotCount; i++) {
            const angle = (i / knotCount) * Math.PI * 2;
            const knotX = x + Math.cos(angle) * baseRadius * 0.6;
            const knotY = y + Math.sin(angle) * baseRadius * 0.6;
            const knotSize = threadThickness * 2;
            ctx.fillStyle = brushColor;
            ctx.beginPath();
            ctx.arc(knotX, knotY, knotSize, 0, Math.PI * 2);
            ctx.fill();
            // Add highlight for 3D effect
            ctx.fillStyle = withAlpha(lightenColor(brushColor, 0.3), 0.6);
            ctx.beginPath();
            ctx.arc(knotX - knotSize * 0.3, knotY - knotSize * 0.3, knotSize * 0.4, 0, Math.PI * 2);
            ctx.fill();
        }
        // Chain stitch outline
        ctx.strokeStyle = withAlpha(brushColor, 0.9);
        ctx.lineWidth = threadThickness * 1.2;
        ctx.beginPath();
        ctx.arc(x, y, baseRadius * 0.9, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
        console.log('🎨 Enhanced embroidery effect created with realistic stitches');
    };
    const createFoilEffect = (ctx, x, y, size, effect) => {
        const foilType = effect?.foilType || 'gold';
        const shineIntensity = effect?.shineIntensity || 0.8;
        ctx.save();
        // Create realistic foil effect with metallic appearance
        const baseRadius = size / 2;
        // Base foil color based on type
        let foilColor, highlightColor, shadowColor;
        switch (foilType) {
            case 'gold':
                foilColor = '#FFD700';
                highlightColor = '#FFF8DC';
                shadowColor = '#B8860B';
                break;
            case 'silver':
                foilColor = '#C0C0C0';
                highlightColor = '#F5F5F5';
                shadowColor = '#808080';
                break;
            case 'copper':
                foilColor = '#CD7F32';
                highlightColor = '#FFE4B5';
                shadowColor = '#8B4513';
                break;
            default:
                foilColor = '#FFD700';
                highlightColor = '#FFF8DC';
                shadowColor = '#B8860B';
        }
        // Create metallic gradient base
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, baseRadius);
        gradient.addColorStop(0, foilColor);
        gradient.addColorStop(0.3, highlightColor);
        gradient.addColorStop(0.7, foilColor);
        gradient.addColorStop(1, shadowColor);
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, baseRadius, 0, Math.PI * 2);
        ctx.fill();
        // Add multiple shine highlights for realistic metallic look
        const highlightCount = Math.floor(8 * shineIntensity);
        for (let i = 0; i < highlightCount; i++) {
            const angle = (i / highlightCount) * Math.PI * 2;
            const highlightRadius = baseRadius * (0.2 + Math.random() * 0.3);
            const highlightX = x + Math.cos(angle) * baseRadius * 0.4;
            const highlightY = y + Math.sin(angle) * baseRadius * 0.4;
            const highlightGradient = ctx.createRadialGradient(highlightX, highlightY, 0, highlightX, highlightY, highlightRadius);
            highlightGradient.addColorStop(0, withAlpha(highlightColor, 0.8));
            highlightGradient.addColorStop(0.5, withAlpha(highlightColor, 0.4));
            highlightGradient.addColorStop(1, withAlpha(highlightColor, 0));
            ctx.fillStyle = highlightGradient;
            ctx.beginPath();
            ctx.arc(highlightX, highlightY, highlightRadius, 0, Math.PI * 2);
            ctx.fill();
        }
        // Add specular highlight (main shine)
        const specularRadius = baseRadius * 0.4;
        const specularX = x - baseRadius * 0.3;
        const specularY = y - baseRadius * 0.3;
        const specularGradient = ctx.createRadialGradient(specularX, specularY, 0, specularX, specularY, specularRadius);
        specularGradient.addColorStop(0, withAlpha(highlightColor, 0.9));
        specularGradient.addColorStop(0.3, withAlpha(highlightColor, 0.6));
        specularGradient.addColorStop(0.7, withAlpha(highlightColor, 0.3));
        specularGradient.addColorStop(1, withAlpha(highlightColor, 0));
        ctx.fillStyle = specularGradient;
        ctx.beginPath();
        ctx.arc(specularX, specularY, specularRadius, 0, Math.PI * 2);
        ctx.fill();
        // Add subtle texture for foil grain
        for (let i = 0; i < 20; i++) {
            const grainX = x + (Math.random() - 0.5) * baseRadius * 1.5;
            const grainY = y + (Math.random() - 0.5) * baseRadius * 1.5;
            const grainSize = Math.random() * 2;
            ctx.fillStyle = withAlpha(shadowColor, 0.1);
            ctx.beginPath();
            ctx.arc(grainX, grainY, grainSize, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.restore();
        console.log('✨ Enhanced foil effect created with realistic metallic appearance');
    };
    const createVinylEffect = (ctx, x, y, size, effect) => {
        const vinylType = effect?.vinylType || 'matte';
        const glossiness = effect?.glossiness || 0.7;
        ctx.save();
        // Create realistic vinyl effect with smooth, glossy texture
        const baseRadius = size / 2;
        // Base vinyl color with slight transparency for depth
        ctx.fillStyle = withAlpha(brushColor, 0.95);
        ctx.beginPath();
        ctx.arc(x, y, baseRadius, 0, Math.PI * 2);
        ctx.fill();
        // Add glossy highlight based on vinyl type
        if (vinylType === 'glossy' || glossiness > 0.5) {
            const highlightRadius = baseRadius * 0.6;
            const highlightX = x - baseRadius * 0.3;
            const highlightY = y - baseRadius * 0.3;
            const highlightGradient = ctx.createRadialGradient(highlightX, highlightY, 0, highlightX, highlightY, highlightRadius);
            highlightGradient.addColorStop(0, withAlpha('#FFFFFF', 0.4 * glossiness));
            highlightGradient.addColorStop(0.3, withAlpha('#FFFFFF', 0.2 * glossiness));
            highlightGradient.addColorStop(0.7, withAlpha('#FFFFFF', 0.1 * glossiness));
            highlightGradient.addColorStop(1, withAlpha('#FFFFFF', 0));
            ctx.fillStyle = highlightGradient;
            ctx.beginPath();
            ctx.arc(highlightX, highlightY, highlightRadius, 0, Math.PI * 2);
            ctx.fill();
        }
        // Add subtle texture for vinyl surface
        const textureDensity = Math.floor(15 * glossiness);
        for (let i = 0; i < textureDensity; i++) {
            const textureX = x + (Math.random() - 0.5) * baseRadius * 1.5;
            const textureY = y + (Math.random() - 0.5) * baseRadius * 1.5;
            const textureSize = Math.random() * 3;
            // Subtle texture dots
            ctx.fillStyle = withAlpha(brushColor, 0.1);
            ctx.beginPath();
            ctx.arc(textureX, textureY, textureSize, 0, Math.PI * 2);
            ctx.fill();
        }
        // Add edge definition for clean vinyl look
        ctx.strokeStyle = withAlpha(brushColor, 0.8);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x, y, baseRadius, 0, Math.PI * 2);
        ctx.stroke();
        // Add inner shadow for depth
        const shadowRadius = baseRadius * 0.8;
        const shadowGradient = ctx.createRadialGradient(x, y, 0, x, y, shadowRadius);
        shadowGradient.addColorStop(0, withAlpha('#000000', 0));
        shadowGradient.addColorStop(0.7, withAlpha('#000000', 0));
        shadowGradient.addColorStop(1, withAlpha('#000000', 0.1));
        ctx.fillStyle = shadowGradient;
        ctx.beginPath();
        ctx.arc(x, y, shadowRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        console.log('🎨 Enhanced vinyl effect created with realistic glossy texture');
    };
    const createGlitterEffect = (ctx, x, y, size, effect) => {
        const glitterDensity = effect?.glitterDensity || 0.8;
        const glitterColors = effect?.glitterColors || ['#FFFFFF', '#FFD700', '#FF69B4', '#87CEEB'];
        const sparkleIntensity = effect?.sparkleIntensity || 0.7;
        ctx.save();
        // Create realistic glitter effect with multiple sparkle types
        const baseRadius = size / 2;
        // Base glitter area with slight transparency
        ctx.fillStyle = withAlpha(brushColor, 0.9);
        ctx.beginPath();
        ctx.arc(x, y, baseRadius, 0, Math.PI * 2);
        ctx.fill();
        // Add multiple layers of glitter particles
        const particleCount = Math.floor(25 * glitterDensity);
        const sparkleCount = Math.floor(15 * sparkleIntensity);
        // Small glitter particles (background)
        for (let i = 0; i < particleCount; i++) {
            const particleX = x + (Math.random() - 0.5) * baseRadius * 1.8;
            const particleY = y + (Math.random() - 0.5) * baseRadius * 1.8;
            const particleSize = Math.random() * 2 + 1;
            const particleColor = glitterColors[Math.floor(Math.random() * glitterColors.length)];
            ctx.fillStyle = withAlpha(particleColor, 0.8);
            ctx.beginPath();
            ctx.arc(particleX, particleY, particleSize, 0, Math.PI * 2);
            ctx.fill();
        }
        // Medium sparkles (mid-layer)
        for (let i = 0; i < sparkleCount; i++) {
            const sparkleX = x + (Math.random() - 0.5) * baseRadius * 1.4;
            const sparkleY = y + (Math.random() - 0.5) * baseRadius * 1.4;
            const sparkleSize = Math.random() * 3 + 2;
            const sparkleColor = glitterColors[Math.floor(Math.random() * glitterColors.length)];
            // Create star-shaped sparkles
            ctx.fillStyle = withAlpha(sparkleColor, 0.9);
            ctx.beginPath();
            // Draw star shape
            const starPoints = 5;
            const outerRadius = sparkleSize;
            const innerRadius = sparkleSize * 0.5;
            for (let j = 0; j < starPoints * 2; j++) {
                const angle = (j * Math.PI) / starPoints;
                const radius = j % 2 === 0 ? outerRadius : innerRadius;
                const starX = sparkleX + Math.cos(angle) * radius;
                const starY = sparkleY + Math.sin(angle) * radius;
                if (j === 0) {
                    ctx.moveTo(starX, starY);
                }
                else {
                    ctx.lineTo(starX, starY);
                }
            }
            ctx.closePath();
            ctx.fill();
        }
        // Large highlight sparkles (foreground)
        const highlightCount = Math.floor(8 * sparkleIntensity);
        for (let i = 0; i < highlightCount; i++) {
            const highlightX = x + (Math.random() - 0.5) * baseRadius * 1.0;
            const highlightY = y + (Math.random() - 0.5) * baseRadius * 1.0;
            const highlightSize = Math.random() * 4 + 3;
            // Create diamond-shaped highlights
            ctx.fillStyle = withAlpha('#FFFFFF', 0.95);
            ctx.beginPath();
            ctx.moveTo(highlightX, highlightY - highlightSize);
            ctx.lineTo(highlightX + highlightSize * 0.7, highlightY);
            ctx.lineTo(highlightX, highlightY + highlightSize);
            ctx.lineTo(highlightX - highlightSize * 0.7, highlightY);
            ctx.closePath();
            ctx.fill();
            // Add inner highlight
            ctx.fillStyle = withAlpha('#FFFFFF', 0.6);
            ctx.beginPath();
            ctx.arc(highlightX, highlightY, highlightSize * 0.3, 0, Math.PI * 2);
            ctx.fill();
        }
        // Add subtle glow effect around the glitter area
        const glowRadius = baseRadius * 1.2;
        const glowGradient = ctx.createRadialGradient(x, y, 0, x, y, glowRadius);
        glowGradient.addColorStop(0, withAlpha(brushColor, 0.1));
        glowGradient.addColorStop(0.7, withAlpha(brushColor, 0.05));
        glowGradient.addColorStop(1, withAlpha(brushColor, 0));
        ctx.fillStyle = glowGradient;
        ctx.beginPath();
        ctx.arc(x, y, glowRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        console.log('✨ Enhanced glitter effect created with realistic sparkles and particles');
    };
    const createMetallicEffect = (ctx, x, y, size, effect) => {
        const metallicType = effect?.metallicType || 'chrome';
        const reflectivity = effect?.reflectivity || 0.8;
        ctx.save();
        // Create realistic metallic effect with proper reflections
        const baseRadius = size / 2;
        // Base metallic color with gradient
        const baseGradient = ctx.createRadialGradient(x, y, 0, x, y, baseRadius);
        baseGradient.addColorStop(0, brushColor);
        baseGradient.addColorStop(0.3, lightenColor(brushColor, 0.3));
        baseGradient.addColorStop(0.7, brushColor);
        baseGradient.addColorStop(1, darkenColor(brushColor, 0.2));
        ctx.fillStyle = baseGradient;
        ctx.beginPath();
        ctx.arc(x, y, baseRadius, 0, Math.PI * 2);
        ctx.fill();
        // Add realistic metallic reflections
        const reflectionCount = Math.floor(12 * reflectivity);
        for (let i = 0; i < reflectionCount; i++) {
            const angle = (i / reflectionCount) * Math.PI * 2;
            const reflectionRadius = baseRadius * (0.2 + Math.random() * 0.4);
            const reflectionX = x + Math.cos(angle) * baseRadius * 0.5;
            const reflectionY = y + Math.sin(angle) * baseRadius * 0.5;
            const reflectionGradient = ctx.createRadialGradient(reflectionX, reflectionY, 0, reflectionX, reflectionY, reflectionRadius);
            reflectionGradient.addColorStop(0, withAlpha('#FFFFFF', 0.7 * reflectivity));
            reflectionGradient.addColorStop(0.4, withAlpha('#FFFFFF', 0.4 * reflectivity));
            reflectionGradient.addColorStop(0.8, withAlpha('#FFFFFF', 0.1 * reflectivity));
            reflectionGradient.addColorStop(1, withAlpha('#FFFFFF', 0));
            ctx.fillStyle = reflectionGradient;
            ctx.beginPath();
            ctx.arc(reflectionX, reflectionY, reflectionRadius, 0, Math.PI * 2);
            ctx.fill();
        }
        // Add specular highlight (main reflection)
        const specularRadius = baseRadius * 0.5;
        const specularX = x - baseRadius * 0.3;
        const specularY = y - baseRadius * 0.3;
        const specularGradient = ctx.createRadialGradient(specularX, specularY, 0, specularX, specularY, specularRadius);
        specularGradient.addColorStop(0, withAlpha('#FFFFFF', 0.9 * reflectivity));
        specularGradient.addColorStop(0.2, withAlpha('#FFFFFF', 0.7 * reflectivity));
        specularGradient.addColorStop(0.5, withAlpha('#FFFFFF', 0.4 * reflectivity));
        specularGradient.addColorStop(0.8, withAlpha('#FFFFFF', 0.1 * reflectivity));
        specularGradient.addColorStop(1, withAlpha('#FFFFFF', 0));
        ctx.fillStyle = specularGradient;
        ctx.beginPath();
        ctx.arc(specularX, specularY, specularRadius, 0, Math.PI * 2);
        ctx.fill();
        // Add metallic grain texture
        const grainCount = Math.floor(18 * reflectivity);
        for (let i = 0; i < grainCount; i++) {
            const grainX = x + (Math.random() - 0.5) * baseRadius * 1.6;
            const grainY = y + (Math.random() - 0.5) * baseRadius * 1.6;
            const grainSize = Math.random() * 2 + 1;
            ctx.fillStyle = withAlpha(darkenColor(brushColor, 0.1), 0.3);
            ctx.beginPath();
            ctx.arc(grainX, grainY, grainSize, 0, Math.PI * 2);
            ctx.fill();
        }
        // Add edge definition
        ctx.strokeStyle = withAlpha(brushColor, 0.8);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x, y, baseRadius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
        console.log('✨ Enhanced metallic effect created with realistic reflections');
    };
    const createFlockEffect = (ctx, x, y, size, effect) => {
        const flockDensity = effect?.flockDensity || 0.8;
        const pileHeight = effect?.pileHeight || 0.6;
        const textureRoughness = effect?.textureRoughness || 0.3;
        ctx.save();
        // Create realistic flock effect with velvety texture
        const baseRadius = size / 2;
        // Base flock area with slight transparency
        ctx.fillStyle = withAlpha(brushColor, 0.95);
        ctx.beginPath();
        ctx.arc(x, y, baseRadius, 0, Math.PI * 2);
        ctx.fill();
        // Create flock pile texture with individual fibers
        const fiberCount = Math.floor(40 * flockDensity);
        const fiberLength = baseRadius * 0.15 * pileHeight;
        for (let i = 0; i < fiberCount; i++) {
            const angle = (i / fiberCount) * Math.PI * 2 + Math.random() * 0.5;
            const distance = Math.random() * baseRadius * 0.8;
            const fiberX = x + Math.cos(angle) * distance;
            const fiberY = y + Math.sin(angle) * distance;
            // Randomize fiber properties
            const fiberLengthVariation = 0.7 + Math.random() * 0.6;
            const actualFiberLength = fiberLength * fiberLengthVariation;
            const fiberWidth = Math.random() * 2 + 1;
            // Draw individual fiber
            ctx.strokeStyle = withAlpha(brushColor, 0.8);
            ctx.lineWidth = fiberWidth;
            ctx.lineCap = 'round';
            // Add slight randomness to fiber direction
            const fiberAngle = angle + (Math.random() - 0.5) * 0.3;
            const endX = fiberX + Math.cos(fiberAngle) * actualFiberLength;
            const endY = fiberY + Math.sin(fiberAngle) * actualFiberLength;
            ctx.beginPath();
            ctx.moveTo(fiberX, fiberY);
            ctx.lineTo(endX, endY);
            ctx.stroke();
        }
        // Add texture variation for realistic flock appearance
        const textureCount = Math.floor(25 * textureRoughness);
        for (let i = 0; i < textureCount; i++) {
            const textureX = x + (Math.random() - 0.5) * baseRadius * 1.5;
            const textureY = y + (Math.random() - 0.5) * baseRadius * 1.5;
            const textureSize = Math.random() * 4 + 2;
            // Create subtle texture variations
            ctx.fillStyle = withAlpha(brushColor, 0.1);
            ctx.beginPath();
            ctx.arc(textureX, textureY, textureSize, 0, Math.PI * 2);
            ctx.fill();
        }
        // Add depth with shadow
        const shadowRadius = baseRadius * 0.9;
        const shadowGradient = ctx.createRadialGradient(x, y, 0, x, y, shadowRadius);
        shadowGradient.addColorStop(0, withAlpha('#000000', 0));
        shadowGradient.addColorStop(0.6, withAlpha('#000000', 0));
        shadowGradient.addColorStop(1, withAlpha('#000000', 0.15));
        ctx.fillStyle = shadowGradient;
        ctx.beginPath();
        ctx.arc(x, y, shadowRadius, 0, Math.PI * 2);
        ctx.fill();
        // Add edge definition
        ctx.strokeStyle = withAlpha(brushColor, 0.8);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x, y, baseRadius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
        console.log('🎨 Enhanced flock effect created with realistic velvety texture');
    };
    // 🚨 CRITICAL FIX: SMOOTH PUFF PRINT EFFECT FOR PROFESSIONAL QUALITY
    const createPuffPrintEffect = (ctx, x, y, size, effect) => {
        const height = Math.max(0.1, Math.min(0.3, effect?.height || 0.2));
        // Get current style configuration
        const currentStyle = PuffStyleManager.getCurrentConfig();
        ctx.save();
        // CRITICAL: Use style-specific algorithm instead of granular/foamy
        // Based on reference images: smooth, rounded, pillowy appearance
        const baseRadius = size / 2;
        const puffRadius = baseRadius * (1 + height * 3.0); // Moderate expansion
        console.log(`🎨 Creating ${currentStyle.name} puff effect:`, {
            style: currentStyle.name,
            size,
            height,
            baseRadius,
            puffRadius,
            brushColor,
            config: currentStyle
        });
        // CRITICAL: Create style-specific puff structure
        switch (currentStyle.id) {
            case PuffPrintStyle.SMOOTH:
                createSmoothPuffStructure(ctx, x, y, puffRadius, height);
                addSmoothLighting(ctx, x, y, puffRadius, height);
                applySmoothEdgeEffects(ctx, x, y, puffRadius, height);
                break;
            case PuffPrintStyle.GRANULAR:
                createGranularPuffStructure(ctx, x, y, puffRadius, height);
                addGranularLighting(ctx, x, y, puffRadius, height);
                applyGranularEdgeEffects(ctx, x, y, puffRadius, height);
                break;
            case PuffPrintStyle.METALLIC:
                createMetallicPuffStructure(ctx, x, y, puffRadius, height);
                addMetallicLighting(ctx, x, y, puffRadius, height);
                applyMetallicEdgeEffects(ctx, x, y, puffRadius, height);
                break;
            case PuffPrintStyle.SUBTLE:
                createSubtlePuffStructure(ctx, x, y, puffRadius, height);
                addSubtleLighting(ctx, x, y, puffRadius, height);
                applySubtleEdgeEffects(ctx, x, y, puffRadius, height);
                break;
            case PuffPrintStyle.BOLD:
                createBoldPuffStructure(ctx, x, y, puffRadius, height);
                addBoldLighting(ctx, x, y, puffRadius, height);
                applyBoldEdgeEffects(ctx, x, y, puffRadius, height);
                break;
            case PuffPrintStyle.ORGANIC:
                createOrganicPuffStructure(ctx, x, y, puffRadius, height);
                addOrganicLighting(ctx, x, y, puffRadius, height);
                applyOrganicEdgeEffects(ctx, x, y, puffRadius, height);
                break;
            default:
                // Fallback to smooth style
                createSmoothPuffStructure(ctx, x, y, puffRadius, height);
                addSmoothLighting(ctx, x, y, puffRadius, height);
                applySmoothEdgeEffects(ctx, x, y, puffRadius, height);
        }
        ctx.restore();
    };
    // 🚨 CRITICAL FIX: SMOOTH puff structure generation (not granular/foamy)
    const createSmoothPuffStructure = (ctx, x, y, radius, height) => {
        // CRITICAL: Create SMOOTH, rounded puff (not cellular structure)
        // Based on reference images: smooth, pillowy, inflated appearance
        // Create smooth, rounded puff shape
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        // CRITICAL: Use SMOOTH fill (no cellular texture)
        ctx.fillStyle = brushColor;
        ctx.fill();
        // Add subtle inner highlight for 3D effect
        const highlightRadius = radius * 0.7;
        const highlightGradient = ctx.createRadialGradient(x, y, 0, x, y, highlightRadius);
        highlightGradient.addColorStop(0, withAlpha(brushColor, 0.3));
        highlightGradient.addColorStop(1, 'transparent');
        ctx.beginPath();
        ctx.arc(x, y, highlightRadius, 0, Math.PI * 2);
        ctx.fillStyle = highlightGradient;
        ctx.fill();
        console.log('🚨 CRITICAL: SMOOTH puff structure created successfully');
    };
    // Generate Voronoi-like foam cells
    const generateVoronoiCells = (centerX, centerY, radius, count) => {
        const cells = [];
        // Mathematical cell distribution using golden ratio
        const goldenAngle = Math.PI * (3 - Math.sqrt(5));
        for (let i = 0; i < count; i++) {
            const angle = i * goldenAngle;
            const distance = radius * Math.sqrt(i) / Math.sqrt(count);
            // Add mathematical noise for natural variation
            const noiseX = (Math.random() - 0.5) * radius * 0.3;
            const noiseY = (Math.random() - 0.5) * radius * 0.3;
            cells.push({
                x: centerX + Math.cos(angle) * distance + noiseX,
                y: centerY + Math.sin(angle) * distance + noiseY,
                angle: angle,
                distance: distance
            });
        }
        return cells;
    };
    // Calculate cell height using mathematical curves
    const calculateCellHeight = (cell, baseHeight, index, total) => {
        // Use exponential decay for realistic foam behavior
        const distanceFactor = 1 - (cell.distance / 100);
        const indexFactor = 1 - (index / total);
        // Apply mathematical surface tension
        const surfaceTension = Math.pow(distanceFactor, 1.5);
        const cellHeight = baseHeight * surfaceTension * indexFactor;
        return Math.max(0.1, cellHeight);
    };
    // Calculate cell alpha using mathematical transparency
    const calculateCellAlpha = (cellHeight, baseHeight) => {
        // Exponential transparency curve
        const alpha = 0.9 * Math.pow(cellHeight / baseHeight, 0.7);
        return Math.max(0.3, Math.min(0.9, alpha));
    };
    // Add cellular texture using mathematical noise
    const addCellularTexture = (ctx, x, y, size, height) => {
        // Generate mathematical noise pattern
        const noiseScale = size * 0.1;
        const noisePoints = Math.round(size * 0.5);
        for (let i = 0; i < noisePoints; i++) {
            const noiseX = x + (Math.random() - 0.5) * size * 0.6;
            const noiseY = y + (Math.random() - 0.5) * size * 0.6;
            const noiseSize = (Math.random() * 0.3 + 0.1) * size * 0.2;
            // Add noise with mathematical properties
            ctx.beginPath();
            ctx.arc(noiseX, noiseY, noiseSize, 0, Math.PI * 2);
            ctx.fillStyle = withAlpha(brushColor, 0.3 * height);
            ctx.fill();
        }
    };
    // 🚨 CRITICAL FIX: SMOOTH lighting and shadows (not granular/foamy)
    const addSmoothLighting = (ctx, x, y, radius, height) => {
        // CRITICAL: Use SMOOTH lighting (not cellular/foamy)
        // Based on reference images: soft, natural lighting
        // Create smooth highlight for 3D effect
        const highlightX = x - radius * 0.2;
        const highlightY = y - radius * 0.2;
        // CRITICAL: Use SMOOTH gradient (no cellular texture)
        const gradient = ctx.createRadialGradient(highlightX, highlightY, 0, highlightX, highlightY, radius * 0.6);
        gradient.addColorStop(0, withAlpha(brushColor, 0.4 * height));
        gradient.addColorStop(1, 'transparent');
        ctx.beginPath();
        ctx.arc(highlightX, highlightY, radius * 0.6, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
        // Add smooth shadow for depth
        const shadowX = x + radius * 0.15;
        const shadowY = y + radius * 0.15;
        const shadowGradient = ctx.createRadialGradient(shadowX, shadowY, 0, shadowX, shadowY, radius * 0.5);
        shadowGradient.addColorStop(0, withAlpha(brushColor, 0.2 * height));
        shadowGradient.addColorStop(1, 'transparent');
        ctx.beginPath();
        ctx.arc(shadowX, shadowY, radius * 0.5, 0, Math.PI * 2);
        ctx.fillStyle = shadowGradient;
        ctx.fill();
        console.log('🚨 CRITICAL: SMOOTH lighting applied successfully');
    };
    // 🚨 CRITICAL FIX: SMOOTH edge effects (not granular/foamy)
    const applySmoothEdgeEffects = (ctx, x, y, radius, height) => {
        // CRITICAL: Use SMOOTH edge effects (not cellular/foamy)
        // Based on reference images: soft, rounded edges
        // Create smooth edge definition
        const edgeRadius = radius * 0.95;
        const edgeAlpha = 0.3 * height;
        // CRITICAL: Use SMOOTH stroke (no cellular texture)
        ctx.beginPath();
        ctx.arc(x, y, edgeRadius, 0, Math.PI * 2);
        ctx.strokeStyle = withAlpha(brushColor, edgeAlpha);
        ctx.lineWidth = 1.5;
        ctx.stroke();
        // Add edge definition
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = withAlpha(brushColor, 0.8 * height);
        ctx.lineWidth = 1;
        ctx.stroke();
    };
    // Helper functions for color manipulation
    const lightenColor = (color, factor) => {
        const hex = color.replace('#', '');
        const r = Math.min(255, parseInt(hex.substr(0, 2), 16) * (1 + factor));
        const g = Math.min(255, parseInt(hex.substr(2, 2), 16) * (1 + factor));
        const b = Math.min(255, parseInt(hex.substr(4, 2), 16) * (1 + factor));
        return `#${Math.round(r).toString(16).padStart(2, '0')}${Math.round(g).toString(16).padStart(2, '0')}${Math.round(b).toString(16).padStart(2, '0')}`;
    };
    const darkenColor = (color, factor) => {
        const hex = color.replace('#', '');
        const r = Math.max(0, parseInt(hex.substr(0, 2), 16) * (1 - factor));
        const g = Math.max(0, parseInt(hex.substr(2, 2), 16) * (1 - factor));
        const b = Math.max(0, parseInt(hex.substr(4, 2), 16) * (1 - factor));
        return `#${Math.round(r).toString(16).padStart(2, '0')}${Math.round(g).toString(16).padStart(2, '0')}${Math.round(b).toString(16).padStart(2, '0')}`;
    };
    // ⚡ LIGHTWEIGHT ENGINE: Performance monitoring and optimization
    useFrame(() => {
        // Update performance monitoring
        LightweightPerformanceMonitor.updateFPS();
        // Update smart rendering quality
        SmartRenderingController.updateQuality();
        // Skip frame if performance is low
        if (SmartRenderingController.shouldSkipFrame()) {
            return;
        }
        // Apply lightweight engine updates if needed
        if (activePrintEffect?.type === 'puff' && meshRef.current) {
            // Lightweight displacement updates - only when needed
            const heightMap = createHeightMap;
            if (heightMap) {
                try {
                    const displacedGeometry = NewClosetLightweightEngine.calculateAdvancedDisplacement(heightMap, meshRef.current.geometry, activePrintEffect);
                    if (displacedGeometry) {
                        meshRef.current.geometry = displacedGeometry;
                    }
                }
                catch (error) {
                    console.error('❌ Error in lightweight simulation:', error);
                }
            }
        }
    });
    // Event handlers
    const onPointerDown = (e) => {
        console.log('🔍 onPointerDown called with tool:', activeTool, 'event:', e);
        if (activeTool === 'undo') {
            useApp.getState().undo();
            return;
        }
        if (activeTool === 'redo') {
            useApp.getState().redo();
            return;
        }
        if (activeTool === 'picker') {
            return;
        } // TODO: Implement picker
        if (activeTool === 'fill') {
            return;
        } // TODO: Implement fill
        if (activeTool === 'smudge') {
            return;
        } // TODO: Implement smudge
        if (activeTool === 'blur') {
            return;
        } // TODO: Implement blur
        // Check if it's a print effect tool
        const isPrintEffectTool = ['puffPrint', 'embroidery', 'vinyl', 'foil', 'glitter', 'metallic', 'flock'].includes(activeTool);
        console.log('🔍 Tool check:', { activeTool, isPrintEffectTool, isBrush: activeTool === 'brush', isEraser: activeTool === 'eraser' });
        if (activeTool !== 'brush' && activeTool !== 'eraser' && !isPrintEffectTool) {
            console.log('❌ Tool not supported for painting:', activeTool);
            return;
        }
        console.log('✅ Starting painting with tool:', activeTool);
        e.stopPropagation();
        // CRITICAL FIX: Disable OrbitControls for print effect tools to prevent model rotation
        disableOrbitControls(false);
        // CRITICAL FIX: Set painting active BEFORE calling paintAtEvent
        console.log('🔍 Before setting paintingActiveRef.current:', paintingActiveRef.current);
        paintingActiveRef.current = true;
        console.log('🔍 After setting paintingActiveRef.current:', paintingActiveRef.current);
        // Now call paintAtEvent with painting state already set
        paintAtEvent(e);
        e.target.setPointerCapture(e.pointerId);
        // Ensure painting state is set
        paintingActiveRef.current = true;
    };
    const onPointerMove = (e) => {
        console.log('🖱️ onPointerMove called with tool:', activeTool, 'buttons:', e.buttons);
        if (!e.buttons) {
            console.log('❌ No buttons pressed');
            return;
        }
        // Check if it's a print effect tool
        const isPrintEffectTool = ['puffPrint', 'embroidery', 'vinyl', 'foil', 'glitter', 'metallic', 'flock'].includes(activeTool);
        console.log('🔍 Move tool check:', { activeTool, isPrintEffectTool, isBrush: activeTool === 'brush', isEraser: activeTool === 'eraser' });
        if (!paintingActiveRef.current)
            return;
        if (activeTool !== 'brush' && activeTool !== 'eraser' && !isPrintEffectTool) {
            console.log('❌ Move: Tool not supported for painting:', activeTool);
            return;
        }
        console.log('✅ Move: Starting painting with tool:', activeTool);
        e.stopPropagation();
        // CRITICAL FIX: Ensure painting state is active for print effect tools
        if (isPrintEffectTool) {
            paintingActiveRef.current = true;
        }
        paintAtEvent(e);
    };
    const onPointerOver = (e) => {
        const uv = e.uv;
        if (uv)
            useApp.getState().setLastHitUV({ u: uv.x, v: 1 - uv.y });
    };
    const onPointerUp = () => {
        if (activeTool === 'brush' || activeTool === 'eraser' ||
            ['puffPrint', 'embroidery', 'vinyl', 'foil', 'glitter', 'metallic', 'flock'].includes(activeTool)) {
            // Commit the painting changes
            console.log('✅ Committing painting changes');
        }
        disableOrbitControls(true);
        paintingActiveRef.current = false;
        // Reset last position for next stroke
        lastX = -1;
        lastY = -1;
    };
    const onPointerLeave = () => {
        paintingActiveRef.current = false;
        disableOrbitControls(true);
        // Reset last position for next stroke
        lastX = -1;
        lastY = -1;
    };
    // Lasso selection writes to selectionMask
    // lasso and wand removed per request
    const sampleColor = (e) => {
        const uv = e.uv;
        if (!uv || !composedCanvas)
            return;
        const canvas = composedCanvas;
        const ctx = canvas.getContext('2d');
        const x = Math.floor(uv.x * canvas.width);
        const y = Math.floor(uv.y * canvas.height);
        const data = ctx.getImageData(x, y, 1, 1).data;
        const hex = `#${[data[0], data[1], data[2]].map(v => v.toString(16).padStart(2, '0')).join('')}`;
        setState({ brushColor: hex, activeTool: 'brush' });
    };
    const floodAtEvent = (e) => {
        const uv = e.uv;
        const layer = getActiveLayer();
        if (!uv || !layer)
            return;
        const canvas = layer.canvas;
        const ctx = canvas.getContext('2d');
        const x = Math.floor(uv.x * canvas.width);
        const y = Math.floor(uv.y * canvas.height);
        snapshot();
        floodFill(ctx, x, y, brushColor, 24);
        composeLayers();
        if (texture) {
            texture.needsUpdate = true;
            invalidate();
        }
        commit();
    };
    function floodFill(ctx, sx, sy, fillStyle, tol) {
        const { width, height } = ctx.canvas;
        const img = ctx.getImageData(0, 0, width, height);
        const data = img.data;
        const idx = (x, y) => (y * width + x) * 4;
        const start = idx(sx, sy);
        const sr = data[start], sg = data[start + 1], sb = data[start + 2], sa = data[start + 3];
        const stack = [sx, sy];
        const visited = new Uint8Array(width * height);
        const [fr, fg, fb, fa] = hexToRgba(fillStyle, Math.round(brushOpacity * 255));
        while (stack.length) {
            const y = stack.pop();
            const x = stack.pop();
            if (x < 0 || y < 0 || x >= width || y >= height)
                continue;
            const i = idx(x, y);
            if (visited[(y * width + x)])
                continue;
            visited[(y * width + x)] = 1;
            const dr = data[i] - sr;
            const dg = data[i + 1] - sg;
            const db = data[i + 2] - sb;
            const da = data[i + 3] - sa;
            if (Math.abs(dr) + Math.abs(dg) + Math.abs(db) + Math.abs(da) > tol)
                continue;
            data[i] = fr;
            data[i + 1] = fg;
            data[i + 2] = fb;
            data[i + 3] = fa;
            stack.push(x + 1, y, x - 1, y, x, y + 1, x, y - 1);
        }
        ctx.putImageData(img, 0, 0);
    }
    function hexToRgba(hex, alpha) {
        const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16), alpha];
    }
    // Create a basic t-shirt geometry as fallback
    function createBasicTshirtGeometry() {
        const geometry = new THREE.BufferGeometry();
        // Create a simple t-shirt shape using vertices and faces
        // Scale down to reasonable size (was too large before)
        const scale = 0.3; // Scale factor to make it smaller
        const vertices = new Float32Array([
            // Front face
            -0.5 * scale, -0.8 * scale, 0.1 * scale, // Bottom left
            0.5 * scale, -0.8 * scale, 0.1 * scale, // Bottom right
            0.5 * scale, 0.8 * scale, 0.1 * scale, // Top right
            -0.5 * scale, 0.8 * scale, 0.1 * scale, // Top left
            // Back face
            -0.5 * scale, -0.8 * scale, -0.1 * scale, // Bottom left back
            0.5 * scale, -0.8 * scale, -0.1 * scale, // Bottom right back
            0.5 * scale, 0.8 * scale, -0.1 * scale, // Top right back
            -0.5 * scale, 0.8 * scale, -0.1 * scale, // Top left back
            // Sleeve vertices
            -0.7 * scale, 0.3 * scale, 0.0, // Left sleeve
            0.7 * scale, 0.3 * scale, 0.0, // Right sleeve
        ]);
        const indices = new Uint16Array([
            // Front face
            0, 1, 2, 0, 2, 3,
            // Back face
            4, 6, 5, 4, 7, 6,
            // Left side
            0, 3, 7, 0, 7, 4,
            // Right side
            1, 5, 6, 1, 6, 2,
            // Top
            3, 2, 6, 3, 6, 7,
            // Bottom
            0, 4, 5, 0, 5, 1,
            // Left sleeve
            0, 8, 3, 8, 7, 3,
            // Right sleeve
            1, 2, 9, 2, 6, 9,
        ]);
        const uvs = new Float32Array([
            // Front face UVs
            0, 0, 1, 0, 1, 1, 0, 1,
            // Back face UVs
            0, 0, 1, 0, 1, 1, 0, 1,
            // Sleeve UVs
            0, 0, 1, 0,
        ]);
        geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
        geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
        geometry.setIndex(new THREE.BufferAttribute(indices, 1));
        geometry.computeVertexNormals();
        return geometry;
    }
    // Enhanced model loading with support for multiple formats
    useEffect(() => {
        let cancelled = false;
        setLoadingError(null);
        console.log('Model loading effect triggered:', { modelChoice, modelUrl, modelType });
        // Clear model scene when switching models
        useApp.setState({ modelScene: null });
        const loadModel = async () => {
            try {
                // Handle different model choices
                if (modelChoice === 'sphere') {
                    console.log('Loading sphere model');
                    setGeometry(new THREE.SphereGeometry(0.8, 64, 64));
                    // Clear model scene for basic shapes
                    useApp.setState({ modelScene: null });
                    return;
                }
                if (modelChoice === 'tshirt') {
                    console.log('Loading t-shirt model');
                    // Load default t-shirt
                    try {
                        const urls = [DEFAULT_MODEL, ...DEFAULT_FALLBACK_URLS.filter(u => u !== DEFAULT_MODEL)];
                        await loadGLTFModel(urls);
                    }
                    catch (error) {
                        console.warn('Failed to load default t-shirt model, creating basic geometry:', error);
                        // Create a basic t-shirt shape as fallback
                        const tshirtGeometry = createBasicTshirtGeometry();
                        setGeometry(tshirtGeometry);
                        // Create a basic mesh for the fallback geometry and set meshRef
                        const basicMesh = new THREE.Mesh(tshirtGeometry, new THREE.MeshStandardMaterial());
                        meshRef.current = basicMesh;
                        console.log('✅ Set meshRef to fallback t-shirt mesh:', basicMesh);
                        useApp.setState({ modelScene: null });
                    }
                    return;
                }
                // Load custom model from URL
                if (modelChoice === 'custom' && modelUrl) {
                    console.log('Loading custom model:', { modelUrl, modelType });
                    if (modelType) {
                        const ext = modelType.toLowerCase();
                        console.log('Using modelType:', ext);
                        if (ext === '.glb' || ext === '.gltf') {
                            await loadGLTFModel([modelUrl]);
                        }
                        else if (ext === '.obj') {
                            await loadOBJModel(modelUrl);
                        }
                        else if (ext === '.fbx') {
                            await loadFBXModel(modelUrl);
                        }
                        else if (ext === '.dae') {
                            await loadColladaModel(modelUrl);
                        }
                        else if (ext === '.ply') {
                            await loadPLYModel(modelUrl);
                        }
                        else {
                            throw new Error(`Unsupported file format: ${ext}`);
                        }
                    }
                    else {
                        // Fallback: try to extract extension from URL
                        const ext = modelUrl.split('.').pop()?.toLowerCase();
                        console.log('Extracted extension from URL:', ext);
                        if (ext === 'glb' || ext === 'gltf') {
                            await loadGLTFModel([modelUrl]);
                        }
                        else if (ext === 'obj') {
                            await loadOBJModel(modelUrl);
                        }
                        else if (ext === 'fbx') {
                            await loadFBXModel(modelUrl);
                        }
                        else if (ext === 'dae') {
                            await loadColladaModel(modelUrl);
                        }
                        else if (ext === 'ply') {
                            await loadPLYModel(modelUrl);
                        }
                        else {
                            throw new Error(`Unsupported file format: ${ext}`);
                        }
                    }
                }
                else {
                    console.log('No custom model specified, loading default t-shirt');
                    // Fallback to default t-shirt if no model specified
                    try {
                        const urls = [DEFAULT_MODEL, ...DEFAULT_FALLBACK_URLS.filter(u => u !== DEFAULT_MODEL)];
                        await loadGLTFModel(urls);
                    }
                    catch (error) {
                        console.warn('Failed to load default t-shirt model, creating basic geometry:', error);
                        // Create a basic t-shirt shape as fallback
                        const tshirtGeometry = createBasicTshirtGeometry();
                        setGeometry(tshirtGeometry);
                        // Create a basic mesh for the fallback geometry and set meshRef
                        const basicMesh = new THREE.Mesh(tshirtGeometry, new THREE.MeshStandardMaterial());
                        meshRef.current = basicMesh;
                        console.log('✅ Set meshRef to fallback t-shirt mesh:', basicMesh);
                        useApp.setState({ modelScene: null });
                    }
                }
            }
            catch (error) {
                console.error('Model loading error:', error);
                setLoadingError(error instanceof Error ? error.message : 'Failed to load model');
                // Fallback to sphere
                const sphereGeometry = new THREE.SphereGeometry(0.8, 64, 64);
                setGeometry(sphereGeometry);
                // Create a basic mesh for the fallback sphere geometry and set meshRef
                const basicMesh = new THREE.Mesh(sphereGeometry, new THREE.MeshStandardMaterial());
                meshRef.current = basicMesh;
                console.log('✅ Set meshRef to fallback sphere mesh:', basicMesh);
            }
        };
        loadModel();
        return () => {
            cancelled = true;
            // Re-enable OrbitControls when component unmounts
            disableOrbitControls(true);
        };
    }, [modelUrl, modelChoice, modelType]);
    // GLTF/GLB loader
    const loadGLTFModel = async (urls) => {
        console.log('Loading GLTF model from URLs:', urls);
        const loader = new GLTFLoader();
        loader.setCrossOrigin('anonymous');
        for (const url of urls) {
            try {
                console.log('Attempting to load:', url);
                const gltf = await new Promise((resolve, reject) => {
                    loader.load(url, resolve, undefined, reject);
                });
                console.log('GLTF loaded successfully:', gltf);
                let foundGeom = null;
                gltf.scene.traverse((child) => {
                    if (!foundGeom && child.isMesh && child.geometry) {
                        foundGeom = child.geometry;
                        console.log('Found geometry:', foundGeom);
                    }
                });
                if (foundGeom) {
                    console.log('Setting geometry:', foundGeom);
                    setGeometry(foundGeom);
                    // Store the complete GLTF scene for proper rendering
                    // This preserves all materials, textures, normal maps, etc.
                    useApp.setState({
                        modelScene: gltf.scene
                    });
                    console.log('✅ Model scene set in store:', gltf.scene);
                    // Immediately set meshRef for painting functions
                    let firstMesh = null;
                    gltf.scene.traverse((child) => {
                        if (child.isMesh && child.material && !firstMesh) {
                            firstMesh = child;
                            meshRef.current = child;
                            console.log('✅ Immediately set meshRef to first mesh:', child.name || 'unnamed');
                        }
                    });
                    // Force a re-render by updating the local state as well
                    setGeometry(foundGeom);
                    // Auto-generate base layer for custom models
                    if (modelChoice === 'custom') {
                        // Wait for the scene to be fully set up and canvas to be initialized
                        setTimeout(() => {
                            const { composedCanvas } = useApp.getState();
                            if (composedCanvas) {
                                useApp.getState().generateBaseLayer();
                            }
                            else {
                                // If canvas not ready, wait a bit more
                                setTimeout(() => {
                                    useApp.getState().generateBaseLayer();
                                }, 500);
                            }
                        }, 200);
                    }
                    computeModelBounds(gltf.scene);
                    // Auto-scale the model if it's too small or too large
                    const box = new THREE.Box3().setFromObject(gltf.scene);
                    const size = box.getSize(new THREE.Vector3());
                    const maxDimension = Math.max(size.x, size.y, size.z);
                    const minDimension = Math.min(size.x, size.y, size.z);
                    console.log('Model dimensions:', size, 'max dimension:', maxDimension, 'min dimension:', minDimension);
                    // More conservative scaling - ensure model fits in reasonable bounds
                    if (maxDimension < 0.5) {
                        const scale = 0.5 / maxDimension;
                        console.log('Model too small, scaling by:', scale);
                        useApp.getState().setModelScale(scale);
                    }
                    else if (maxDimension > 2) { // Reduced from 5 to 2
                        const scale = 2 / maxDimension;
                        console.log('Model too large, scaling by:', scale);
                        useApp.getState().setModelScale(scale);
                    }
                    else {
                        console.log('Model size is reasonable, setting scale to 1');
                        useApp.getState().setModelScale(1);
                    }
                    // Center the model at origin
                    gltf.scene.position.set(0, 0, 0);
                    // Store the minimum dimension for better zoom control
                    useApp.setState({ modelMinDimension: minDimension });
                    return;
                }
                else {
                    console.warn('No geometry found in GLTF');
                }
            }
            catch (error) {
                console.warn(`Failed to load ${url}:`, error);
                continue;
            }
        }
        throw new Error('All GLTF URLs failed to load');
    };
    // OBJ loader
    const loadOBJModel = async (url) => {
        const loader = new OBJLoader();
        const object = await new Promise((resolve, reject) => {
            loader.load(url, resolve, undefined, reject);
        });
        // Find the first geometry and texture in the object
        let foundGeom = null;
        let modelTexture = null;
        object.traverse((child) => {
            if (!foundGeom && child.isMesh && child.geometry) {
                foundGeom = child.geometry;
            }
            if (!modelTexture && child.isMesh && child.material) {
                if (child.material.map) {
                    modelTexture = child.material.map;
                }
            }
        });
        if (foundGeom) {
            setGeometry(foundGeom);
            // Store the complete OBJ object for proper rendering
            // This preserves all materials, textures, normal maps, etc.
            useApp.setState({
                modelScene: object
            });
            // Immediately set meshRef for painting functions
            let firstMesh = null;
            object.traverse((child) => {
                if (child.isMesh && child.material && !firstMesh) {
                    firstMesh = child;
                    meshRef.current = child;
                    console.log('✅ Immediately set meshRef to first OBJ mesh:', child.name || 'unnamed');
                }
            });
            computeModelBounds(object);
        }
        else {
            throw new Error('No geometry found in OBJ file');
        }
    };
    // FBX loader
    const loadFBXModel = async (url) => {
        const loader = new FBXLoader();
        const object = await new Promise((resolve, reject) => {
            loader.load(url, resolve, undefined, reject);
        });
        let foundGeom = null;
        let modelTexture = null;
        object.traverse((child) => {
            if (!foundGeom && child.isMesh && child.geometry) {
                foundGeom = child.geometry;
            }
            if (!modelTexture && child.isMesh && child.material) {
                if (child.material.map) {
                    modelTexture = child.material.map;
                }
            }
        });
        if (foundGeom) {
            setGeometry(foundGeom);
            // Store the complete FBX object for proper rendering
            // This preserves all materials, textures, normal maps, etc.
            useApp.setState({
                modelScene: object
            });
            // Immediately set meshRef for painting functions
            let firstMesh = null;
            object.traverse((child) => {
                if (child.isMesh && child.material && !firstMesh) {
                    firstMesh = child;
                    meshRef.current = child;
                    console.log('✅ Immediately set meshRef to first FBX mesh:', child.name || 'unnamed');
                }
            });
            computeModelBounds(object);
        }
        else {
            throw new Error('No geometry found in FBX file');
        }
    };
    // Collada loader
    const loadColladaModel = async (url) => {
        const loader = new ColladaLoader();
        const collada = await new Promise((resolve, reject) => {
            loader.load(url, resolve, undefined, reject);
        });
        let foundGeom = null;
        let modelTexture = null;
        collada.scene.traverse((child) => {
            if (!foundGeom && child.isMesh && child.geometry) {
                foundGeom = child.geometry;
            }
            if (!modelTexture && child.isMesh && child.material) {
                if (child.material.map) {
                    modelTexture = child.material.map;
                }
            }
        });
        if (foundGeom) {
            setGeometry(foundGeom);
            // Store the complete Collada scene for proper rendering
            // This preserves all materials, textures, normal maps, etc.
            useApp.setState({
                modelScene: collada.scene
            });
            // Immediately set meshRef for painting functions
            let firstMesh = null;
            collada.scene.traverse((child) => {
                if (child.isMesh && child.material && !firstMesh) {
                    firstMesh = child;
                    meshRef.current = child;
                    console.log('✅ Immediately set meshRef to first Collada mesh:', child.name || 'unnamed');
                }
            });
            computeModelBounds(collada.scene);
        }
        else {
            throw new Error('No geometry found in Collada file');
        }
    };
    // PLY loader
    const loadPLYModel = async (url) => {
        const loader = new PLYLoader();
        const geometry = await new Promise((resolve, reject) => {
            loader.load(url, resolve, undefined, reject);
        });
        if (geometry) {
            setGeometry(geometry);
            // For PLY, we need to create a temporary object to compute bounds
            const tempMesh = new THREE.Mesh(geometry);
            // Immediately set meshRef for painting functions
            meshRef.current = tempMesh;
            console.log('✅ Immediately set meshRef to PLY mesh:', tempMesh);
            computeModelBounds(tempMesh);
            // Note: PLY files typically don't contain textures, so we'll use the fallback
        }
        else {
            throw new Error('Failed to load PLY geometry');
        }
    };
    // Compute model bounds and set camera framing
    const computeModelBounds = (object) => {
        console.log('Computing bounds for object:', object);
        const box = new THREE.Box3().setFromObject(object);
        const center = new THREE.Vector3();
        box.getCenter(center);
        const size = box.getSize(new THREE.Vector3());
        const sphere = new THREE.Sphere();
        box.getBoundingSphere(sphere);
        console.log('Model bounds:', {
            box: { min: box.min, max: box.max },
            center: center,
            size: size,
            sphere: { center: sphere.center, radius: sphere.radius }
        });
        const height = size.y;
        // Store the minimum dimension for better zoom control
        useApp.setState({ modelMinDimension: Math.min(size.x, size.y, size.z) });
        // Don't auto-position camera - let Canvas handle it
        console.log('Model bounds computed, camera positioning handled by Canvas');
    };
    const fabricPreset = useApp(s => s.fabricPreset);
    const material = useMemo(() => new THREE.MeshPhysicalMaterial({
        metalness: 0.0,
        roughness: 0.5,
        clearcoat: 0.1,
        sheen: 0.8,
        sheenRoughness: 0.4,
        // Ensure textures are always visible
        transparent: false,
        opacity: 1.0,
        // Better lighting response
        envMapIntensity: 1.5,
        reflectivity: 0.8,
        // Proper material properties for clothing
        side: THREE.DoubleSide,
        // Better environment response
        envMap: null, // Will be set by Environment component
        // Ensure proper color space
        color: new THREE.Color(0xffffff)
    }), []);
    // Material will get its texture from the useEffect that applies texture to modelScene
    // This ensures the composed texture (base + paint) is always applied
    // Adjust for fabric preset with better lighting
    if (fabricPreset === 'silk') {
        material.roughness = 0.2;
        material.sheenRoughness = 0.15;
        material.metalness = 0.0;
        material.clearcoat = 0.3;
    }
    if (fabricPreset === 'cotton') {
        material.roughness = 0.6;
        material.sheenRoughness = 0.4;
        material.clearcoat = 0.1;
    }
    if (fabricPreset === 'polyester') {
        material.roughness = 0.4;
        material.sheenRoughness = 0.2;
        material.clearcoat = 0.2;
    }
    if (fabricPreset === 'denim') {
        material.roughness = 0.8;
        material.sheenRoughness = 0.6;
        material.clearcoat = 0.0;
    }
    if (fabricPreset === 'wool') {
        material.roughness = 0.85;
        material.sheenRoughness = 0.7;
        material.clearcoat = 0.0;
    }
    // Clean up text elements that no longer exist
    useEffect(() => {
        // TODO: Implement text element cleanup
        console.log('Text element cleanup effect');
    }, []);
    // Early return if no geometry
    if (!geometry) {
        console.log('⚠️ No geometry available, waiting for model to load...');
        return null;
    }
    // Debug logging (reduced to prevent spam)
    if (!geometry || !material) {
        console.log('Rendering mesh with:', {
            geometry: geometry ? 'loaded' : 'null',
            material: material ? 'loaded' : 'null'
        });
    }
    // Debug: Log what we're about to render
    console.log('🎨 Rendering component with:', {
        modelScene: modelScene ? 'loaded' : 'null',
        geometry: geometry ? 'loaded' : 'null',
        modelChoice,
        modelUrl
    });
    // Safety check: ensure we have the minimum required for rendering
    if (!geometry || !material) {
        console.warn('⚠️ Missing required rendering components:', { geometry: !!geometry, material: !!material });
        return null;
    }
    // 🧠 GRANULAR STYLE: Fine-grained, textured surface
    const createGranularPuffStructure = (ctx, x, y, radius, height) => {
        const currentStyle = PuffStyleManager.getCurrentConfig();
        // Create granular puff with cellular structure
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fillStyle = brushColor;
        ctx.fill();
        // Add granular texture using mathematical noise
        const noiseScale = radius * 0.1;
        const noisePoints = Math.round(radius * 0.8);
        for (let i = 0; i < noisePoints; i++) {
            const noiseX = x + (Math.random() - 0.5) * radius * 0.8;
            const noiseY = y + (Math.random() - 0.5) * radius * 0.8;
            const noiseSize = (Math.random() * 0.4 + 0.1) * radius * 0.15;
            ctx.beginPath();
            ctx.arc(noiseX, noiseY, noiseSize, 0, Math.PI * 2);
            ctx.fillStyle = withAlpha(brushColor, 0.4 * height * currentStyle.textureIntensity);
            ctx.fill();
        }
        console.log('🧠 Granular puff structure created successfully');
    };
    const addGranularLighting = (ctx, x, y, radius, height) => {
        const currentStyle = PuffStyleManager.getCurrentConfig();
        // Create granular lighting with texture emphasis
        const highlightX = x - radius * 0.25;
        const highlightY = y - radius * 0.25;
        const gradient = ctx.createRadialGradient(highlightX, highlightY, 0, highlightX, highlightY, radius * 0.7);
        gradient.addColorStop(0, withAlpha(brushColor, 0.5 * height * currentStyle.lightingIntensity));
        gradient.addColorStop(1, 'transparent');
        ctx.beginPath();
        ctx.arc(highlightX, highlightY, radius * 0.7, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
        // Add granular shadows
        const shadowX = x + radius * 0.2;
        const shadowY = y + radius * 0.2;
        const shadowGradient = ctx.createRadialGradient(shadowX, shadowY, 0, shadowX, shadowY, radius * 0.6);
        shadowGradient.addColorStop(0, withAlpha(brushColor, 0.3 * height * currentStyle.lightingIntensity));
        shadowGradient.addColorStop(1, 'transparent');
        ctx.beginPath();
        ctx.arc(shadowX, shadowY, radius * 0.6, 0, Math.PI * 2);
        ctx.fillStyle = shadowGradient;
        ctx.fill();
    };
    const applyGranularEdgeEffects = (ctx, x, y, radius, height) => {
        const currentStyle = PuffStyleManager.getCurrentConfig();
        // Create granular edge definition
        const edgeRadius = radius * 0.92;
        const edgeAlpha = 0.4 * height * currentStyle.edgeSmoothing;
        ctx.beginPath();
        ctx.arc(x, y, edgeRadius, 0, Math.PI * 2);
        ctx.strokeStyle = withAlpha(brushColor, edgeAlpha);
        ctx.lineWidth = 2;
        ctx.stroke();
        // Add texture edge
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = withAlpha(brushColor, 0.9 * height);
        ctx.lineWidth = 1.5;
        ctx.stroke();
    };
    // ✨ METALLIC STYLE: Shiny, reflective surface
    const createMetallicPuffStructure = (ctx, x, y, radius, height) => {
        const currentStyle = PuffStyleManager.getCurrentConfig();
        // Create metallic base with gradient
        const baseGradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
        baseGradient.addColorStop(0, lightenColor(brushColor, 0.4));
        baseGradient.addColorStop(0.3, brushColor);
        baseGradient.addColorStop(0.7, darkenColor(brushColor, 0.2));
        baseGradient.addColorStop(1, darkenColor(brushColor, 0.4));
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fillStyle = baseGradient;
        ctx.fill();
        console.log('✨ Metallic puff structure created successfully');
    };
    const addMetallicLighting = (ctx, x, y, radius, height) => {
        const currentStyle = PuffStyleManager.getCurrentConfig();
        // Create metallic reflections
        const reflectionCount = Math.floor(8 * currentStyle.lightingIntensity);
        for (let i = 0; i < reflectionCount; i++) {
            const angle = (i / reflectionCount) * Math.PI * 2;
            const reflectionRadius = radius * (0.15 + Math.random() * 0.3);
            const reflectionX = x + Math.cos(angle) * radius * 0.4;
            const reflectionY = y + Math.sin(angle) * radius * 0.4;
            const reflectionGradient = ctx.createRadialGradient(reflectionX, reflectionY, 0, reflectionX, reflectionY, reflectionRadius);
            reflectionGradient.addColorStop(0, withAlpha('#FFFFFF', 0.8 * currentStyle.lightingIntensity));
            reflectionGradient.addColorStop(0.5, withAlpha('#FFFFFF', 0.4 * currentStyle.lightingIntensity));
            reflectionGradient.addColorStop(1, 'transparent');
            ctx.fillStyle = reflectionGradient;
            ctx.beginPath();
            ctx.arc(reflectionX, reflectionY, reflectionRadius, 0, Math.PI * 2);
            ctx.fill();
        }
    };
    const applyMetallicEdgeEffects = (ctx, x, y, radius, height) => {
        const currentStyle = PuffStyleManager.getCurrentConfig();
        // Create metallic edge definition
        const edgeRadius = radius * 0.98;
        const edgeAlpha = 0.6 * height * currentStyle.edgeSmoothing;
        ctx.beginPath();
        ctx.arc(x, y, edgeRadius, 0, Math.PI * 2);
        ctx.strokeStyle = withAlpha('#FFFFFF', edgeAlpha);
        ctx.lineWidth = 1;
        ctx.stroke();
        // Add metallic border
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = withAlpha(brushColor, 0.9 * height);
        ctx.lineWidth = 2;
        ctx.stroke();
    };
    // 🌸 SUBTLE STYLE: Minimal, understated effect
    const createSubtlePuffStructure = (ctx, x, y, radius, height) => {
        const currentStyle = PuffStyleManager.getCurrentConfig();
        // Create subtle puff with minimal structure
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fillStyle = withAlpha(brushColor, 0.7);
        ctx.fill();
        console.log('🌸 Subtle puff structure created successfully');
    };
    const addSubtleLighting = (ctx, x, y, radius, height) => {
        const currentStyle = PuffStyleManager.getCurrentConfig();
        // Create subtle lighting
        const highlightX = x - radius * 0.15;
        const highlightY = y - radius * 0.15;
        const gradient = ctx.createRadialGradient(highlightX, highlightY, 0, highlightX, highlightY, radius * 0.5);
        gradient.addColorStop(0, withAlpha(brushColor, 0.2 * height * currentStyle.lightingIntensity));
        gradient.addColorStop(1, 'transparent');
        ctx.beginPath();
        ctx.arc(highlightX, highlightY, radius * 0.5, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
    };
    const applySubtleEdgeEffects = (ctx, x, y, radius, height) => {
        const currentStyle = PuffStyleManager.getCurrentConfig();
        // Create subtle edge definition
        const edgeRadius = radius * 0.97;
        const edgeAlpha = 0.2 * height * currentStyle.edgeSmoothing;
        ctx.beginPath();
        ctx.arc(x, y, edgeRadius, 0, Math.PI * 2);
        ctx.strokeStyle = withAlpha(brushColor, edgeAlpha);
        ctx.lineWidth = 0.5;
        ctx.stroke();
    };
    // 🔥 BOLD STYLE: High-contrast, dramatic effect
    const createBoldPuffStructure = (ctx, x, y, radius, height) => {
        const currentStyle = PuffStyleManager.getCurrentConfig();
        // Create bold puff with strong definition
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fillStyle = brushColor;
        ctx.fill();
        // Add bold inner structure
        const innerRadius = radius * 0.6;
        ctx.beginPath();
        ctx.arc(x, y, innerRadius, 0, Math.PI * 2);
        ctx.fillStyle = withAlpha(brushColor, 0.8);
        ctx.fill();
        console.log('🔥 Bold puff structure created successfully');
    };
    const addBoldLighting = (ctx, x, y, radius, height) => {
        const currentStyle = PuffStyleManager.getCurrentConfig();
        // Create bold lighting with high contrast
        const highlightX = x - radius * 0.3;
        const highlightY = y - radius * 0.3;
        const gradient = ctx.createRadialGradient(highlightX, highlightY, 0, highlightX, highlightY, radius * 0.8);
        gradient.addColorStop(0, withAlpha('#FFFFFF', 0.7 * currentStyle.lightingIntensity));
        gradient.addColorStop(0.3, withAlpha(brushColor, 0.6 * currentStyle.lightingIntensity));
        gradient.addColorStop(1, 'transparent');
        ctx.beginPath();
        ctx.arc(highlightX, highlightY, radius * 0.8, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
        // Add bold shadows
        const shadowX = x + radius * 0.25;
        const shadowY = y + radius * 0.25;
        const shadowGradient = ctx.createRadialGradient(shadowX, shadowY, 0, shadowX, shadowY, radius * 0.7);
        shadowGradient.addColorStop(0, withAlpha(brushColor, 0.4 * height * currentStyle.lightingIntensity));
        shadowGradient.addColorStop(1, 'transparent');
        ctx.beginPath();
        ctx.arc(shadowX, shadowY, radius * 0.7, 0, Math.PI * 2);
        ctx.fillStyle = shadowGradient;
        ctx.fill();
    };
    const applyBoldEdgeEffects = (ctx, x, y, radius, height) => {
        const currentStyle = PuffStyleManager.getCurrentConfig();
        // Create bold edge definition
        const edgeRadius = radius * 0.93;
        const edgeAlpha = 0.8 * height * currentStyle.edgeSmoothing;
        ctx.beginPath();
        ctx.arc(x, y, edgeRadius, 0, Math.PI * 2);
        ctx.strokeStyle = withAlpha(brushColor, edgeAlpha);
        ctx.lineWidth = 3;
        ctx.stroke();
        // Add bold border
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = withAlpha(brushColor, 1.0 * height);
        ctx.lineWidth = 2.5;
        ctx.stroke();
    };
    // 🌿 ORGANIC STYLE: Natural, flowing shapes
    const createOrganicPuffStructure = (ctx, x, y, radius, height) => {
        const currentStyle = PuffStyleManager.getCurrentConfig();
        // Create organic puff with natural curves
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fillStyle = brushColor;
        ctx.fill();
        // Add organic variation
        const variationRadius = radius * 0.8;
        ctx.beginPath();
        ctx.arc(x + radius * 0.1, y - radius * 0.1, variationRadius, 0, Math.PI * 2);
        ctx.fillStyle = withAlpha(brushColor, 0.9);
        ctx.fill();
        console.log('🌿 Organic puff structure created successfully');
    };
    const addOrganicLighting = (ctx, x, y, radius, height) => {
        const currentStyle = PuffStyleManager.getCurrentConfig();
        // Create organic lighting with natural flow
        const highlightX = x - radius * 0.2;
        const highlightY = y - radius * 0.2;
        const gradient = ctx.createRadialGradient(highlightX, highlightY, 0, highlightX, highlightY, radius * 0.6);
        gradient.addColorStop(0, withAlpha(brushColor, 0.5 * height * currentStyle.lightingIntensity));
        gradient.addColorStop(0.6, withAlpha(brushColor, 0.3 * height * currentStyle.lightingIntensity));
        gradient.addColorStop(1, 'transparent');
        ctx.beginPath();
        ctx.arc(highlightX, highlightY, radius * 0.6, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
        // Add organic shadows
        const shadowX = x + radius * 0.18;
        const shadowY = y + radius * 0.18;
        const shadowGradient = ctx.createRadialGradient(shadowX, shadowY, 0, shadowX, shadowY, radius * 0.5);
        shadowGradient.addColorStop(0, withAlpha(brushColor, 0.3 * height * currentStyle.lightingIntensity));
        shadowGradient.addColorStop(1, 'transparent');
        ctx.beginPath();
        ctx.arc(shadowX, shadowY, radius * 0.5, 0, Math.PI * 2);
        ctx.fillStyle = shadowGradient;
        ctx.fill();
    };
    const applyOrganicEdgeEffects = (ctx, x, y, radius, height) => {
        const currentStyle = PuffStyleManager.getCurrentConfig();
        // Create organic edge definition
        const edgeRadius = radius * 0.94;
        const edgeAlpha = 0.5 * height * currentStyle.edgeSmoothing;
        ctx.beginPath();
        ctx.arc(x, y, edgeRadius, 0, Math.PI * 2);
        ctx.strokeStyle = withAlpha(brushColor, edgeAlpha);
        ctx.lineWidth = 1.8;
        ctx.stroke();
        // Add organic border
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = withAlpha(brushColor, 0.85 * height);
        ctx.lineWidth = 1.2;
        ctx.stroke();
    };
    return (_jsxs(_Fragment, { children: [modelScene ? (_jsx("primitive", { ref: (primitive) => {
                    if (primitive && !meshRef.current) {
                        // Find the first mesh in the primitive and set it as meshRef
                        let firstMesh = null;
                        primitive.traverse((child) => {
                            if (child.isMesh && child.material && !firstMesh) {
                                firstMesh = child;
                                meshRef.current = child;
                                console.log('✅ CRITICAL FIX: meshRef set from primitive component:', child.name || 'unnamed');
                            }
                        });
                    }
                }, object: modelScene, castShadow: true, receiveShadow: true, onPointerDown: onPointerDown, onPointerMove: onPointerMove, onPointerOver: onPointerOver, onPointerUp: onPointerUp, onPointerLeave: onPointerLeave })) : (
            /* Fallback to geometry-based rendering for basic shapes */
            _jsx("mesh", { ref: (mesh) => {
                    if (mesh) {
                        meshRef.current = mesh;
                        console.log('✅ CRITICAL FIX: meshRef set from mesh component:', mesh);
                    }
                }, geometry: geometry, material: material, castShadow: true, receiveShadow: true, onPointerDown: onPointerDown, onPointerMove: onPointerMove, onPointerOver: onPointerOver, onPointerUp: onPointerUp, onPointerLeave: onPointerLeave })), loadingError && (_jsx(Html, { position: [0, 0, 0], center: true, children: _jsxs("div", { style: {
                        background: 'rgba(0,0,0,0.8)',
                        color: 'white',
                        padding: '10px',
                        borderRadius: '5px',
                        fontSize: '12px',
                        maxWidth: '200px',
                        textAlign: 'center'
                    }, children: ["Model loading error: ", loadingError] }) }))] }));
};
