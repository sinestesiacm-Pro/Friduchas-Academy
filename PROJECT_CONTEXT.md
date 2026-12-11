# Friduchas Academy — Master PMU: Contexto General del Proyecto

> **Documento de Contexto Maestro para Agentes y Desarrolladores (OpenCode / DeepSeek 4.1)**  
> **Última actualización:** Noviembre 2026  
> **Estado actual:** 45 diapositivas operativas: Prólogo `00`, `0A`–`0F` + slides `01` a `38`. El visor arranca en la portada.

---

## 1. Misión y Propósito del Proyecto

Friduchas Academy es una academia de alta especialización en Dermopigmentación (PMU — *Permanent Make-Up*) dirigida por la Master **Giulia**, con sede en Milán / Roma.

El objetivo del proyecto es transformar el manual teórico oficial de 379 páginas (`content/source/SLIDE.pdf`) en un sistema formativo visual de élite (formato 16:9) que:
1. **Posicione a la academia en el segmento de Lujo y Excelencia Médica-Estética** (*Haute Couture Beauty & Medical Precision*), distanciando a las alumnas de la guerra de precios low-cost.
2. **Forme profesionales conscientes y éticas**, no simples operadoras de dermógrafo. El contenido enfatiza el respeto biológico, la esterilización hospitalaria, la química de los pigmentos y la capacidad de decir "no" cuando la fisionomía o la salud de la clienta lo exigen.
3. **Mantenga fidelidad 1:1 absoluta** con las diapositivas de referencia de Giulia diseñadas originalmente en Canva, expandiendo dicha calidad visual a todo el curso.

---

## 2. Arquitectura Tecnológica y Estructura de Archivos

El proyecto cuenta con un entorno dual: un **visor interactivo web en localhost** (fuente principal de diseño) y un **motor de exportación a PowerPoint (PPTX)**.

```
Friduchas-Academy/
├── README.md                     # Documentación rápida y comandos de arranque
├── PROJECT_CONTEXT.md            # Este documento: arquitectura, misión y estado actual
├── DESIGN_SYSTEM.md              # Sistema de diseño, tokens, tipografías y reglas de Taste
├── GUARDRAILS_OPENCODE.md        # Reglas anti-alucinación y prevención de "manta corta"
├── PROMPT_TEMPLATE.md            # Prompt estándar para enviar a OpenCode / DeepSeek 4.1
│
├── content/
│   ├── outline.md                # Índice pedagógico estructurado (157 slides estimadas, 5 módulos)
│   ├── to_confirm.md             # Puntos editoriales a validar con Giulia
│   └── source/
│       └── SLIDE.pdf             # Manual teórico original en italiano (379 páginas)
│
├── public/
│   ├── index.html                # Visor interactivo web (16:9, zoom, rejilla 3x3, modo presentación)
│   ├── slides_data.js            # [CRÍTICO] Fuente de verdad de las diapositivas en el visor
│   ├── img/                      # Activos en alta resolución (modelos, células, diagramas, texturas)
│   └── ref_crops/                # Recortes de referencia Canva para comparación visual 1:1
│
├── scripts/
│   ├── serve.js                  # Servidor HTTP nativo Node.js (corre en http://localhost:3000)
│   └── generate_sample.js        # Script de compilación a PPTX con pptxgenjs
│
└── src/
    ├── theme.js                  # Tokens de color, tipografía y márgenes para pptxgenjs
    ├── layouts/                  # Plantillas de diapositivas PPTX (cover, explain, compare, statement...)
    └── slides/                   # Definición de diapositivas modulares en JavaScript (intro, mod01-mod05)
```

---

## 3. Estado Actual de Avance (45 diapositivas: Prólogo 00–0F + 01–38)

Todas las diapositivas activas se encuentran renderizadas en `public/slides_data.js` dentro del array `window.slideDefinitions`, en este orden editorial: `00`, `0A`–`0F`, `01`–`32`.

### Bloque 0: Prólogo (00, 0A–0F) — Inicio del curso
- **Slide 00 (L1 Cover):** *«Master PMU Professional»* — Portada oficial con retrato real en blanco y negro, corte diagonal y sello editorial de Friduchas Academy.
- **Slide 0A (L8 Statement Blush):** *«Non formiamo esecutrici.»* — Manifiesto de Giulia sobre fondo blush, con retrato de perfil real y firma de la Master.
- **Slide 0B (L3 Agenda):** *«Il percorso in cinque moduli»* — Índice general: Foundation, Brows, Lips, Eyes y Business, con textura cosmética en corte diagonal.
- **Slide 0C (L2 Opener Obsidian):** *«Foundation — le basi scientifiche»* — Apertura del Módulo 1 con retrato en penumbra y los cinco capítulos 1.1–1.5.
- **Slide 0D (L4 Explain):** *«Cos'è il trucco semipermanente»* — Definición clínica del PMU, sus límites y el concepto de proyecto sobre el volto.
- **Slide 0E (L6 Compare):** *«PMU e tatuaggio»* — Comparativa de profundidad y finalidad con bloque cutáneo 3D flotante.
- **Slide 0F (L8 Statement Blush):** *«Saper dire di no»* — Declaración ética: análisis, proyecto y tutela antes de cada tratamiento.

> **Numeración:** las slides nuevas usan etiquetas `00` / `0A`–`0F` para no alterar los `num` originales `01`–`38`. En el visor, el contador superior indica la posición real (01/45, 02/45, etc.).

### Bloque A: Diapositivas 01 a 09 (Clonación 1:1 de Referencias Canva)
- **Slide 01 (L1 Apertura de capítulo):** *«Anatomia della pelle»* — Fondo crema `#faf7f2`, titular con cursiva fucsia en `pelle`, pincelada soft rose y capa flotante 3D de modelo.
- **Slide 02 (L3 Agenda):** *«Cosa vedremo in questo capitolo»* — Lista numerada 01-05 con textura cosmética en corte diagonal.
- **Slide 03 (L4 Explain):** *«La pelle: un organo complesso»* — 4 insignias circulares magenta con iconos FontAwesome y recorte de modelo.
- **Slide 04 (L5 Anatomy):** *«Gli strati della pelle»* — Ilustración médica 3D de bloque cutáneo con corchetes rosa (Epidermide, Derma, Ipoderma).
- **Slide 05 (L8 Statement Blush):** *«La pelle non è solo ciò che vediamo...»* — Fondo rosa blush `#F1B5CB`, titular gigante y macro de mirada.
- **Slide 06 (L5 Anatomy):** *«Le cellule principali»* — 4 micrografías celulares reales en marcos circulares rosa `#f48fb1` (Cheratinociti, Melanociti, Cellule di Langerhans, Fibroblasti).
- **Slide 07 (L4 Explain):** *«Gli annessi cutanei»* — 4 elementos con iconos SVG y macro de ojo en corte diagonal Canva.
- **Slide 08 (L5 Anatomy):** *«Le funzioni della pelle»* — Diagramma a 4 petali concentrici di Venn in trasparenza rosa.
- **Slide 09 (L8 Statement Obsidian):** *«La pelle è il nostro primo contatto con il mondo.»* — Fondo negro puro `#000000`, modelo a sangre hasta el borde derecho y serif de gran escala.

### Bloque B: Diapositivas 10 a 20 (Ampliación Módulo 1 — Foundation)
- **Slide 10 (L4 Explain):** *«La profondità ideale»* — Derma papilar (0.08–0.15 mm). Comparativa de niveles: Epidermis (<0.05 mm), Target PMU y Dermis reticular (>0.40 mm).
- **Slide 11 (L7 Process):** *«Il ciclo di guarigione»* — 4 etapas circulares: Oxidación (1-3 d), Descamación (4-7 d), Ghost Phase (8-14 d), Estabilización a 28 días.
- **Slide 12 (L6 Compare):** *«I fototipi di Fitzpatrick»* — Escala I al VI con muestras circulares de tono y modelo.
- **Slide 13 (L6 Compare):** *«Tipologia di pelle e tecnica d'elezione»* — 4 columnas editoriales numeradas (Normal/Mixta, Grasa con poros dilatados, Fina y sensible, Madura y atrófica).
- **Slide 14 (L2 Opener):** *«Colorimetria e pigmentologia»* — Apertura del Capítulo 1.3. Titular editorial en 2 líneas sin ampersand.
- **Slide 15 (L5 Anatomy):** *«Il cerchio di Itten»* — Rueda cromática oficial, colores primarios, secundarios y ley de complementarios neutralizantes.
- **Slide 16 (L8 Statement Blush):** *«Il fototipo vive in superficie. Il sottotono è la luce che decide il colore.»* — Fondo blush con fórmula de colorimetría.
- **Slide 17 (L6 Compare):** *«Viraggi e neutralizzazione»* — 3 casos prácticos con muestras de color (grises/azules a naranja, rojizos a oliva, labios violáceos).
- **Slide 18 (L2 Opener):** *«Strumentazione ed aghi»* — Apertura del Capítulo 1.5. Máquina, motor, stroke y penetración.
- **Slide 19 (L6 Compare):** *«Configurazione degli aghi»* — Tarjetas de gran formato con vectores técnicos SVG de agujas: Round Liner (1RL/3RL) vs Round Shader (3RS/5RS) y calibres 0.18–0.35 mm.
- **Slide 20 (L8 Statement Obsidian):** *«Velocità, Pressione e Tensione a tre vie.»* — Fondo negro con modelo nocturna y regla áurea del PMU.

### Bloque C: Diapositivas 21 a 24 (Capítulo 1.4 — Igiene, Sicurezza e Normative)
- **Slide 21 (L4 Explain):** *«Contaminazione crociata»* — Fondo marfil, macro periocular en corte diagonal y tres vectores numerados (manos, superficies, objetos personales).
- **Slide 22 (L7 Process):** *«La postazione sterile»* — Fondo blush `#F1B5CB`, protocolo secuencial en 4 fases (sanificación, barreras monouso, DPI, eliminación).
- **Slide 23 (L6 Compare):** *«Sterilizzazione e disinfezione»* — Comparativa editorial autoclave (121 °C / 134 °C) frente a desinfección de alto nivel, con alerta de agujas monouso.
- **Slide 24 (L8 Warning Obsidian):** *«Controindicazioni e consenso informato»* — Fondo negro, listas clínicas de contraindicaciones absolutas y relativas, y pie de consentimiento escrito.

### Bloque D: Diapositivas 25 a 28 (Módulo 2 — Brows Specialist)
> Referencia visual: sistema collage editorial de las Slides 01–09 (asimetría, imagen a sangre con recorte preciso, texto suelto, números serif grandes, sin tarjetas ni píldoras de texto).
- **Slide 25 (L2 Opener):** *«Brows Specialist»* — Apertura del Módulo 2 con retrato de perfil a sangre, degradado hacia marfil y cifra editorial `02`.
- **Slide 26 (L5 Anatomy):** *«Le proporzioni del volto»* — Retrato frontal a sangre con rejilla de visagismo (tres terzos orizzontales, cinco quinte verticali) y panel editorial limpio.
- **Slide 27 (L5 Anatomy):** *«La sezione aurea»* — Diagrama vectorial inline de la arcada con puntos Testa, Arco y Coda, proporción 2/3 y 1/3 sobre fondo blush.
- **Slide 28 (L7 Process):** *«Brow Mapping»* — Retrato cutout fundido en marfil con los cuatro pasos del protocolo como texto suelto y numeración serif.

### Bloque E: Diapositivas 29 a 32 (Módulo 2 — Técnicas de Cejas)
- **Slide 29 (L3 Agenda):** *«Le tecniche delle sopracciglia»* — Panorámica de Pelo realistico, Powder y Combo con lista editorial y macro a sangre.
- **Slide 30 (L4 Explain):** *«Pelo realistico con dermografo»* — Dirección, espesor y densidad del trazo con perfil real en corte diagonal.
- **Slide 31 (L5 Anatomy):** *«Powder Brows»* — Gradiente de intensidad testa/corpo/coda y respuesta en pieles grasas sobre fondo blush.
- **Slide 32 (L6 Compare):** *«Quale tecnica scegliere»* — Tabla decisionale en obsidian: piel normal/seca, grasa con poros dilatados, madura o correcciones.

### Bloque F: Diapositivas 33 a 38 (Módulo 2 — Cierre de Técnicas y Protocolo)
- **Slide 33 (L4 Explain):** *«Combo Brows»* — Unión de pelo realista y powder: dirección en testa/dorso, densidad en cuore/coda; macro de ceja en corte diagonal.
- **Slide 34 (L5 Anatomy):** *«La mappa della combo»* — Diagrama SVG inline con zonas a pelo y a powder, puntos Testa/Corpo/Coda y guías de densidad.
- **Slide 35 (L8 Warning Obsidian):** *«Gli errori che si vedono»* — Líneas nettas, iper-saturazione y viraggio a grigio: los tres errores que envejecen una ceja.
- **Slide 36 (L7 Process):** *«La seduta di ritocco»* — Protocolo en cuatro fases: 4–6 settimane, lettura del guarito, corrección mirata y verifica finale.
- **Slide 37 (L4 Explain):** *«La cura domiciliare»* — Aftercare para cejas: primeras 48 horas, limpieza, protección y evitación de crosticine.
- **Slide 38 (L8 Statement Obsidian):** *«La tecnica è un mezzo»* — Cierre del Módulo 2: proyecto, técnica y cura; transición al Módulo 3 — Lips.

---

## 4. Siguiente Paso Inmediato en la Hoja de Ruta

A partir de la **Slide 39**, la hoja de ruta según `content/outline.md` continúa con:
- **Módulo 3 — Lips Specialist (Slide 39+):**
  - Anatomía y proporciones del labio, análisis de la forma y diseño del proyecto.
  - Colorimetría específica para labios: subtono, saturación y neutralización.
  - Técnicas de pigmentación, difuminado y combinación con el contorno.
  - Protocolo de ritocco, aftercare y verificación de la simetría.

---

## 5. Sistema de Marca de Agua (Logo)

- **Fuente original:** `/Users/carlosalberto/studiofriduchas/public/logo-transparent@2x.png` (672×360, alfa). No modificar el proyecto `studiofriduchas`; solo derivar copias.
- **Assets en `public/img/`:** `friduchas_logo_white.png` (versión blanca), `friduchas_logo_mark_white.png`, `friduchas_logo_signature.png`, variantes `_detail_dark/light`, `_watermark_*` y `friduchas_logo_full.png`.
- **Regla de inyección:** `public/index.html` y `public/render_slide.html` añaden el logo solo si el texto renderizado **no** contiene `friduchas`, `master pmu` o `academy`. Las slides con marca textual quedan limpias.
- **Variante activa:** `friduchas_logo_white.png` en todas las slides elegibles. En claro/blush usa `mix-blend-mode: normal` con una sombra sutil (0 1px 0 rgba(23,20,18,0.16–0.18)) para que se lea sobre marfil; en obsidian usa `mix-blend-mode: screen` (50%).
- **Posición:** esquina inferior derecha, `9.6cqw` (máx. 185 px en render 1920), sin interacción. No colocar captions ni numeración en esa esquina.
- **Restricción de activos:** evitar `ai_macro_eye.jpg`, `pro_macro_eye.jpg` y `exact_model_*.jpg` cuando la marca de agua `pollinations.ai` sea visible; preferir los activos limpios.

---

## 6. Inventario de Activos Gráficos en `public/img/`

Utilizar **únicamente** los archivos reales que existen en la carpeta `public/img/`:
- **Modelos y Retratos Beauty:**
  - `slide01_model_layer.png` (Recorte PNG con sombra de modelo con hombro descubierto)
  - `slide03_clean_model.jpg` / `slide03_model_layer.png` (Modelo de perfil limpio con plano diagonal)
  - `slide05_macro_model.jpg` (Macro close-up de mirada y ceja de modelo en alta resolución)
  - `slide07_macro_eye.jpg` / `slide07_eye_cutout.png` (Macro editorial de ojo para corte diagonal Canva)
  - `slide09_model.jpg` / `dark_model_highres.jpg` (Modelo en penumbra para diapositivas oscuras Obsidian)
  - `cover_model.jpg`, `exact_model_01.jpg`, `exact_model_03.jpg`, `exact_model_09.jpg`, `sample_model_profile.jpg`
- **Ilustraciones Médicas y Anatómicas:**
  - `anatomy_skin_3d_cube.png` / `anatomy_skin.png` (Bloque tridimensional de capas cutáneas)
  - `cell_keratinocyte.png`, `cell_melanocyte.png`, `cell_langerhans.png`, `cell_fibroblast.png` (Micrografías celulares con fondo transparente y aro `#f48fb1`)
- **Diagramas Vectoriales y Técnicos:**
  - `diagram_color_wheel.png` (Círculo cromático de Johannes Itten)
  - `diagram_healing_cycle.png` (Ciclo de regeneración en 28 días)
  - `diagram_brow_golden_ratio.png` (Proporciones áureas en cejas)
- **Texturas Cosméticas:**
  - `ai_texture_cream.jpg` (Textura de crema cosmética para cortes diagonales y aftercare)
  - `texture_swatch.jpg` (Flatlay de maquillaje; **no** es una textura de sérum)
- **Marca de agua y logo:**
  - `friduchas_logo_white.png` (versión blanca activa), `friduchas_logo_mark_white.png`
  - `friduchas_logo_signature.png`, `friduchas_logo_signature_detail_dark.png`, `friduchas_logo_signature_detail_light.png`
  - `friduchas_logo_watermark_neutral.png`, `_light.png`, `_color.png`, `_dark.png`
  - `friduchas_logo_mark_color.png`, `_mark_detail_dark.png`, `_mark_detail_light.png`, `_mark_watermark_neutral.png`
  - `friduchas_logo_full.png` (logo completo con tagline)
