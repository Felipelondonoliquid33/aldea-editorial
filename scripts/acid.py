#!/usr/bin/env python3
"""
Genera acid techno para el vinilo de Aldea.

Por que sintetizar y no descargar: los tracks del template son de terceros
terceros y no se pueden reutilizar (tienen sus propios derechos).
Un track libre de regalias resuelve el problema sin licencias ni atribuciones.

Como suena a acid techno:
  - Bombo 4x4 con envolvente de pitch (el "thump").
  - Bajo 303: diente de sierra por un filtro pasa-bajos RESONANTE cuyo corte se
    barre con una envolvente. Ese barrido es el "squelch" que define el genero.
  - Hats y clap agresivos, secos.
  - Groove hipnotico: poca variacion armonica, mucha repeticion con matices.

Salida: public/songs/*.mp3 a 256 kbps.

Uso: python3 scripts/acid.py
"""
import os
import subprocess
import tempfile
import wave

import numpy as np

FS = 44100
RAIZ = "/Users/felipelondonohumar/Documents/WEB PROJECTS/proyecto Aldea/propuesta-editorial"
SALIDA = os.path.join(RAIZ, "public/songs")

RNG = np.random.default_rng(20261122)


# --------------------------------------------------------------------------
# Utilidades
# --------------------------------------------------------------------------

def segundos(n):
    return n / FS


def nota_midi(n):
    """Frecuencia de una nota MIDI. 33 = A1 (55 Hz)."""
    return 440.0 * (2.0 ** ((n - 69) / 12.0))


def diente(freq, n, fase0=0.0):
    """Onda diente de sierra con fase acumulada (acepta frecuencia variable)."""
    if np.isscalar(freq):
        fase = fase0 + np.arange(n) * freq / FS
    else:
        fase = fase0 + np.cumsum(freq) / FS
    return 2.0 * (fase - np.floor(fase + 0.5))


def ruido(n):
    return RNG.standard_normal(n)


def envolvente(n, ataque, caida, potencia=1.0):
    """Envolvente ataque/caida exponencial, normalizada a 1."""
    t = np.arange(n) / FS
    a = np.clip(t / max(ataque, 1e-6), 0, 1)
    d = np.exp(-np.maximum(t - ataque, 0) / max(caida, 1e-6))
    return (a * d) ** potencia


# --------------------------------------------------------------------------
# Filtro biquad con corte variable (el corazon del sonido 303)
# --------------------------------------------------------------------------

def biquad_lowpass(x, corte, q):
    """
    Pasa-bajos de 2do orden con corte variable en el tiempo.

    `corte` puede ser un escalar o un array del mismo largo que x. Para no
    recalcular coeficientes en cada muestra (caro en Python), se procesa por
    bloques de 32 muestras: dentro del bloque el corte se mantiene, lo que a
    oido es indistinguible y va mucho mas rapido.
    """
    n = len(x)
    y = np.zeros(n)
    bloque = 32
    x1 = x2 = y1 = y2 = 0.0
    cortes = np.full(n, float(corte)) if np.isscalar(corte) else np.asarray(corte, dtype=float)

    for ini in range(0, n, bloque):
        fin = min(ini + bloque, n)
        fc = float(np.clip(cortes[ini], 40.0, FS * 0.45))
        w0 = 2.0 * np.pi * fc / FS
        alpha = np.sin(w0) / (2.0 * q)
        cosw = np.cos(w0)

        b0 = (1.0 - cosw) / 2.0
        b1 = 1.0 - cosw
        b2 = b0
        a0 = 1.0 + alpha
        a1 = -2.0 * cosw
        a2 = 1.0 - alpha

        b0 /= a0; b1 /= a0; b2 /= a0; a1 /= a0; a2 /= a0

        for i in range(ini, fin):
            xi = x[i]
            yi = b0 * xi + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2
            x2, x1 = x1, xi
            y2, y1 = y1, yi
            y[i] = yi

    return y


# --------------------------------------------------------------------------
# Instrumentos
# --------------------------------------------------------------------------

def bombo(f_ini=145.0, f_fin=47.0, dur=0.42, caida=0.22, ganancia=1.0):
    """Bombo: seno con pitch descendente + click de ataque."""
    n = int(dur * FS)
    t = np.arange(n) / FS
    f = f_fin + (f_ini - f_fin) * np.exp(-t * 32.0)
    cuerpo = np.sin(2.0 * np.pi * np.cumsum(f) / FS) * np.exp(-t / caida)

    # Click: 3 ms de ruido filtrado, le da presencia en parlantes chicos
    nc = int(0.004 * FS)
    click = np.zeros(n)
    click[:nc] = ruido(nc) * np.exp(-np.arange(nc) / (0.0012 * FS)) * 0.35

    # Saturacion suave: mas pegada
    return np.tanh((cuerpo + click) * 1.6) * ganancia


def charles(dur=0.075, caida=0.022, ganancia=0.5, brillo=0.85):
    """Hi-hat: ruido con pasa-altos (diferencia) y caida corta."""
    n = int(dur * FS)
    r = ruido(n)
    # Pasa-altos simple por diferenciacion, en cascada para mas brillo
    for _ in range(2):
        r = np.diff(r, prepend=r[0])
    r = r * np.exp(-np.arange(n) / (caida * FS))
    return r * ganancia * brillo


def charles_abierto(dur=0.30, caida=0.11, ganancia=0.42):
    n = int(dur * FS)
    r = ruido(n)
    for _ in range(2):
        r = np.diff(r, prepend=r[0])
    r = r * np.exp(-np.arange(n) / (caida * FS))
    return r * ganancia


def palmada(dur=0.24, ganancia=0.55):
    """Clap: varios golpes de ruido muy seguidos, como palmas reales."""
    n = int(dur * FS)
    out = np.zeros(n)
    for desplazamiento, fuerza in [(0.000, 1.0), (0.010, 0.75), (0.020, 0.6), (0.031, 0.45)]:
        ini = int(desplazamiento * FS)
        if ini >= n:
            continue
        largo = n - ini
        r = ruido(largo)
        # Banda media: se quita lo muy agudo y lo muy grave
        for _ in range(1):
            r = np.diff(r, prepend=r[0])
        r = r * np.exp(-np.arange(largo) / (0.055 * FS))
        out[ini:] += r * fuerza
    return out * ganancia


def bajo_303(freqs, dur_nota, acentos, slides, corte_base=380.0, corte_pico=2600.0,
             q=9.5, ganancia=0.95):
    """
    La linea de bajo del TB-303.

    freqs:     frecuencia por paso (array)
    acentos:   bool por paso (mas volumen y mas apertura de filtro)
    slides:    bool por paso (la nota se desliza hacia la siguiente)
    """
    pasos = len(freqs)
    n_total = int(pasos * dur_nota * FS)
    n_paso = int(dur_nota * FS)

    # Frecuencia con slide: si el paso anterior pide slide, se interpola
    f = np.zeros(n_total)
    for p in range(pasos):
        ini = p * n_paso
        fin = min(ini + n_paso, n_total)
        if p > 0 and slides[p - 1]:
            # Deslizamiento exponencial desde la nota anterior
            tramo = np.linspace(freqs[p - 1], freqs[p], fin - ini)
            f[ini:fin] = tramo
        else:
            f[ini:fin] = freqs[p]

    osc = diente(f, n_total)

    # Envolvente de filtro por nota: el barrido del "squelch"
    corte = np.zeros(n_total)
    amp = np.zeros(n_total)
    for p in range(pasos):
        ini = p * n_paso
        fin = min(ini + n_paso, n_total)
        largo = fin - ini
        if largo <= 0:
            continue
        t = np.arange(largo) / FS

        pico = corte_pico if acentos[p] else corte_base * 1.9
        # Sube muy rapido y baja: ahi esta el caracter acido
        env_corte = corte_base + (pico - corte_base) * np.exp(-t / 0.055)
        corte[ini:fin] = env_corte

        vol = 1.0 if acentos[p] else 0.62
        env_amp = (1.0 - np.exp(-t / 0.004)) * np.exp(-t / (dur_nota * 0.85))
        amp[ini:fin] = env_amp * vol

    filtrado = biquad_lowpass(osc, corte, q)
    salida = filtrado * amp

    # Saturacion del 303: agrega armonicos y pega en la mezcla
    return np.tanh(salida * 2.2) * ganancia


# --------------------------------------------------------------------------
# Arreglo y mezcla
# --------------------------------------------------------------------------

def mezclar(pistas, largo):
    """Suma pistas en un buffer del largo pedido."""
    out = np.zeros(largo)
    for pista, pos in pistas:
        ini = int(pos)
        fin = min(ini + len(pista), largo)
        if ini >= largo or fin <= ini:
            continue
        out[ini:fin] += pista[: fin - ini]
    return out


def comprimir(x, umbral=0.55, ratio=3.5):
    """Compresor suave para pegar la mezcla sin que sature."""
    env = np.abs(x)
    # Suavizado del detector
    kernel = np.ones(256) / 256.0
    env = np.convolve(env, kernel, mode="same")
    ganancia = np.ones_like(x)
    encima = env > umbral
    ganancia[encima] = (umbral + (env[encima] - umbral) / ratio) / env[encima]
    return x * ganancia


def reverberar(x, mezcla=0.18, caida=0.22, largo_imp=1.4):
    """
    Reverb por convolucion con un impulso sintetico.

    No es una sala real, pero para un loop de fondo da la profundidad que hace
    falta sin agregar una dependencia pesada.
    """
    n_imp = int(largo_imp * FS)
    t = np.arange(n_imp) / FS
    imp = ruido(n_imp) * np.exp(-t / caida)
    imp[: int(0.012 * FS)] = 0  # predelay
    imp /= np.sqrt(np.sum(imp ** 2)) + 1e-9

    mojado = np.convolve(x, imp, mode="full")[: len(x)]
    return x * (1.0 - mezcla) + mojado * mezcla * 2.2


def masterizar(x, objetivo=-1.0):
    """Normaliza al pico objetivo (dBFS) con saturacion suave previa."""
    x = np.tanh(x * 0.92)
    pico = np.max(np.abs(x)) + 1e-9
    return x / pico * (10 ** (objetivo / 20.0))


def escribir_mp3(mono, destino, kbps=256):
    """Escribe WAV temporal y lo convierte a MP3 con ffmpeg."""
    # Leve ensanchado estereo: el mono al centro, un toque de diferencia en los lados
    retardo = int(0.008 * FS)
    izq = mono.copy()
    der = mono.copy()
    der[retardo:] = mono[:-retardo] * 0.12 + mono[retardo:] * 0.88

    est = np.stack([izq, der], axis=1)
    est = np.clip(est, -1.0, 1.0)
    pcm = (est * 32767.0).astype("<i2")

    with tempfile.TemporaryDirectory() as tmp:
        wav = os.path.join(tmp, "t.wav")
        with wave.open(wav, "wb") as w:
            w.setnchannels(2)
            w.setsampwidth(2)
            w.setframerate(FS)
            w.writeframes(pcm.tobytes())

        subprocess.run(
            ["ffmpeg", "-y", "-v", "error", "-i", wav, "-codec:a", "libmp3lame",
             "-b:a", f"{kbps}k", "-ar", str(FS), destino],
            check=True,
        )

    tam = os.path.getsize(destino) / 1024 / 1024
    print(f"  {os.path.basename(destino)}  {tam:.1f} MB")


# --------------------------------------------------------------------------
# Track 1 · «Sesion en la casa» — 128 BPM, acid techno oscuro
# --------------------------------------------------------------------------

def track_sesion():
    bpm = 128.0
    negra = 60.0 / bpm
    paso = negra / 4.0          # semicorchea
    compases = 64               # 64 * 4 tiempos = 2:00
    largo = int(compases * 4 * negra * FS)

    bombo_p = []
    hat_p = []
    hat_abierto_p = []
    clap_p = []
    bajo_p = []

    # --- Bombo 4x4 en todos los tiempos ---
    k = bombo()
    for c in range(compases):
        for t in range(4):
            pos = (c * 4 + t) * negra * FS
            bombo_p.append((k, pos))

    # --- Hats: corcheas, con acento en contratiempo ---
    for c in range(compases):
        for t in range(8):
            pos = (c * 4 + t * 0.5) * negra * FS
            fuerte = (t % 2 == 1)
            hat_p.append((charles(ganancia=0.30 if fuerte else 0.19), pos))

    # --- Hat abierto en el contratiempo del 4 ---
    for c in range(compases):
        pos = (c * 4 + 3.5) * negra * FS
        hat_abierto_p.append((charles_abierto(), pos))

    # --- Clap en 2 y 4 (entra en el compas 16) ---
    cl = palmada()
    for c in range(16, compases):
        for t in (1, 3):
            pos = (c * 4 + t) * negra * FS
            clap_p.append((cl, pos))

    # --- Linea 303 ---
    # Escala de A menor natural, en registro grave: A1 A1 C2 D2 E2 G2 ...
    A1, C2, D2, E2, G2, A2, C3, E3 = 33, 36, 38, 40, 43, 45, 48, 52
    # Patron de 16 pasos, tipico del acid: repeticion con variaciones minimas
    patron = [
        A1, A1, A2, A1, C2, A1, E2, A1,
        A1, G2, A1, C2, A1, A2, E2, D2,
    ]
    acentos = [True, False, False, False, True, False, False, False,
               True, False, False, True, False, False, True, False]
    slides = [False, True, False, False, False, True, False, False,
              False, False, True, False, False, False, False, True]

    # El bajo entra en el compas 8 y va variando el corte cada 8 compases
    for c in range(8, compases):
        # Cada 16 compases se abre el filtro un poco: evolucion sin cambiar el patron
        apertura = 1.0 + 0.35 * (1 if (c // 16) % 2 == 0 else 0)
        for i in range(16):
            pos = (c * 4 * negra + i * paso) * FS
            nota = patron[i] if c % 4 != 3 else patron[(i + 2) % 16]  # leve variacion
            seg = bajo_303(
                [nota_midi(nota)],
                paso,
                [acentos[i]],
                [slides[i]],
                corte_base=340.0 * apertura,
                corte_pico=2500.0 * apertura,
                q=10.0,
                ganancia=0.9,
            )
            bajo_p.append((seg, pos))

    print("Track 1 · Sesion en la casa (128 BPM)")
    mezcla = np.zeros(largo)
    mezcla += mezclar(bombo_p, largo) * 0.95
    mezcla += mezclar(hat_p, largo) * 0.55
    mezcla += mezclar(hat_abierto_p, largo) * 0.42
    mezcla += mezclar(clap_p, largo) * 0.40
    bajo = mezclar(bajo_p, largo)
    mezcla += bajo * 0.42

    # Reverb solo en el bajo y el clap: el bombo seco pega mas
    cola = reverberar(bajo * 0.42 + mezclar(clap_p, largo) * 0.40, mezcla=0.14, caida=0.25)
    mezcla = mezcla - (bajo * 0.42 + mezclar(clap_p, largo) * 0.40) + cola

    mezcla = comprimir(mezcla)
    mezcla = masterizar(mezcla, objetivo=-1.2)
    escribir_mp3(mezcla, os.path.join(SALIDA, "sesion-en-la-casa.mp3"))


# --------------------------------------------------------------------------
# Track 2 · «Ensayo abierto» — 136 BPM, mas energico
# --------------------------------------------------------------------------

def track_ensayo():
    bpm = 136.0
    negra = 60.0 / bpm
    paso = negra / 4.0
    compases = 48               # 1:25 aprox
    largo = int(compases * 4 * negra * FS)

    bombo_p, hat_p, clap_p, bajo_p = [], [], [], []

    k = bombo(f_ini=155.0, f_fin=50.0, caida=0.19)
    for c in range(compases):
        for t in range(4):
            bombo_p.append((k, (c * 4 + t) * negra * FS))

    # Hats en semicorcheas con acentos alternos: mas denso que el track 1
    for c in range(compases):
        for t in range(16):
            fuerte = (t % 4 == 2)
            hat_p.append((charles(ganancia=0.26 if fuerte else 0.14, caida=0.016),
                          (c * 4 + t * 0.25) * negra * FS))

    cl = palmada(ganancia=0.5)
    for c in range(8, compases):
        for t in (1, 3):
            clap_p.append((cl, (c * 4 + t) * negra * FS))

    # Linea 303 en E menor, mas aguda y con mas slides
    E1, G1, A1, B1, D2, E2, G2 = 28, 31, 33, 35, 38, 40, 43
    patron = [
        E1, E2, E1, G1, E1, A1, B1, E1,
        E2, E1, D2, E1, G1, E1, A1, B1,
    ]
    acentos = [True, False, True, False, True, False, False, True,
               False, True, False, False, True, False, False, True]
    slides = [False, False, True, False, False, True, False, False,
              True, False, False, True, False, False, True, False]

    for c in range(4, compases):
        apertura = 1.0 + 0.5 * (1 if c >= 24 else 0)
        for i in range(16):
            pos = (c * 4 * negra + i * paso) * FS
            nota = patron[i]
            seg = bajo_303(
                [nota_midi(nota)],
                paso,
                [acentos[i]],
                [slides[i]],
                corte_base=420.0 * apertura,
                corte_pico=3100.0 * apertura,
                q=11.0,
                ganancia=0.85,
            )
            bajo_p.append((seg, pos))

    print("Track 2 · Ensayo abierto (136 BPM)")
    mezcla = np.zeros(largo)
    mezcla += mezclar(bombo_p, largo) * 0.95
    mezcla += mezclar(hat_p, largo) * 0.6
    mezcla += mezclar(clap_p, largo) * 0.38
    bajo = mezclar(bajo_p, largo)
    mezcla += bajo * 0.45

    mezcla = reverberar(mezcla, mezcla=0.10, caida=0.18)
    mezcla = comprimir(mezcla, umbral=0.5, ratio=4.0)
    mezcla = masterizar(mezcla, objetivo=-1.2)
    escribir_mp3(mezcla, os.path.join(SALIDA, "ensayo-abierto.mp3"))


if __name__ == "__main__":
    os.makedirs(SALIDA, exist_ok=True)
    track_sesion()
    track_ensayo()
    print("Listo.")
