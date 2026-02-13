![Captura del proyecto](captura.png)

# Autosplash

Aplicación full stack para gestión y visualización de autos.

- **Frontend:** Preact + Vite
- **Backend:** FastAPI + SQLite

## Estructura del proyecto

- `autosplash-front/`: interfaz web
- `autosplash-back/`: API REST y persistencia

## Requisitos

- Node.js 18+
- Python 3.11+

## Ejecutar backend

Desde la raíz del repo:

```powershell
.\autosplash-back\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --app-dir autosplash-back
```

API disponible en: `http://127.0.0.1:8000`

Endpoints principales:

- `GET /health`
- `GET /cars`
- `GET /cars/{car_id}`
- `PUT /cars/{car_id}`

## Ejecutar frontend

```powershell
Set-Location autosplash-front
npm install
npm run dev
```

Frontend disponible en: `http://127.0.0.1:5173`

## Compilar frontend

```powershell
Set-Location autosplash-front
npm run build
```

## Funcionalidades actuales

- Home con carrusel de autos y grilla completa
- Detalle de auto por ruta (`/auto/:id`)
- Edición de auto en panel admin (`/admin/autos/:id/editar`)
- Precios en ARS
- Manejo de imágenes con fallback local

## Base de datos

- SQLite en `autosplash-back/data/autosplash.db`
- Inicialización con seed de autos
- Inserción idempotente de autos faltantes del seed

## Notas

- Para tareas de Python, usar siempre el virtual environment en `autosplash-back/.venv`.
- Para cambios en frontend, compilar para verificar errores (`npm run build`).
