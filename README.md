# 💗 Ivanna - Libro Digital Interactivo

Un regalo digital épico: una revista interactiva 3D con efectos espaciales, galería de fotos, canciones y un mensaje final cinematográfico.

## ✨ Características Premium

### 🌌 Fondo Espacial 3D
- **3000+ estrellas** animadas con Three.js
- **3 planetas** flotando en el espacio (rosa, azul, dorado)
- **Nebulosa** de fondo
- **Efecto parallax** con el mouse
- **Colores variados**: blancas, rosas y azules

### 📖 Revista Interactiva
- Efecto 3D real de libro
- Navegación con flechas, teclado o swipe
- La portada se muestra sola y al tocarla se abre en una doble página
- **Portada y contraportada** personalizables
- **20 páginas de contenido** numeradas en pliegos 3D, con una página a cada lado del lomo al abrirse; portada y contraportada quedan fuera de la numeración
- Las seis páginas internas incluidas se reutilizan para completar las 20; puedes añadir diseños propios
- Orientación horizontal automática en móviles compatibles y navegación táctil por deslizamiento
- Sonido al pasar página

### 🖼️ Galería de Fotos
- Grid responsive elegante
- Modal con navegación fluida
- Efectos de hover con brillo

### 🎵 Canciones
- Reproductor integrado
- Notas personalizadas por canción
- Portadas de álbum

### 🎬 Final Cinematográfico
- **Secuencia automática** al terminar la revista
- El mismo libro hojea sus páginas en un ciclo continuo y se desvanece
- Mensaje con efecto **typewriter**
- **Corazones flotantes** infinitos
- Fondo espacial oscuro tipo cosmos

### 🎮 Interactividad
- **Cursor personalizado** con efectos
- **Pantalla completa** con un click
- **Control de audio** flotante
- **Sonidos de click** sintéticos
- **Navegación minimalista** (solo flechas)

### 🥚 Secretos / Easter Eggs
- Click rápido múltiples veces → Explosión de corazones
- Doble click en título → Lluvia de confetti
- Código Konami → Efecto arcoíris

## 📁 Estructura del Proyecto

```
Ivanna/
├── index.html              ← Abre esto en el navegador
├── config/
│   └── config.json         ← Configuración editable
├── css/
│   └── styles.css          ← Estilos premium
├── js/
│   ├── main.js             ← Lógica principal
│   └── three.min.js        ← Three.js (placeholder)
└── assets/
    ├── images/
    │   ├── magazine/       ← Páginas de la revista (1080x1920px)
    │   │   ├── cover-front.svg   (Portada)
    │   │   ├── page-01.svg - page-06.svg
    │   │   └── cover-back.svg    (Contraportada)
    │   ├── gallery/        ← Fotos (1080x1920px)
    │   ├── songs/          ← Portadas de canciones (300x300px)
    │   └── ui/             ← Iconos (no necesario cambiar)
    └── audio/
        ├── page-turn.mp3   ← Sonido de pasar página
        ├── song.mp3        ← Canción principal
        └── ambient.mp3     ← Sonido ambiente (opcional)
```

## 🎨 Dimensiones de Imágenes

| Tipo | Dimensiones | Formato |
|------|-------------|---------|
| Páginas de revista | 1080 × 1920px | JPG/PNG |
| Portada/Contraportada | 1080 × 1920px | JPG/PNG |
| Fotos de galería | 1080 × 1920px | JPG/PNG |
| Portadas de canciones | 300 × 300px | JPG/PNG |

## 🔧 Cómo Personalizar

### 1. Reemplazar imágenes

Simplemente reemplaza los archivos `.svg` con tus imágenes `.jpg` o `.png`:

```
assets/images/magazine/
├── cover-front.jpg   ← Tu portada
├── page-01.jpg       ← Página 1
├── ...
└── cover-back.jpg    ← Tu contraportada
```

### 2. Agregar audio

Coloca tus archivos de audio en `assets/audio/`:
- `song.mp3` - La canción principal
- `page-turn.mp3` - Sonido al pasar página

### 3. Editar textos

En `js/main.js`, modifica el objeto `CONFIG`:

```javascript
const CONFIG = {
    finale: {
        mainText: "Tu mensaje personalizado...",
        closingText: "Feliz cumpleaños. 💗",
        typewriterSpeed: 40
    },
    // ...
};
```

## 🚀 Cómo Ver

### Opción 1: Directo
1. Abre `index.html` en tu navegador
2. Click en el botón de pantalla completa (esquina superior derecha)

### Opción 2: Servidor local (recomendado)
```bash
# Con Python
python -m http.server 8000

# Con Node.js
npx serve .
```
Luego abre `http://localhost:8000`

## ⌨️ Controles

| Acción | Control |
|--------|---------|
| Abrir revista | Click en la portada |
| Pasar página | Flechas ← → / Swipe / Botones |
| Pantalla completa | Se intenta activar al abrir la revista; botón ⊡ o F11 |
| Silenciar audio | Botón 🔊 |
| Volver al inicio | Botón ← o Escape |

## 🎭 Secretos

1. **Click rápido 10 veces** → Explosión de corazones
2. **Doble click en "Para Ivanna"** → Lluvia de confetti
3. **Código Konami** (↑↑↓↓←→←→BA) → Efecto arcoíris

## 💻 Tecnologías

- **HTML5** - Estructura semántica
- **CSS3** - Animaciones, 3D transforms, filtros
- **Three.js** - Fondo espacial 3D
- **JavaScript ES6+** - Lógica modular
- **Web Audio API** - Sonidos sintéticos

## 📱 Responsive

Funciona perfectamente en:
- Desktop (1920x1080, 1366x768, etc.)
- Tablet (iPad, Surface)
- Móvil (iPhone, Android)

## 💗

Hecho con todo el amor del mundo para un regalo muy especial.

---

*"Ni todas las palabras que pueda llegar a escribir, serán suficientes para expresar lo mucho que te amo."*
