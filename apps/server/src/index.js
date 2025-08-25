import express from 'express';
import cors from 'cors';
import multer from 'multer';
import { createWriteStream } from 'fs';
import { mkdir, readFile, writeFile, unlink } from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import fetch, { FormData, Blob } from 'node-fetch';
import { v4 as uuidv4 } from 'uuid';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const upload = multer({ storage: multer.memoryStorage() });

app.use(cors());
app.use(express.json({ limit: '50mb' }));

const STORAGE_DIR = path.join(__dirname, '..', '..', '..', 'storage');
const MODELS_DIR = path.join(STORAGE_DIR, 'models');
const BACKGROUNDS_DIR = path.join(STORAGE_DIR, 'backgrounds');

async function ensureStorage() {
  console.log('Ensuring storage directories exist...');
  console.log('STORAGE_DIR:', STORAGE_DIR);
  console.log('MODELS_DIR:', MODELS_DIR);
  console.log('BACKGROUNDS_DIR:', BACKGROUNDS_DIR);
  
  try {
    await mkdir(STORAGE_DIR, { recursive: true });
    console.log('STORAGE_DIR created/verified');
    
    await mkdir(MODELS_DIR, { recursive: true });
    console.log('MODELS_DIR created/verified');
    
    await mkdir(BACKGROUNDS_DIR, { recursive: true });
    console.log('BACKGROUNDS_DIR created/verified');
  } catch (error) {
    console.error('Error creating storage directories:', error);
    throw error;
  }
}

// Root route - server information
app.get('/', (req, res) => {
  // Check if client wants JSON (API call) or HTML (browser)
  const acceptsHtml = req.accepts(['html', 'json']) === 'html';
  
  if (acceptsHtml) {
    // Return HTML page for browser
    res.send(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>3D Clothing Design Backend</title>
        <style>
          body { 
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; 
            max-width: 800px; 
            margin: 0 auto; 
            padding: 20px; 
            background: #f5f5f5; 
          }
          .container { 
            background: white; 
            padding: 30px; 
            border-radius: 10px; 
            box-shadow: 0 2px 10px rgba(0,0,0,0.1); 
          }
          h1 { color: #333; margin-bottom: 20px; }
          .status { 
            background: #d4edda; 
            color: #155724; 
            padding: 10px; 
            border-radius: 5px; 
            margin: 20px 0; 
          }
          .endpoint { 
            background: #f8f9fa; 
            padding: 15px; 
            margin: 10px 0; 
            border-radius: 5px; 
            border-left: 4px solid #007bff; 
          }
          .endpoint h3 { margin: 0 0 10px 0; color: #007bff; }
          .endpoint p { margin: 5px 0; color: #666; }
          .test-btn { 
            background: #007bff; 
            color: white; 
            border: none; 
            padding: 8px 16px; 
            border-radius: 5px; 
            cursor: pointer; 
            margin: 5px 5px 5px 0; 
          }
          .test-btn:hover { background: #0056b3; }
        </style>
      </head>
      <body>
        <div class="container">
          <h1>🎨 3D Clothing Design Backend Server</h1>
          
          <div class="status">
            ✅ Server is running successfully on port ${PORT}
          </div>
          
          <h2>Available Endpoints:</h2>
          
          <div class="endpoint">
            <h3>🏥 Health Check</h3>
            <p><strong>GET</strong> <code>/api/health</code></p>
            <p>Check if the server is running</p>
            <button class="test-btn" onclick="testEndpoint('/api/health')">Test</button>
          </div>
          
          <div class="endpoint">
            <h3>🧪 Debug Info</h3>
            <p><strong>GET</strong> <code>/api/test</code></p>
            <p>Get server debug information</p>
            <button class="test-btn" onclick="testEndpoint('/api/test')">Test</button>
          </div>
          
          <div class="endpoint">
            <h3>📁 Models</h3>
            <p><strong>GET</strong> <code>/api/models</code> - List all models</p>
            <p><strong>POST</strong> <code>/api/models/upload</code> - Upload new model</p>
            <p><strong>GET</strong> <code>/api/models/:id/file</code> - Download model file</p>
            <p><strong>DELETE</strong> <code>/api/models/:id</code> - Delete model</p>
          </div>
          
          <div class="endpoint">
            <h3>🖼️ Backgrounds</h3>
            <p><strong>GET</strong> <code>/api/backgrounds</code> - List all backgrounds</p>
            <p><strong>POST</strong> <code>/api/backgrounds/upload</code> - Upload new background</p>
          </div>
          
          <div class="endpoint">
            <h3>💾 Storage</h3>
            <p><strong>GET</strong> <code>/storage</code> - Access stored files</p>
          </div>
          
          <div id="test-results" style="margin-top: 20px;"></div>
        </div>
        
        <script>
          async function testEndpoint(endpoint) {
            try {
              const response = await fetch(endpoint);
              const data = await response.json();
              document.getElementById('test-results').innerHTML = 
                '<div style="background: #e7f3ff; padding: 15px; border-radius: 5px; margin: 10px 0;">' +
                '<strong>Response from ' + endpoint + ':</strong><br>' +
                '<pre style="background: #f8f9fa; padding: 10px; border-radius: 3px; overflow-x: auto;">' +
                JSON.stringify(data, null, 2) + '</pre></div>';
            } catch (error) {
              document.getElementById('test-results').innerHTML = 
                '<div style="background: #ffebee; padding: 15px; border-radius: 5px; margin: 10px 0;">' +
                '<strong>Error testing ' + endpoint + ':</strong><br>' +
                '<pre style="background: #f8f9fa; padding: 10px; border-radius: 3px; overflow-x: auto;">' +
                error.message + '</pre></div>';
            }
          }
        </script>
      </body>
      </html>
    `);
  } else {
    // Return JSON for API calls
    res.json({
      message: '3D Clothing Design Backend Server',
      version: '1.0.0',
      status: 'running',
      endpoints: {
        health: '/api/health',
        test: '/api/test',
        models: '/api/models',
        backgrounds: '/api/backgrounds',
        storage: '/storage'
      },
      timestamp: new Date().toISOString()
    });
  }
});

app.get('/api/health', (req, res) => res.json({ ok: true }));

// Test endpoint for debugging
app.get('/api/test', (req, res) => {
  console.log('Test endpoint hit');
  res.json({ 
    message: 'Backend is working',
    storageDir: STORAGE_DIR,
    modelsDir: MODELS_DIR,
    backgroundsDir: BACKGROUNDS_DIR
  });
});

// Removed old upload endpoint - now using /api/models/upload

app.post('/api/save', async (req, res) => {
  try {
    await ensureStorage();
    const { project } = req.body;
    if (!project) return res.status(400).json({ error: 'Missing project' });
    const id = uuidv4();
    const fp = path.join(STORAGE_DIR, `${id}.json`);
    await writeFile(fp, JSON.stringify(project));
    res.json({ id });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Save failed' });
  }
});

// Background management endpoints
app.get('/api/backgrounds', async (req, res) => {
  try {
    await ensureStorage();
    const metadataPath = path.join(BACKGROUNDS_DIR, 'metadata.json');
    try {
      const metadata = await readFile(metadataPath, 'utf8');
      res.json(JSON.parse(metadata));
    } catch (e) {
      res.json([]);
    }
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to fetch backgrounds' });
  }
});

app.post('/api/backgrounds/upload', upload.single('background'), async (req, res) => {
  try {
    await ensureStorage();
    if (!req.file) return res.status(400).json({ error: 'No file' });
    
    const id = uuidv4();
    const ext = path.extname(req.file.originalname).toLowerCase();
    const allowedTypes = ['.jpg', '.jpeg', '.png', '.hdr', '.exr'];
    
    if (!allowedTypes.includes(ext)) {
      return res.status(400).json({ error: 'Unsupported file type. Use JPG, PNG, HDR, or EXR.' });
    }
    
    const filename = `${id}${ext}`;
    const filePath = path.join(BACKGROUNDS_DIR, filename);
    await writeFile(filePath, req.file.buffer);
    
    // Create metadata
    const metadataPath = path.join(BACKGROUNDS_DIR, 'metadata.json');
    let backgrounds = [];
    try {
      const existingMetadata = await readFile(metadataPath, 'utf8');
      backgrounds = JSON.parse(existingMetadata);
    } catch (e) {
      // No existing metadata
    }
    
    const newBackground = {
      id,
      name: req.file.originalname.replace(ext, ''),
      type: 'custom',
      url: `/api/backgrounds/${id}/file`,
      description: `Custom background: ${req.file.originalname}`,
      size: req.file.size,
      uploadedAt: new Date().toISOString(),
      fileExtension: ext // Store the file extension for proper file serving
    };
    
    backgrounds.push(newBackground);
    await writeFile(metadataPath, JSON.stringify(backgrounds, null, 2));
    
    res.json(newBackground);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Upload failed' });
  }
});

app.get('/api/backgrounds/:id/file', async (req, res) => {
  try {
    const { id } = req.params;
    const metadataPath = path.join(BACKGROUNDS_DIR, 'metadata.json');
    
    let backgrounds = [];
    try {
      const metadata = await readFile(metadataPath, 'utf8');
      backgrounds = JSON.parse(metadata);
    } catch (e) {
      return res.status(404).json({ error: 'Background not found' });
    }
    
    const background = backgrounds.find(b => b.id === id);
    if (!background) {
      return res.status(404).json({ error: 'Background not found' });
    }
    
    const filePath = path.join(BACKGROUNDS_DIR, `${id}${background.fileExtension}`);
    res.sendFile(filePath);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to serve background' });
  }
});

app.delete('/api/backgrounds/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const metadataPath = path.join(BACKGROUNDS_DIR, 'metadata.json');
    
    let backgrounds = [];
    try {
      const metadata = await readFile(metadataPath, 'utf8');
      backgrounds = JSON.parse(metadata);
    } catch (e) {
      return res.status(404).json({ error: 'Background not found' });
    }
    
    const backgroundIndex = backgrounds.findIndex(b => b.id === id);
    if (backgroundIndex === -1) {
      return res.status(404).json({ error: 'Background not found' });
    }
    
    const background = backgrounds[backgroundIndex];
    if (background.type === 'default') {
      return res.status(400).json({ error: 'Cannot delete default backgrounds' });
    }
    
    // Remove from metadata
    backgrounds.splice(backgroundIndex, 1);
    await writeFile(metadataPath, JSON.stringify(backgrounds, null, 2));
    
    // Delete file
    const filePath = path.join(BACKGROUNDS_DIR, `${id}${background.fileExtension}`);
    try {
      await unlink(filePath);
    } catch (e) {
      console.log('File already deleted or not found');
    }
    
    res.json({ success: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Delete failed' });
  }
});

app.post('/api/upscale', upload.single('image'), async (req, res) => {
  try {
    const aiUrl = process.env.AI_URL || 'http://127.0.0.1:8000';
    if (!req.file) return res.status(400).json({ error: 'No image' });
    const form = new FormData();
    form.append('image', new Blob([req.file.buffer]), req.file.originalname || 'image.png');
    const r = await fetch(`${aiUrl}/upscale?scale=2`, { method: 'POST', body: form });
    if (!r.ok) {
      const text = await r.text();
      return res.status(502).json({ error: 'AI service failed', detail: text });
    }
    res.set('Content-Type', r.headers.get('content-type') || 'image/png');
    const buf = Buffer.from(await r.arrayBuffer());
    res.send(buf);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Upscale failed' });
  }
});

// Model management endpoints
app.get('/api/models', async (req, res) => {
  try {
    await ensureStorage();
    const metadataPath = path.join(MODELS_DIR, 'metadata.json');
    try {
      const metadata = await readFile(metadataPath, 'utf8');
      res.json(JSON.parse(metadata));
    } catch (e) {
      res.json([]);
    }
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to fetch models' });
  }
});

app.post('/api/models/upload', upload.single('file'), async (req, res) => {
  try {
    console.log('Upload request received:', req.file?.originalname);
    
    await ensureStorage();
    console.log('Storage ensured, MODELS_DIR:', MODELS_DIR);
    
    if (!req.file) return res.status(400).json({ error: 'No file' });
    
    const id = uuidv4();
    const ext = path.extname(req.file.originalname).toLowerCase();
    const allowedTypes = ['.glb', '.gltf', '.obj', '.fbx', '.dae', '.ply'];
    
    console.log('File extension:', ext, 'Allowed types:', allowedTypes);
    
    if (!allowedTypes.includes(ext)) {
      return res.status(400).json({ error: 'Unsupported file type. Use GLB, GLTF, OBJ, FBX, DAE, or PLY.' });
    }
    
    const filename = `${id}${ext}`;
    const filePath = path.join(MODELS_DIR, filename);
    console.log('Saving file to:', filePath);
    
    await writeFile(filePath, req.file.buffer);
    console.log('File saved successfully');
    
    // Create metadata
    const metadataPath = path.join(MODELS_DIR, 'metadata.json');
    let models = [];
    try {
      const existingMetadata = await readFile(metadataPath, 'utf8');
      models = JSON.parse(existingMetadata);
      console.log('Loaded existing metadata, models count:', models.length);
    } catch (e) {
      console.log('No existing metadata, starting with empty array');
      // No existing metadata, start with empty array
    }
    
    const newModel = {
      id,
      name: req.file.originalname,
      filename,
      fileExtension: ext,
      uploadedAt: new Date().toISOString(),
      type: 'custom'
    };
    
    models.push(newModel);
    console.log('Added new model to array, total models:', models.length);
    
    await writeFile(metadataPath, JSON.stringify(models, null, 2));
    console.log('Metadata saved successfully');
    
    res.json(newModel);
  } catch (e) {
    console.error('Upload error details:', e);
    console.error('Error stack:', e.stack);
    res.status(500).json({ error: 'Upload failed', details: e.message });
  }
});

app.get('/api/models/:id/file', async (req, res) => {
  try {
    const { id } = req.params;
    const metadataPath = path.join(MODELS_DIR, 'metadata.json');
    
    let models = [];
    try {
      const metadata = await readFile(metadataPath, 'utf8');
      models = JSON.parse(metadata);
    } catch (e) {
      return res.status(404).json({ error: 'Models not found' });
    }
    
    const model = models.find(m => m.id === id);
    if (!model) {
      return res.status(404).json({ error: 'Model not found' });
    }
    
    const filePath = path.join(MODELS_DIR, `${id}${model.fileExtension}`);
    res.sendFile(filePath);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Failed to serve model' });
  }
});

app.delete('/api/models/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const metadataPath = path.join(MODELS_DIR, 'metadata.json');
    
    let models = [];
    try {
      const metadata = await readFile(metadataPath, 'utf8');
      models = JSON.parse(metadata);
    } catch (e) {
      return res.status(404).json({ error: 'Models not found' });
    }
    
    const modelIndex = models.findIndex(m => m.id === id);
    if (modelIndex === -1) {
      return res.status(404).json({ error: 'Model not found' });
    }
    
    const model = models[modelIndex];
    
    // Remove from metadata
    models.splice(modelIndex, 1);
    await writeFile(metadataPath, JSON.stringify(models, null, 2));
    
    // Delete file
    const filePath = path.join(MODELS_DIR, `${id}${model.fileExtension}`);
    try {
      await unlink(filePath);
    } catch (e) {
      console.log('File already deleted or not found');
    }
    
    res.json({ success: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Delete failed' });
  }
});

app.use('/storage', express.static(STORAGE_DIR, { maxAge: '1y' }));

// 404 handler for undefined routes
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Route not found',
    message: `Cannot ${req.method} ${req.originalUrl}`,
    availableRoutes: [
      'GET /',
      'GET /api/health',
      'GET /api/test',
      'GET /api/models',
      'POST /api/models/upload',
      'GET /api/models/:id/file',
      'DELETE /api/models/:id',
      'GET /api/backgrounds',
      'POST /api/backgrounds/upload',
      'GET /storage/*'
    ],
    timestamp: new Date().toISOString()
  });
});

const PORT = process.env.PORT || 4000;

// Enhanced error handling for server startup
const server = app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
  console.log('Testing storage directories...');
  
  // Test storage on startup
  ensureStorage()
    .then(() => console.log('✅ Storage directories verified on startup'))
    .catch(err => console.error('❌ Storage error on startup:', err));
});

server.on('error', (error) => {
  console.error('❌ Server error:', error);
  if (error.code === 'EADDRINUSE') {
    console.error('Port 4000 is already in use. Kill existing processes and restart.');
  }
});


