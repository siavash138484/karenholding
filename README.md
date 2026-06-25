# Karen Sakht System — Corporate Landing Page

Bilingual (FA/EN) corporate landing page with React + Three.js scroll animations and Django REST API.

## Project Structure

```
karenholding/
├── backend/          # Django 5 + DRF
│   ├── api/          # Contact form API (Step 7)
│   ├── config/       # Django settings
│   └── requirements.txt
└── frontend/         # Vite + React + Tailwind + R3F + GSAP
    ├── public/models/  # Local .glb assets (no CDN)
    └── src/i18n/       # react-i18next dictionaries
```

## Prerequisites

- Python 3.10+
- Node.js 18+

## Backend Setup

```powershell
cd backend
python -m venv venv
.\venv\Scripts\Activate.ps1
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

API runs at `http://127.0.0.1:8000/`

## Frontend Setup

```powershell
cd frontend
npm install
npm run dev
```

App runs at `http://localhost:5173/`

## Offline-First Policy

All fonts, libraries, and 3D models are bundled locally via npm — **no external CDNs**.

- **Fonts:** `@fontsource/vazirmatn` (FA), `@fontsource/inter` (EN)
- **3D models:** place `.glb` files in `frontend/public/models/`

### Draco Compression (for .glb files)

To reduce model size for production:

1. Install [gltf-pipeline](https://github.com/CesiumGS/gltf-pipeline) globally or use the online CLI:
   ```bash
   npm install -g gltf-pipeline
   ```
2. Compress your model:
   ```bash
   gltf-pipeline -i model.glb -o model-draco.glb -d
   ```
3. In React Three Fiber, enable Draco decoding via drei:
   ```jsx
   import { useGLTF } from '@react-three/drei'

   useGLTF.setDecoderPath('/draco/') // copy draco wasm from three/examples/jsm/libs/draco/gltf/
   const { scene } = useGLTF('/models/cartridge-draco.glb')
   ```

Copy the Draco decoder WASM files from `node_modules/three/examples/jsm/libs/draco/gltf/` into `frontend/public/draco/` so they load offline.

## i18n

- Default language: **Persian (`fa`)**
- When `fa` is active: `html[dir="rtl"]`
- When `en` is active: `html[dir="ltr"]`
- Dictionaries: `frontend/src/i18n/locales/fa.json`, `en.json`

## Development Status

- [x] Step 1: Django + Vite scaffolding, local dependencies
- [x] Step 2: react-i18next + Tailwind RTL
- [ ] Step 3: Language switcher hook
- [ ] Step 4: React-Three-Fiber Scene
- [ ] Step 5: Scroll overlay sections
- [ ] Step 6: GSAP ScrollTrigger
- [ ] Step 7: Django contact API
