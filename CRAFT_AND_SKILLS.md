# Friduchas Academy — Guía Maestra de Craft: Emil Kowalski + Taste + Impeccable

> **Directivas de Excelencia Visual y de Ingeniería Frontend para OpenCode (DeepSeek 4.1)**  
> Este documento codifica los estándares de diseño que separan este proyecto de cualquier trabajo genérico o templated.

---

## 1. Emil Kowalski — Filosofía de Design Engineering & Detalles Invisibles

> *"All those unseen details combine to produce something that's just stunning, like a thousand barely audible voices all singing in tune." — Paul Graham*

### Reglas Técnicas Inviolables:
1. **Feedback Táctil en Elementos Clicables:**
   - Cualquier botón, tarjeta o miniatura interactiva DEBE responder al toque del usuario con retroalimentación física:
   ```css
   .clickable {
     transition: transform 160ms cubic-bezier(0.23, 1, 0.32, 1), opacity 160ms ease-out;
   }
   .clickable:active {
     transform: scale(0.97);
   }
   ```
2. **Prohibición de `scale(0)` en Entradas:**
   - Nada en el mundo físico aparece de un punto cero absoluto.
   - Si un elemento o tooltip entra en escena, su estado inicial debe ser `transform: scale(0.95); opacity: 0;` transicionando a `scale(1); opacity: 1;`.
3. **Prohibición de `ease-in` en UI:**
   - Las curvas `ease-in` arrancan lentas y hacen que la interfaz se sienta pesada y retardada.
   - Usa siempre curvas `ease-out` con pegada: `cubic-bezier(0.23, 1, 0.32, 1)` o `--ease-out: cubic-bezier(0.32, 0.72, 0, 1)`.
   - Duración de micro-interacciones: siempre inferior a **250ms**.
4. **Cohesión de Badges y Contenedores:**
   - Los iconos nunca flotan sueltos sin anclaje visual. Se estructuran dentro de círculos uniformes (`w-8 h-8 rounded-full bg-[#d8318a] text-white flex items-center justify-center flex-shrink-0 text-xs shadow-sm`).

---

## 2. Taste — Directivas Anti-Slop & Disciplina Editorial

> *"Good taste is not personal preference. It is a trained instinct: the ability to see beyond the obvious and recognize what elevates."*

### Reglas Anti-Slop Inviolables:
1. **Baneo de Ampersands (`&`) como Recurso Decorativo:**
   - En titulares editoriales nunca se debe colocar `&` flotando o entre dos palabras. Es el tell más común de generador de IA.
   - Escribe en italiano puro: `Colorimetria e pigmentologia`, `Strumentazione ed aghi`, `Pelle Grassa con Pori Dilatati`.
2. **Baneo de la Sopa de Tarjetas Genéricas ("Feature Card Soup"):**
   - No crear tres cajas rectangulares grises idénticas con esquinas redondeadas.
   - Utilizar ritmo asimétrico: dividir en 54% / 46%, listas numeradas con números serif grandes (`01`, `02`, `03` en `#c0568f`), recortes diagonales de textura y modelos con máscara orgánica.
3. **Descender Clearance en Tipografía Cursiva:**
   - Cuando una palabra en cursiva (`.pink-italic`) contiene descendentes (`p`, `g`, `y`, `q` como en *pigmentologia*, *pelle*, *guarigione*), el interlineado apretado (`leading-none`) corta la parte inferior.
   - Mantener siempre `leading-[0.96]` a `leading-[1.05]` y asegurar holgura inferior (`pb-1` o `mb-1`) en el contenedor.
4. **Un Solo Color de Acento Bloqueado:**
   - El acento singular del proyecto es el **Magenta Alta Costura (`#d8318a`)** con toques de pétalo suave (`#f48fb1`) y antique rose (`#a55572`).
   - Cero gradientes púrpuras/azules estilo "AI Tech", cero botones cian o badges verdes no justificados clínicamente.
5. **Ritmo de Layouts (No Repetición Consecutiva):**
   - Una diapositiva L4 (Explain con lista de badges) no debe ser seguida por otra L4 idéntica.
   - Alternar entre esquemas anatómicos (L5), comparativas clínicas (L6), procesos secuenciales (L7) y declaraciones de alto impacto en fondo negro o blush (L8).

---

## 3. Impeccable — Autoridad Visual y Estándares de Producción

> *"Production-grade code, peak creativity, a clear POV, and out-of-distribution craft."*

### Reglas de Calidad Inviolables:
1. **Modo Didáctico Editorial (Persuade + Read):**
   - El estudiante debe percibir desde la primera vista que está ante el curso más prestigioso y exclusivo de PMU en Europa.
   - Todo párrafo explicativo debe ser conciso, con rigor médico y exactitud técnica dermatológica (mención de micras, derma papilar, turnover de 28 días, long taper, ángulo de 90°).
2. **Contraste WCAG AA en Todo Momento:**
   - Nunca utilizar grises deslavados que se pierdan sobre el fondo `#faf7f2`.
   - Titulares en `#171412` (carbón de alta legibilidad), textos secundarios en `#292524` o `#57534e`.
3. **Proporción 16:9 Estricta (Zero Scroll):**
   - Cada diapositiva se visualiza como una lámina editorial completa.
   - No se permite que el texto empuje la altura del lienzo ni genere barras de scroll horizontal o vertical.
4. **Consistencia de Bordes y Esquinas:**
   - Badges e insignias: siempre `rounded-full`.
   - Tarjetas técnicas de agujas: `rounded-xl`.
   - Bloques fotográficos: esquinas limpias en corte diagonal o `rounded-2xl` cuando son flotantes.

---

## 4. Sistema Collage Editorial (Contrato visual de las Slides 01–09)

> Este es el lenguaje obligatorio para las slides nuevas. No es una plantilla de UI: es una doble página de revista con imágenes recortadas y texto suelto.

### Proporciones y composición
- Asimetrías alternadas: **54/46**, **56/44**, **58/42**, **48/54**. Nunca 50/50 centrado.
- La imagen ocupa siempre un borde a sangre (derecha o izquierda); nunca se encierra en un marco cuadrado centrado.
- Titular en dos líneas con la palabra clave en cursiva magenta (`pink-italic`). `leading-[0.94]` a `leading-[0.96]` y `pb-1` para descendentes.
- El bloque de texto respira: header meta arriba, contenido al centro, pie con barra magenta de 40×2 px.

### Tratamiento de imagen
- **A sangre:** `object-cover` con `object-right` u `object-left`, sin bordes redondeados.
- **Corte diagonal preciso:** `clip-path` (`cut-slide2-swatch`, `cut-slide3-pink`, `cut-slide7-eye`) o polígono inline equivalente.
- **Máscara feather:** degradado transparente hacia el fondo marfil para fundir retrato y página.
- **Cutout flotante:** PNG de modelo con doble `drop-shadow` (sombra neutra + halo magenta).
- **Macro clínica:** ojos, piel o cejas a gran escala; nunca placeholders ni marcos genéricos.

### Texto y señalética
- **Texto suelto:** prohibido encerrar títulos, subtítulos o párrafos en píldoras, botones o tarjetas rectangulares.
- Los iconos sí pueden vivir en badges circulares de 32×32 px (`w-8 h-8 rounded-full bg-[#d8318a]`).
- Listas editoriales: número serif grande en `#c0568f` alineado a la izquierda, sin caja.
- Acentos permitidos: pincelada SVG, filete magenta de 2 px, cifra serif gigante, línea de cota técnica.
- Cero ampersands; italiano natural (`e`, `ed`) y preposiciones.

### Ritmo de fondos
- Alternar **marfil `#faf7f2`**, **blush `#F1B5CB`** y **obsidian `#000000`**.
- Jamás dos layouts idénticos consecutivos; cambiar el lado de la imagen o el tipo de recorte antes de repetir esquema.

### Marca de agua (logo)
- Añadir el logo **solo** en slides cuyo texto renderizado no contenga `friduchas`, `master pmu` o `academy`; las slides con marca textual ya no lo necesitan.
- Inyección automática en `public/index.html` y `public/render_slide.html`; no duplicar el `<img>` dentro de `render()`.
- Esquina inferior derecha, `9.6cqw` (máx. 185 px en 1920), sin interacción.
- Usar `friduchas_logo_white.png`: en claro/blush con `normal` y sombra sutil para leer sobre marfil; en obsidian con `screen`.
- No colocar captions, cifras ni pies de foto en esa esquina para evitar colisiones.
