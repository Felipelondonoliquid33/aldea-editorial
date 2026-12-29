#!/usr/bin/env python3
"""
Genera las etiquetas de vinilo de Aldea con estetica acid techno / acid house.

Se dibuja en SVG (no IA) por tres razones:
  1. El texto sale perfecto, sin letras deformadas.
  2. Medidas exactas: 1000x1000 con alpha real.
  3. Se puede reejecutar y ajustar el color sin volver a generar nada.

Salida: public/songs/sesion-en-la-casa.png y public/songs/ensayo-abierto.png
"""
import base64
import os
import subprocess
import tempfile

RAIZ = "/Users/felipelondonohumar/Documents/WEB PROJECTS/Social and music Proyect Landing idea/CGMWTNOV2024/Source Code/Laevapage"
FUENTE = os.path.join(RAIZ, "src/assets/fonts/fk-screamer.ttf")
SALIDA = os.path.join(RAIZ, "public/songs")

# Paleta de Aldea
LIMA = "#d6ff62"
ROSA = "#ee9fc4"
VIOLETA = "#bd9ce9"
MENTA = "#8ce0cb"
NEGRO = "#0e0d12"

b64 = base64.b64encode(open(FUENTE, "rb").read()).decode()

ESTILO = (
    "<style>@font-face{font-family:'FK';src:url(data:font/ttf;base64," + b64 + ") format('truetype');}"
    "text{font-family:'FK',sans-serif;}</style>"
)

# Radio de la etiqueta: 1/3 del disco, como un 12" real (300 mm de disco, 100 mm de sello).
R_ETIQUETA = 160
CX = CY = 500


def surcos():
    """Los surcos del vinilo: circulos concentricos casi invisibles."""
    partes = []
    r = R_ETIQUETA + 12
    while r < 470:
        op = 0.035 if r % 3 < 1.5 else 0.018
        partes.append(
            f'<circle cx="{CX}" cy="{CY}" r="{r}" fill="none" stroke="#ffffff" '
            f'stroke-width="1" opacity="{op}"/>'
        )
        r += 3
    return "\n".join(partes)


def etiqueta_uno():
    """Sesion en la casa: el smiley acido, icono del acid house."""
    return f"""
    <g clip-path="url(#corte)">
      <rect x="340" y="340" width="320" height="320" fill="{NEGRO}"/>

      <!-- anillo rosa: el borde del sello -->
      <circle cx="{CX}" cy="{CY}" r="{R_ETIQUETA - 9}" fill="none" stroke="{ROSA}" stroke-width="2" opacity=".75"/>

      <!-- el smiley acido: ojos ovalados e inclinados, boca ancha -->
      <circle cx="{CX}" cy="486" r="66" fill="{LIMA}"/>
      <ellipse cx="474" cy="468" rx="6.5" ry="11" fill="{NEGRO}" transform="rotate(-8 474 468)"/>
      <ellipse cx="526" cy="468" rx="6.5" ry="11" fill="{NEGRO}" transform="rotate(8 526 468)"/>
      <path d="M456 506 q 10 -16 20 0 q 10 16 20 0 q 10 -16 20 0 q 10 16 20 0"
            fill="none" stroke="{NEGRO}" stroke-width="7" stroke-linecap="round"/>

      <!-- tipografia -->
      <text x="{CX}" y="406" fill="{LIMA}" font-size="42" letter-spacing="6"
            text-anchor="middle" font-weight="300">ALDEA</text>
      <text x="{CX}" y="604" fill="{ROSA}" font-size="14" letter-spacing="1.8"
            text-anchor="middle" font-weight="300">SESIÓN EN LA CASA</text>
      <text x="{CX}" y="624" fill="{MENTA}" font-size="10.5" letter-spacing="2.4"
            text-anchor="middle" font-weight="300">33 RPM · BOGOTÁ</text>
    </g>
    """


def etiqueta_dos():
    """Ensayo abierto: la rejilla de un secuenciador 303 con sus pasos encendidos.

    El acid house se reconoce por esa rejilla de 16 pasos y el filtro que barre. Aqui se
    dibuja como grafica, sin imitar ninguna portada real.
    """
    pasos = 16
    x0, ancho_total = 392, 216
    paso_w = ancho_total / pasos

    # Que pasos estan encendidos y a que altura (acentos, notas y slides del 303).
    ALTURAS = [3, 0, 2, 0, 4, 0, 1, 0, 3, 0, 2, 5, 0, 2, 0, 1]
    ACENTOS = {0, 4, 8, 11, 14}

    celdas = []
    for i, altura in enumerate(ALTURAS):
        x = x0 + i * paso_w
        encendido = altura > 0
        alto = 8 + altura * 7
        y = 566 - alto
        color = LIMA if i in ACENTOS else MENTA
        op = 0.95 if encendido else 0.16
        celdas.append(
            f'<rect x="{x:.1f}" y="{y:.1f}" width="{paso_w - 3:.1f}" height="{alto:.1f}" '
            f'rx="1.5" fill="{color}" opacity="{op}"/>'
        )

    # La linea de base del secuenciador
    base = f'<line x1="{x0 - 4}" y1="566" x2="{x0 + ancho_total + 4}" y2="566" stroke="{ROSA}" stroke-width="1.5" opacity=".6"/>'

    # La curva del filtro: el barrido que define el sonido acido
    import math
    puntos = []
    for k in range(41):
        t = k / 40.0
        x = x0 + t * ancho_total
        y = 452 - 24 * math.sin(t * math.pi) ** 1.6
        puntos.append(("M" if k == 0 else "L") + f"{x:.1f} {y:.1f}")
    filtro = (
        f'<path d="{" ".join(puntos)}" fill="none" stroke="{VIOLETA}" stroke-width="2.2" '
        f'stroke-linecap="round" opacity=".8"/>'
    )

    return f"""
    <g clip-path="url(#corte)">
      <rect x="340" y="340" width="320" height="320" fill="{NEGRO}"/>
      <circle cx="{CX}" cy="{CY}" r="{R_ETIQUETA - 9}" fill="none" stroke="{MENTA}" stroke-width="2" opacity=".7"/>

      {base}
      {''.join(celdas)}
      {filtro}

      <text x="{CX}" y="406" fill="{MENTA}" font-size="42" letter-spacing="6"
            text-anchor="middle" font-weight="300">ALDEA</text>
      <text x="{CX}" y="592" fill="{LIMA}" font-size="10" letter-spacing="2.6"
            text-anchor="middle" font-weight="300">ACID · 118 BPM</text>
      <text x="{CX}" y="616" fill="{ROSA}" font-size="14" letter-spacing="1.8"
            text-anchor="middle" font-weight="300">ENSAYO ABIERTO</text>
      <text x="{CX}" y="634" fill="{VIOLETA}" font-size="10.5" letter-spacing="2.4"
            text-anchor="middle" font-weight="300">33 RPM · BOGOTÁ</text>
    </g>
    """


def disco(contenido):
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="2000" height="2000">
  <defs>
    {ESTILO}
    <clipPath id="corte"><circle cx="{CX}" cy="{CY}" r="{R_ETIQUETA}"/></clipPath>
    <radialGradient id="brillo" cx="34%" cy="28%" r="72%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity=".11"/>
      <stop offset="42%" stop-color="#ffffff" stop-opacity=".02"/>
      <stop offset="100%" stop-color="#000000" stop-opacity="0"/>
    </radialGradient>
  </defs>

  <!-- el disco -->
  <circle cx="{CX}" cy="{CY}" r="480" fill="#0b0b0d"/>
  <circle cx="{CX}" cy="{CY}" r="478" fill="none" stroke="#ffffff" stroke-width="2" opacity=".10"/>
  {surcos()}
  <circle cx="{CX}" cy="{CY}" r="480" fill="url(#brillo)"/>

  <!-- el sello -->
  <circle cx="{CX}" cy="{CY}" r="{R_ETIQUETA + 3}" fill="#000000" opacity=".55"/>
  {contenido}

  <!-- el hueco central -->
  <circle cx="{CX}" cy="{CY}" r="7" fill="#0b0b0d"/>
  <circle cx="{CX}" cy="{CY}" r="7" fill="none" stroke="#ffffff" stroke-width="1" opacity=".18"/>
</svg>
"""


def rasterizar(svg_texto, destino):
    """Rasteriza con Chrome headless.

    Ojo: `qlmanage` (Quick Look) mete fondo blanco opaco y deja un cuadrado blanco
    alrededor del disco; al girar el vinilo se ve el cuadrado. Chrome respeta el alpha
    real del SVG, asi que el disco queda recortado en circulo.
    """
    with tempfile.TemporaryDirectory() as tmp:
        ruta_svg = os.path.join(tmp, "v.svg")
        with open(ruta_svg, "w", encoding="utf-8") as f:
            f.write(svg_texto)

        # El SVG ya trae width/height de 2000; se captura la ventana a ese tamano.
        subprocess.run(
            [
                "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
                "--headless",
                "--disable-gpu",
                "--hide-scrollbars",
                "--force-device-scale-factor=1",
                "--default-background-color=00000000",  # fondo transparente
                f"--screenshot={destino}",
                "--window-size=2000,2000",
                f"file://{ruta_svg}",
            ],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
        )

        # Bajar a 1000x1000 conservando el alpha
        subprocess.run(
            ["sips", "-z", "1000", "1000", destino],
            check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
        )
    print("listo:", destino)


if __name__ == "__main__":
    rasterizar(disco(etiqueta_uno()), os.path.join(SALIDA, "sesion-en-la-casa.png"))
    rasterizar(disco(etiqueta_dos()), os.path.join(SALIDA, "ensayo-abierto.png"))
