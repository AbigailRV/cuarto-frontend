# Cuarto

Demostración interactiva de reservas y recepción para un hotel ficticio de 12 habitaciones.

La página permite consultar disponibilidad y simular una reserva. En **Recepción**, selecciona **Probar sin cuenta** para ver el calendario, registrar entradas y salidas y ensayar cobros.

Usa datos ficticios. Los cambios se guardan en memoria durante la sesión y se pierden al recargar. No se procesan pagos ni se envían reservas a un hotel.

## Ejecución local

El directorio `public` contiene la aplicación web compilada y sus recursos. Desde la raíz del repositorio, ejecuta `python3 -m http.server 8000 --directory public` y abre [Cuarto](http://localhost:8000/).

## Despliegue

Vercel sirve el directorio `public` como sitio estático desde la rama `main`. La navegación utiliza rutas con hash.

Fotografía de portada de [Dave Photoz en Unsplash](https://unsplash.com/photos/6MYm-cUJRB0).
