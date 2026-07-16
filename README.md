# Bettleheim Sound — Sitio Web

Página web de una sola sección (landing page) para ofrecer servicios de videos publicitarios y jingles a negocios locales.

## Estructura del proyecto

```
bettleheim-sound-web/
├── index.html   → Contenido y estructura de la página
├── style.css    → Estilos y diseño responsive
├── script.js    → Menú móvil, animaciones, filtros y contador
└── README.md    → Este archivo
```

No requiere instalación ni dependencias: es HTML, CSS y JavaScript puro (vanilla).

---

## Cómo editar el sitio

### 1. Cambiar el número de WhatsApp

El número actual (`526624651451`) aparece en **4 lugares** dentro de `index.html`, en atributos `href="https://wa.me/526624651451?..."`. Busca `526624651451` y reemplázalo por tu número con código de país, **sin** espacios, guiones ni el signo `+` (ese es el formato que exige `wa.me`).

Ejemplo: para México `+52 662 465 1451` se escribe `526624651451`.

### 2. Cambiar textos

Todo el texto visible está directamente en `index.html`. Las secciones principales están marcadas con comentarios `<!-- ... -->` implícitos por sus `id`:

- `#inicio` → Portada (título, subtítulo, estadísticas)
- `#servicios` → Tarjetas de servicios
- `#trabajos` → Portafolio de ejemplos
- `#proceso` → Pasos de trabajo
- `#contacto` → Llamado a la acción final

### 3. Cambiar el nombre/marca

El nombre "Bettleheim Sound" aparece en el `<title>` (línea 6), en el logo del header (`<a class="logo">`), en el footer y en `meta description`. Reemplázalo en esos lugares.

### 4. Cambiar los ejemplos del portafolio

Cada ejemplo en la sección "Trabajos" es un bloque `<article class="work" data-cat="...">`. El atributo `data-cat` puede ser `video`, `jingle` o `redes` (controla los filtros). Actualmente los recuadros de color son marcadores de posición (`work__thumb--1` a `--6` en `style.css`); para mostrar tus videos o audios reales, reemplaza el botón de reproducción (`work__play`) por un reproductor embebido, por ejemplo:

```html
<iframe src="https://www.youtube.com/embed/TU_VIDEO_ID"
        title="Nombre del trabajo" frameborder="0" allowfullscreen></iframe>
```

o enlázalo directamente a YouTube, Vimeo o Spotify.

### 5. Cambiar colores

Todos los colores están centralizados como variables al inicio de `style.css`, dentro de `:root { ... }` (líneas 2-15). Cambia esos valores hexadecimales para ajustar la paleta en todo el sitio sin tocar el resto del CSS.

### 6. Cambiar tipografías

Las fuentes (`Poppins` y `Inter`) se cargan desde Google Fonts en `index.html` (línea 10) y se definen como variables `--font-heading` y `--font-body` en `style.css`.

---

## Cómo previsualizar los cambios

Simplemente abre `index.html` con doble clic, o desde una terminal:

```powershell
start index.html
```

No necesitas un servidor local para probar el sitio, aunque si usas VS Code puedes instalar la extensión "Live Server" para recargar automáticamente al guardar.

---

## Cómo publicar el sitio

### Opción A: GitHub Pages

1. Crea un repositorio nuevo en GitHub (por ejemplo `bettleheim-sound-web`).
2. Desde esta carpeta, en una terminal:
   ```powershell
   git init
   git add .
   git commit -m "Primera versión del sitio"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/bettleheim-sound-web.git
   git push -u origin main
   ```
3. En GitHub, entra al repositorio → **Settings** → **Pages**.
4. En "Branch", selecciona `main` y la carpeta `/ (root)` → **Save**.
5. En unos minutos tu sitio estará disponible en:
   `https://TU_USUARIO.github.io/bettleheim-sound-web/`

### Opción B: Netlify

**Sin usar terminal (arrastrar y soltar):**
1. Entra a [app.netlify.com](https://app.netlify.com) e inicia sesión.
2. Ve a **Sites** → arrastra la carpeta `bettleheim-sound-web` completa al área de "Drag and drop your site output folder here".
3. Netlify publicará el sitio automáticamente y te dará una URL (puedes personalizarla después en **Site settings** → **Change site name**).

**Con Git (recomendado para actualizaciones futuras):**
1. Sube el proyecto a GitHub (ver Opción A, pasos 1-2).
2. En Netlify: **Add new site** → **Import an existing project** → conecta tu cuenta de GitHub y selecciona el repositorio.
3. Deja "Build command" vacío y "Publish directory" como `.` (raíz del proyecto).
4. Haz clic en **Deploy site**.

### Opción C: Vercel

1. Sube el proyecto a GitHub (ver Opción A, pasos 1-2).
2. Entra a [vercel.com](https://vercel.com) e inicia sesión con GitHub.
3. Haz clic en **Add New...** → **Project** → selecciona tu repositorio `bettleheim-sound-web`.
4. Como es un sitio estático, Vercel lo detecta automáticamente ("Other" / sin framework). Deja los valores por defecto.
5. Haz clic en **Deploy**.

Cualquiera de las tres opciones es gratuita para este tipo de sitio estático. Cada vez que quieras actualizar el contenido después de publicarlo con Git, simplemente edita los archivos, haz `git add .`, `git commit -m "mensaje"` y `git push`; el sitio se actualizará solo (en Netlify y Vercel automáticamente, en GitHub Pages en unos minutos).

---

## Notas técnicas

- El sitio es 100% responsive: se adapta a celulares, tablets y escritorio mediante CSS Grid, Flexbox y media queries (breakpoints en 900px, 760px y 480px en `style.css`).
- El botón flotante de WhatsApp es visible en todas las secciones y funciona en móvil y escritorio.
- No se usan frameworks ni librerías externas (excepto Google Fonts), por lo que el sitio carga rápido y no requiere `npm install` ni build.
