# Brief de generación de imágenes con IA — Aldea sobre el template de La Eva

**Regla número uno:** se generan **los mismos archivos, con los mismos nombres y las mismas proporciones**. Así no se toca una línea de JSX ni de CSS: `public/` se reemplaza y la página queda igual, pero con la identidad de Aldea.

```
public/home/hero.jpg          →  se reemplaza  (mismo nombre, misma proporción)
public/about/team1.jpg        →  se reemplaza
...
```

Nada de renombrar, nada de cambiar `Home.jsx`. Si un archivo nuevo no calza en la proporción, el layout se rompe (el `.article-img` tiene `height: 400px` fijo, el `.player-img` 600px, el hero es `100vh`).

---

## 0. Cómo usar este documento

1. Copia el **Bloque maestro** (§1) al inicio de cada conversación con Gemini. Es el que fija el look.
2. Pide **una imagen por mensaje**, con el prompt de la tabla (§3) y su proporción.
3. Cuando Gemini devuelva la imagen, guárdala con el **nombre exacto** de la tabla y pásala por el post-proceso (§5).
4. Verifica con el checklist (§7).

> Modelo recomendado: **Gemini 3 Pro Image / "Nano Banana"** (el que acepta `aspect_ratio` explícito). Si usas Imagen, funciona igual pero pierde algo de criterio fotográfico.

---

## 1. Bloque maestro (pegar siempre, antes del prompt de cada imagen)

```
Art direction — "Aldea", a cultural house in Bogotá: coworking, screen-printing
workshop, music rehearsal room, community programming.

LOOK: editorial documentary photography, 35mm analog film, Kodak Portra 800 and
Cinestill 800T pushed one stop. Visible fine grain, halation around highlights,
slight dust and vignetting, natural optical imperfection. Real available light.
Shallow depth of field, 35mm or 50mm lens, f/2.
Lights: warm tungsten interiors, deep blacks, one acid-lime or magenta practical
light source in frame. Night scenes lit by a single flash or a neon tube.
Composition: off-center, hands and backs of people, motion blur on movement,
cropped bodies at the frame edge, negative space for text overlay.

PALETTE: deep black #0E0D12, acid lime #D6FF62, mint #8CE0CB, violet #BD9CE9,
pink #EE9FC4, warm paper #F2EDE4. No teal-and-orange grade.

MOOD: young, university-age, artistic, underground but clean and cared-for.
Bogotá, Colombia. Latin American faces and bodies when people appear.

STRICT: no text, no letters, no numbers, no logos, no signage, no watermarks,
no brand names, no legible typography anywhere in the image. No CGI or 3D-render
look, no plastic skin, no HDR, no glossy AI sheen, no stock-photo smiles, no
posed group looking at camera, no extra fingers, no deformed hands.
```

**Por qué "no text":** los modelos generan letras deformes y se ve inmediatamente falso. Todo el texto del sitio ya lo pone el HTML.

**Por qué manos y espaldas:** Aldea no ha autorizado usar fotos de su comunidad real. Manos, espaldas y siluetas dan la sensación de casa habitada sin inventar identidades ni caras de ejemplo.

---

## 2. Mapa de imágenes: qué hay que generar

Prioridad **P0** = sin esto la página no se puede mostrar. **P1** = se nota su ausencia. **P2** = relleno.

| # | Archivo (`public/`) | Proporción actual | Ratio Gemini | Qué es en La Eva | Qué debe ser en Aldea | P |
|---|---|---|---|---|---|---|
| 1 | `home/hero.jpg` | 2400×4133 (0.58) | **9:16** | Foto del hero, vertical | Casa de noche, fachada con luz interior cálida y un neón lima | P0 |
| 2 | `home/site-intro.jpg` | 1920×2880 (0.67) | **2:3** | Foto del intro | Mesa larga de cowork con gente trabajando, luz de tarde | P0 |
| 3 | `home/cover.jpg` | 2400×3596 (0.67) | **2:3** | Foto de portada oscura | Taller de serigrafía: marco, tinta, manos | P0 |
| 4 | `home/strip.png` | 4000×434 · **alpha** | **21:9 + recorte** | Tira de película | Tira de negativos con momentos de eventos (conciertos, talleres) | P0 |
| 5 | `home/tape.png` | 3160×2152 · **alpha** | **3:2** | Casete recortado | Casete/mixtape de Aldea, objeto aislado | P0 |
| 6 | `about/hero.jpg` | 2400×1600 (1.5) | **3:2** | Foto del hero de "La banda" | Retrato coral: tres personas de espaldas trabajando | P0 |
| 7 | `about/sign-up-card.jpg` | 2400×1600 | **3:2** | Tarjeta lateral | Detalle: tinta, rodillo, papel colgado | P1 |
| 8 | `about/team-bg.jpg` | 2400×3600 (0.67) | **2:3** | Fondo de la sección equipo | Pared del taller, texturas, poca luz | P1 |
| 9 | `about/team1.jpg` | 1920×2880 (0.67) | **2:3** | Retrato 1 | Manos imprimiendo (sin cara) | P0 |
| 10 | `about/team2.jpg` | 1920×2880 | **2:3** | Retrato 2 | Manos en tornamesa / consola | P0 |
| 11 | `about/team3.jpg` | 1920×2880 | **2:3** | Retrato 3 | Manos grabando matriz / prensa | P0 |
| 12 | `about/team4.jpg` | 1920×2703 (0.71) | **2:3** | Retrato 4 | Persona de espaldas en el cowork | P0 |
| 13 | `about/banner.jpg` | 1920×2880 (0.67) | **2:3** | Banner inferior | Fachada de día, murales, bici apoyada | P1 |
| 14 | `contact/hero.jpg` | 2400×4133 (0.58) | **9:16** | Hero de contacto | Puerta de la casa abierta, luz adentro | P0 |
| 15 | `contact/banner.jpg` | 1920×2400 (0.80) | **4:5** | Banner de contacto | Detalle de manos escribiendo / cuaderno | P1 |
| 16 | `footer/footer.jpg` | 2400×1601 (1.5) | **3:2** | Fondo del footer | Patio de noche, luces colgando | P0 |
| 17 | `menu/menu-bg.jpg` | 2400×1600 (1.5) | **3:2** | Fondo del menú | Pared del taller en penumbra | P1 |
| 18 | `menu/menu-pattern.png` | 2400×3000 · **alpha** | **4:5** | Trama decorativa | Trama de semitono riso, negro sobre transparente | P1 |
| 19 | `solutions/hero.jpg` | 2851×1872 (1.52) | **3:2** | Hero de "Solutions" → **Programación** | Escenario pequeño / sesión en vivo | P0 |
| 20 | `solutions/banner.jpg` | 2400×3000 (0.80) | **4:5** | Banner | Público de espaldas en un evento | P0 |
| 21 | `solutions/banner2.jpg` | 1920×1280 (1.5) | **3:2** | Banner alterno | Detalle de equipo de sonido | P2 |
| 22 | `solutions/callout-bg.jpg` | 2400×1600 (1.5) | **3:2** | Fondo del callout | Humo y luz de neón | P1 |
| 23 | `solutions/strip.png` | 4000×434 · **alpha** | **21:9 + recorte** | Tira de película | Tira de negativos de la programación | P2 |
| 24 | `solutions/text-bg.png` | 800×477 · **alpha** | **16:9** | Textura tras los títulos | Textura riso / tramado | P2 |
| 25 | `updates/article1.jpg` | 1920×1280 (1.5) | **3:2** | Noticia 1 | Taller de serigrafía en acción | P1 |
| 26 | `updates/article2.jpg` | 1920×1280 | **3:2** | Noticia 2 | Ensayo: cabina, monitores | P1 |
| 27 | `updates/article3.jpg` | 2400×4133 (0.58) | **9:16** | Noticia 3 | Retrato vertical, contraluz | P1 |
| 28 | `updates/article4.jpg` | 1920×1280 | **3:2** | Noticia 4 | Mesa comunal, comida compartida | P1 |
| 29 | `updates/article5.jpg` | 1920×1280 | **3:2** | Noticia 5 | Pared de afiches (sin texto legible) | P1 |
| 30 | `updates/article6.jpg` | 1920×1440 (1.33) | **4:3** | Noticia 6 | Detalle de tornamesa, aguja | P1 |
| 31 | `updates/article7.jpg` | 1920×2880 (0.67) | **2:3** | Noticia 7 | Escalera / pasillo de la casa | P2 |
| 32 | `updates/banner.jpg` | 2400×3600 (0.67) | **2:3** | Banner de noticias | Fachada nocturna con gente entrando | P1 |
| 33 | `songs/dreamland.png` | 1000×1000 · **alpha** | **1:1** | Etiqueta de vinilo A | Gráfica de sello / etiqueta de disco | P1 |
| 34 | `songs/gameplay.png` | 1000×1000 · **alpha** | **1:1** | Etiqueta de vinilo B | Otra gráfica, misma familia | P1 |
| 35 | `stickers.png` · `stickers-dark.png` · `stickers-light.png` | 1049×80 · **alpha** | **21:9 + recorte** | Tira de stickers | Stickers gráficos, sin letras | P2 |

**No generar con IA:**
- `logo.png`, `logo-dark.png` → usar la casa SVG de Aldea que ya está en `index.html` (el favicon), exportada a PNG 483×483.
- `site-icon.png` → mismo logo, 1000×1000.
- `songs/*.mp3` → reemplazar por audio real o dejar mudo; no es imagen.

---

## 3. Prompts

Cada bloque va **después** del Bloque maestro. El texto entre paréntesis es la traducción de lo que estás pidiendo, no se copia.

### P0 · Las cinco que definen el sitio

**1 · `home/hero.jpg` — 9:16**
```
Vertical 9:16. Night exterior of a small two-story house converted into a
cultural space, in a Bogotá residential street. Warm tungsten light spilling
from the ground-floor windows onto wet pavement, one acid-lime neon tube
reflected on the wall. A bicycle leans against the facade. No people, or one
silhouette at the doorway. Shot on 35mm with direct flash, deep blacks, fine
grain, slight halation. Empty dark sky at the top third for the headline to sit
over. Nothing legible anywhere.
```
*(La casa de noche, neón lima, cielo oscuro arriba para el titular. Es el 100vh del hero: la mitad superior se come con el título.)*

**2 · `home/site-intro.jpg` — 2:3**
```
Vertical 2:3. Long communal wooden table inside a bright coworking room, late
afternoon sun through a big window, laptops, coffee cups, plant cuttings in
jars. Three or four young people seen from behind or cropped at the shoulders,
one leaning over a sketchbook. Warm daylight, soft shadows, dust in the air.
Documentary, not posed. No faces toward camera.
```

**3 · `home/cover.jpg` — 2:3**
```
Vertical 2:3. Screen-printing workshop in low light. A wooden screen frame held
by two hands, a squeegee pulling ink, a freshly printed sheet hanging on a line
behind. Single overhead lamp, deep shadows, pink and lime ink smears on the
table. Shot close, 50mm, f/2, heavy grain, high contrast. Hands only.
```

**4 · `home/strip.png` — 21:9, luego recortar a 9.2:1 · transparencia**
```
Horizontal 21:9. A 35mm film strip laid flat, sprocket holes on both edges,
showing six consecutive night photographs from a small music event: hands on a
turntable, a speaker stack, a crowd from behind, a printed poster on a wall,
a mixing desk, a doorway. Faded, scratched, slightly overlapping frames.
ISOLATED on a flat pure magenta background (#FF00FF), no shadow, no ground.
The strip must span the full width edge to edge.
```
*(Se recorta el magenta con ffmpeg — ver §5. El `.strip` se mueve 300% en horizontal, por eso necesita ser larguísimo. Gemini no genera 9:1, así que se pide 21:9 y se recorta la franja central a 4000×434 en §5.2.)*

**5 · `home/tape.png` — 3:2 · transparencia**
```
Horizontal 3:2. A single transparent-shell compact cassette, photographed
straight from the front, floating, slightly angled. Hand-written-looking label
area left deliberately blank, no writing. Black plastic reels, thin magnetic
tape visible. Clean studio light from above left, soft shadow under it.
ISOLATED on a flat pure lime background (#D6FF62), no other objects.
```
*(Se recorta el lima con ffmpeg. La sección `mix-tape` tiene fondo lima, así que cualquier borde sobrante es invisible.)*

**6 · `about/hero.jpg` — 3:2**
```
Horizontal 3:2. Wide interior of the house: an open-plan room where a long
table, a printing press and a DJ setup coexist. Three young people from behind,
one carrying a stack of paper, one at the turntable, one standing in a doorway.
Warm mixed light, lime reflection on the wall. Editorial documentary, motion
slight blur on the walking figure.
```

### P0 · Retratos de oficio (sin caras)

Los cuatro van juntos, **mismo mensaje**, para que se vean como una serie.

**9 · `about/team1.jpg` — 2:3**
```
Vertical 2:3. Close-up of two hands pulling a squeegee across a screen frame,
lime ink spreading. Dark workshop, single lamp, deep shadow behind. Face not in
frame. 50mm, f/2, heavy grain.
```
**10 · `about/team2.jpg` — 2:3**
```
Vertical 2:3. Close-up of a hand on a turntable platter and the pitch fader of a
mixer, headphones hanging in the foreground, red and mint LEDs glowing in the
dark. Face not in frame. Same film look and same light direction as the
previous image of the series.
```
**11 · `about/team3.jpg` — 2:3**
```
Vertical 2:3. Close-up of hands lifting a freshly inked etching plate off a
printing press, paper curling, ink on the fingers. Warm single lamp from the
left. Face not in frame. Same series.
```
**12 · `about/team4.jpg` — 2:3**
```
Vertical 2:3. A young person seen from behind, sitting at the communal table,
laptop open, headphones around the neck, afternoon window light. Back of the
head and shoulders only, no face. Same series.
```

### P0 · Programación (la sección de eventos y música)

Esta es la sección que **se queda hablando del tema** — eventos, música, lo que pasa en la casa. Es `solutions/` en el código (menú "Rigs" → pasa a "Programación").

**19 · `solutions/hero.jpg` — 3:2**
```
Horizontal 3:2. Small live session inside the house at night: two people
playing, one on a synth, one behind a drum machine, seen from the side and
slightly behind. One magenta practical light, one lime. Cables on the floor,
sound panels on the wall. Motion blur on a moving hand. Documentary flash
photography, gritty but cared-for.
```

**20 · `solutions/banner.jpg` — 4:5**
```
Vertical 4:5. Crowd of young people seen from behind at a small indoor event,
hands up, silhouettes against a lime-lit wall, haze in the air. Shallow depth
of field, faces not visible. Night, direct flash, grain.
```

### P1 · El resto

**7 · `about/sign-up-card.jpg` — 3:2**
```
Horizontal 3:2. Overhead shot of a printing table: ink pots, a roller, a stack
of blank paper, a printed sheet drying. Lime and pink ink. Soft window light.
No hands needed. Flat-lay editorial.
```

**8 · `about/team-bg.jpg` — 2:3**
```
Vertical 2:3. A dark wall inside the workshop covered with faded printed
sheets, tape marks and ink stains. Very low light, one raking lamp from the
side. Almost abstract texture, no text legible. Grain heavy.
```

**13 · `about/banner.jpg` — 2:3**
```
Vertical 2:3. Daytime facade of the house, painted murals in violet and lime on
the lower wall, a bicycle parked, a plant pot, a metal shutter half open.
Overcast Bogotá light, muted, film grain. No signage, no lettering.
```

**14 · `contact/hero.jpg` — 9:16**
```
Vertical 9:16. An open doorway seen from the street at dusk, warm light and a
glimpse of people inside, the frame of the door dark. Vertical architectural
composition, top half dark for a headline. 35mm, grain, no signage.
```

**15 · `contact/banner.jpg` — 4:5**
```
Vertical 4:5. Close-up of hands writing in a notebook on a wooden table, a
phone face-down, a cup of coffee, late afternoon light. Face not in frame.
```

**16 · `footer/footer.jpg` — 3:2**
```
Horizontal 3:2. Back patio at night, string lights hanging, mismatched chairs,
plants in pots, warm glow on a brick wall, nobody there. Quiet, after the
event. Deep blacks, fine grain.
```

**17 · `menu/menu-bg.jpg` — 3:2**
```
Horizontal 3:2. A dark interior wall in half-light, a printing press silhouette
and a stack of paper catching a sliver of lime light. Mostly negative space,
very dark, for menu items to sit on top.
```

**18 · `menu/menu-pattern.png` — 4:5 · transparencia**
```
Vertical 4:5. A seamless risograph halftone texture: dense black dot pattern
fading from heavy at the bottom to sparse at the top, slightly irregular,
photocopy degradation. Pure black ink ONLY on a flat pure green background
(#00FF00). No other color, no text.
```
*(Se recorta el verde con ffmpeg.)*

**22 · `solutions/callout-bg.jpg` — 3:2**
```
Horizontal 3:2. Thick haze in a dark room cut by a lime and a magenta beam from
opposite sides, dust particles visible, no objects. Abstract light study, deep
black, heavy grain.
```

**25 · `updates/article1.jpg` — 3:2**
```
Horizontal 3:2. A screen-printing class in progress: three students seen from
behind around a table, one holding a frame, ink pots. Daylight studio, warm,
documentary.
```
**26 · `updates/article2.jpg` — 3:2**
```
Horizontal 3:2. Inside a small recording booth: studio monitors, a laptop with
a waveform on screen (abstract, unreadable), acoustic foam, one warm lamp.
Nobody in frame.
```
**27 · `updates/article3.jpg` — 9:16**
```
Vertical 9:16. A young person in profile against a lime-lit wall, backlit,
face mostly in shadow and turned away, headphones around the neck. Strong
contre-jour, grain.
```
**28 · `updates/article4.jpg` — 3:2**
```
Horizontal 3:2. Communal lunch on the long table: shared plates, mismatched
cutlery, hands reaching in, seen from above. Warm light, no faces.
```
**29 · `updates/article5.jpg` — 3:2**
```
Horizontal 3:2. A wall covered with overlapping printed posters, all shapes and
color blocks, none of the lettering readable — the posters are abstract graphic
compositions only. Slightly crooked, taped. Lime and violet dominant.
```
**30 · `updates/article6.jpg` — 4:3**
```
Horizontal 4:3. Extreme close-up of a turntable stylus on a vinyl record, the
grooves lit from the side, dust visible, black background. Macro, shallow depth
of field.
```
**31 · `updates/article7.jpg` — 2:3**
```
Vertical 2:3. A narrow staircase inside the house, walls covered with printed
sheets, light coming from a window above. Nobody. Grain, warm shadow.
```
**32 · `updates/banner.jpg` — 2:3**
```
Vertical 2:3. The house facade at night with a small group of people arriving,
seen from behind, one door open and lit. Grain, flash, haze.
```

**33 · `songs/dreamland.png` — 1:1 · transparencia**
```
Square 1:1. A circular vinyl record label graphic: abstract risograph shapes in
lime, violet and pink, a small center hole, thin ring border. Flat graphic, no
photography, no text, no letters. Centered on a flat pure green background
(#00FF00).
```
**34 · `songs/gameplay.png` — 1:1 · transparencia**
```
Square 1:1. A second vinyl record label graphic in the same family as the
previous one: same palette, same risograph treatment, a different abstract
composition (concentric broken arcs). Flat graphic, no photography, no text.
Centered on a flat pure green background (#00FF00).
```

**35 · `stickers.png` / `-dark` / `-light` — 21:9 · transparencia**
```
Horizontal 21:9. A row of five or six die-cut sticker shapes — a house outline,
a lightning bolt, a vinyl record, a leaf, a star — in lime, violet and pink
with thick white or black die-cut borders. Flat vector-like graphic, evenly
spaced, no text or letters. On a flat pure green background (#00FF00).
```

---

## 4. Bloque negativo (si la herramienta lo separa)

```
text, letters, words, numbers, typography, signage, logo, watermark, brand name,
signature, caption, subtitles, UI elements,
3D render, CGI, octane, unreal engine, plastic skin, waxy skin, airbrushed,
HDR, oversaturated, teal and orange grade, lens flare, stock photo smile,
posed group photo, everyone looking at camera, extra fingers, deformed hands,
melted faces, duplicated limbs, cluttered background, busy frame
```

---

## 5. Post-proceso (obligatorio antes de copiar a `public/`)

### 5.1 Recortar a la proporción exacta y redimensionar

Gemini devuelve ~1024–2048 px. El sitio pide más. Con `sips` (viene en macOS):

```bash
# Ejemplo: hero 9:16 → 2400×4133
sips -c 4133 2400 --cropOffset 0 0 in.png --out home/hero.jpg -s format jpeg -s formatOptions 82
```

Regla general: **recorta primero a la proporción, después escala**. Si solo escalas, el CSS recorta a su gusto y te come el sujeto.

```bash
# 2:3  → 1920×2880
sips -c 2880 1920 in.png --out out.jpg -s format jpeg -s formatOptions 82
# 3:2  → 2400×1600
sips -c 1600 2400 in.png --out out.jpg -s format jpeg -s formatOptions 82
# 4:5  → 1920×2400
sips -c 2400 1920 in.png --out out.jpg -s format jpeg -s formatOptions 82
# 9:16 → 2400×4133
sips -c 4133 2400 in.png --out out.jpg -s format jpeg -s formatOptions 82
# 4:3  → 1920×1440
sips -c 1440 1920 in.png --out out.jpg -s format jpeg -s formatOptions 82
# 1:1  → 1000×1000
sips -c 1000 1000 in.png --out out.png -s format png
```

### 5.2 Quitar el fondo plano de los PNG

`ffmpeg` ya está instalado en tu Mac (`/opt/homebrew/bin/ffmpeg`).

```bash
# magenta (strip de película)
ffmpeg -y -i in.png -vf "colorkey=0xFF00FF:0.22:0.08,format=rgba,scale=4000:-1" -frames:v 1 out.png

# verde (patrón, etiquetas de vinilo, stickers)
ffmpeg -y -i in.png -vf "colorkey=0x00FF00:0.22:0.08,format=rgba" -frames:v 1 out.png

# lima (casete) — el sobrante se funde con el fondo lima de la sección
ffmpeg -y -i in.png -vf "colorkey=0xD6FF62:0.18:0.06,format=rgba" -frames:v 1 out.png
```

Si queda un borde sucio, sube `similarity` (0.22 → 0.28) y `blend` (0.08 → 0.12).

### 5.2b La tira de película: recortar a 9.2:1

El sitio usa 4000×434. Gemini no genera esa proporción, así que se pide 21:9 y se recorta la franja central **antes** de quitar el fondo:

```bash
# 1) recortar la franja central a 9.2:1 (alto = ancho / 9.216)
ffmpeg -y -i in.png -vf "crop=iw:iw/9.216" -frames:v 1 franja.png
# 2) ahora sí, quitar el magenta y escalar a 4000 de ancho
ffmpeg -y -i franja.png -vf "colorkey=0xFF00FF:0.22:0.08,format=rgba,scale=4000:-1" -frames:v 1 home/strip.png
sips -g pixelWidth -g pixelHeight home/strip.png   # 4000 x 434
```

Ajusta el encuadre del recorte con `crop=iw:iw/9.216:0:(ih-iw/9.216)/2` si el sujeto queda descentrado.

### 5.3 Peso

- JPG: calidad 80–84, **menos de 500 KB** cada uno (los originales llegan a 2.7 MB).
- PNG con alpha: `pngquant --quality=65-85 out.png` si lo tienes, o `sips -s format png` y verificar.
- El total de `public/` debería quedar **por debajo de 12 MB**. Hoy son ~35 MB, casi todo `songs/` y `tape.png`.

### 5.4 Verificar

```bash
cd "CGMWTNOV2024/Source Code/Laevapage/public"
sips -g pixelWidth -g pixelHeight home/hero.jpg
# debe decir 2400 x 4133
```

---

## 6. Qué NO tocar

| Cosa | Por qué |
|---|---|
| Nombres de archivo | `Home.jsx`, `About.jsx`, etc. los tienen escritos a mano. Cambiar uno = pantalla en negro. |
| Proporciones | `.article-img{height:400px}`, `.player-img{height:600px}`, `.hero{height:100vh}`, `.cover{height:125vh}`. Proporción distinta = recorte arbitrario del CSS. |
| `logo.png` / `logo-dark.png` | Es el logo. Se reemplaza por la casa SVG de Aldea, no se genera. |
| El texto del copy | Va en otra pasada (ver §8). Este brief es solo imágenes. |

---

## 7. Checklist de aceptación

- [ ] Ninguna imagen tiene letras, números, logos ni firmas.
- [ ] Ninguna cara mira a cámara (salvo la 27, que va de perfil y a contraluz).
- [ ] Todas las medidas coinciden exactamente con la tabla §2.
- [ ] Los PNG conservan transparencia real (abrir en Preview, el fondo debe ser cuadriculado).
- [ ] La paleta no se sale de negro / lima / menta / violeta / rosa / papel.
- [ ] Ninguna se ve "renderizada": hay grano, hay imperfección, hay sombra sucia.
- [ ] `public/` pesa menos de 12 MB.
- [ ] Las cuatro de `team1–4` se leen como una serie (misma luz, mismo grano).
- [ ] La 33 y la 34 se leen como el mismo sello discográfico.
- [ ] El hero (`home/hero.jpg`) tiene el tercio superior oscuro y despejado.
- [ ] `npm run dev` y recorrer las 5 rutas: nada se estira, nada se corta raro.

---

## 8. Lo que sigue (fuera de este brief)

Este documento cubre **solo las imágenes**. El reemplazo de copy (La Eva → Aldea) es otra pasada y tiene tres frentes:

1. **Textos de cada página** — `Home.jsx`, `About.jsx`, `Solutions.jsx`, `Updates.jsx`, `Contact.jsx`, `Footer.jsx`, `Menu.jsx`.
2. **La sección de programación** (`solutions/` en el código, "Rigs" en el menú) — es la que se queda hablando de eventos y música, así que su copy se escribe completo, no se traduce del original.
3. **Metadatos** — `index.html` (`<html lang="es">`, title, description) y `App.jsx` (`pageTitles`).

Antes de tocar código: `npm run dev` está corriendo en `http://localhost:5173` y el proyecto **no está bajo git** (`git status` → `not a git repository`). Conviene `git init` + commit inicial para poder volver.
