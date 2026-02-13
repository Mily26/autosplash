## intro
usa preact para el frontend en el directorio autosplash-front
usa fastapi para el backend en el directorio autosplash-back
siempre usa el virtual environment en el directorio autosplash-back/.venv al ejecutar python o instalar paquetes con pip
siempre compila para verificar errores luego de editar el frontend

## aprendizajes de esta implementación
- backend fastapi inicial en autosplash-back/app/main.py con router de autos en autosplash-back/app/routers/cars.py
- persistencia sqlite en autosplash-back/data/autosplash.db con inicialización y seed en autosplash-back/app/db.py
- contrato api actual:
	- GET /health
	- GET /cars
	- GET /cars/{car_id}
	- PUT /cars/{car_id}
- modelo de auto actual: id, marca, modelo, anio, kilometraje, precio, image_url
- frontend con navegación por rutas sin librería externa:
	- / => Home (título Autosplash + carrusel)
	- /auto/:id => detalle de auto
	- /admin/autos/:id/editar => edición de auto (panel admin sin login)
- edición de autos integrada end-to-end:
	- backend: PUT /cars/{car_id} actualiza marca, modelo, anio, kilometraje, precio, image_url
	- frontend: nueva página autosplash-front/src/pages/CarEdit.tsx con carga inicial, validación básica y guardado
	- acceso a editar desde Home y desde detalle de auto
- botón "Editar auto" ajustado para mantener contraste y consistencia visual con los botones principales (mismo esquema oscuro y hover)
- carrusel implementado para mostrar 2 autos por vista y avanzar automáticamente por pares de derecha a izquierda
- Home ahora incluye, debajo del carrusel, una grilla con todos los autos disponibles
- los precios del frontend se muestran en pesos argentinos (ARS) en Home, carrusel y detalle
- manejo de imágenes con fallback en frontend para evitar roturas por 404 externos:
	- placeholder local en autosplash-front/public/car-placeholder.svg
	- componente reutilizable autosplash-front/src/components/CarImage.tsx con onError
	- aplicado en carrusel, grilla de Home y detalle de auto
- seed de autos actualizado con más modelos comercializados en Argentina y valores en ARS
- inicialización de DB ahora es idempotente: inserta autos faltantes del seed aunque la tabla ya tenga datos
- para levantar backend local usar:
	- .\\autosplash-back\\.venv\\Scripts\\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --app-dir autosplash-back