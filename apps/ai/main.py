from fastapi import FastAPI, UploadFile, File, Query
from fastapi.responses import Response
from PIL import Image
import io

app = FastAPI(title="Closset AI Service")

@app.get("/health")
def health():
    return {"ok": True}

@app.post("/upscale")
async def upscale(image: UploadFile = File(...), scale: int = Query(2, ge=2, le=4)):
    # Placeholder LANCZOS upscale. Swap with Real-ESRGAN / StableSR in production.
    data = await image.read()
    im = Image.open(io.BytesIO(data)).convert("RGBA")
    w, h = im.size
    up = im.resize((w * scale, h * scale), Image.Resampling.LANCZOS)
    buf = io.BytesIO()
    up.save(buf, format="PNG")
    return Response(buf.getvalue(), media_type="image/png")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)


