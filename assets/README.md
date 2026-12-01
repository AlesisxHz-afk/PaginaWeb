# Assets de "Nuestro Diciembre Juntitos 💗"

Acá van todos tus archivos personales. El calendario ya trae las rutas configuradas
en `script.js`, así que cuando copies un archivo con el mismo nombre, aparecerá
automáticamente en su sorpresa.

> No hace falta que subas nada para que la página funcione: mientras no exista el
> archivo, se muestra un espacio reservado lindo y editable.

## Estructura sugerida

```
assets/
├── images/
│   ├── loading.jpg               # Imagen del modal de carga (ya incluida)
│   ├── domingo-juntos.png        # Ilustración de los dos jugando y viendo anime
│   ├── meme-personalizado.png    # Día 8
│   ├── foto-dedicatoria.jpg      # Día 9
│   ├── dibujo-nosotros.png       # Día 15
│   └── collage-momentos.jpg      # Día 22
├── audios/
│   ├── cancion-dedicada.mp3      # Día 3
│   ├── besitos.mp3               # Día 4
│   ├── playlist-romantica.mp3    # Día 11
│   ├── cantando-para-vos.mp3     # Día 16
│   ├── navidad-especial.mp3      # Día 25
│   └── musica-navidad.mp3        # Opcional: música de fondo del botón 🎵
└── videos/
    └── momentos-favoritos.mp4    # Día 30
```

## Cómo personalizarlo todo

Abrí `script.js` y editá el objeto `CONFIG` que está arriba:

- `CONFIG.year`: año del calendario (por defecto `2026`).
- `CONFIG.sundayDays`: domingos especiales (`[6, 13, 20, 27]`).
- `CONFIG.sundayContent`: textos de Roblox, Black Clover e ilustración.
- `CONFIG.music.src`: si ponés `assets/audios/musica-navidad.mp3`, suena ese archivo.
  Si lo dejás vacío, se genera una melodía suave con JavaScript.
- `CONFIG.surprises[día]`: título, mensaje, emoji, lista de detalles y multimedia.

## Formatos recomendados

- Imágenes: `.jpg`, `.png` o `.webp` (livianas, idealmente < 2 MB).
- Audios: `.mp3` o `.m4a`.
- Videos: `.mp4` (H.264) para que funcione en todos los navegadores.

Con amor, para vos 💗🎄
