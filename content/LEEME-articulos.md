# Artículos de «Lo que pasa»

Esta carpeta está vacía a propósito.

Los artículos se crean desde el panel de administración (`/admin`), no a mano.
Cada vez que se publica uno, Decap escribe un archivo `.md` aquí con este formato:

```markdown
---
titulo: "Título del artículo"
categoria: Taller
fecha: 2026-11-12
imagen: /uploads/mi-imagen.jpg
resumen: "Una o dos frases que salen en la tarjeta."
destacado: false
orden: 1
---

El cuerpo del artículo en Markdown.
```

## Cómo publicar

1. `npm run dev` en una terminal
2. `npm run cms` en otra (levanta el proxy local de Decap en el puerto 8081)
3. Abrir `http://localhost:5173/admin/`
4. Crear el artículo y publicar

El sitio lo lee automáticamente: no hay que tocar código ni reiniciar nada.

## Mientras no haya artículos

La página «Lo que pasa» muestra un estado vacío honesto, no una lista rota.
