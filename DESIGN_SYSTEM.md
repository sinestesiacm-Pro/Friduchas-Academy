# Friduchas Academy — Design System & Directivas de Taste

> **Guía de Estilo y Dirección Artística para Agentes de Código (OpenCode / DeepSeek 4.1)**  
> Inspirado en publicaciones editoriales de alta costura (*Vogue Italia*, *Harper's Bazaar*), dermatología médica de lujo y los principios de craft de **Emil Kowalski**, **Taste** e **Impeccable**.

---

## 1. Filosofía de Diseño: "Haute Couture & Medical Precision"

El diseño de Friduchas Academy debe transmitir autoridad médica, sofisticación estética y calidez humana. **No es un PowerPoint corporativo ni una plantilla genérica de Canva con clichés de IA.**

### Principios Fundamentales:
1. **Tipografía con Intención Editorial:** Cada título tiene una cadencia rítmica. Usamos redonda para el sustantivo principal y cursiva con color de acento magenta para el concepto diferenciador.
2. **Proporción 16:9 Inviolable:** Todas las diapositivas deben encajar de forma perfecta dentro de la proporción 16:9 (`aspect-ratio: 16 / 9`) sin desbordamientos de texto, sin barras de desplazamiento internas y con márgenes perimetrales generosos.
3. **Fotografía con Recorte 3D o Sangre:** Las imágenes nunca se colocan en marcos cuadrados con bordes redondeados estándar. Se recortan con máscaras diagonales (`cut-slide1-pink`, `cut-slide2-swatch`), se integran a sangre en el borde derecho o flotan como siluetas con sombras multicapa.
4. **Cero Ruido Visual (Anti-Slop):** Cada línea divisoria, badge o círculo tiene una función didáctica precisa. Si un elemento gráfico no aporta jerarquía o claridad, se elimina.

---

## 2. Paleta de Colores y Tokens

| Nombre del Token | Hex | Rol y Aplicación |
| :--- | :--- | :--- |
| **Marfil Cálido (Bg Primary)** | `#faf7f2` | Fondo principal para el 80% de las diapositivas de contenido didáctico. Transmite luminosidad y elegancia orgánica. |
| **Rosa Blush (Bg Statement)** | `#F1B5CB` | Fondo suave reservado para diapositivas de citas reflexivas (*Statements*) y filosofía de marca. |
| **Negro Obsidiana (Bg Dark)** | `#000000` / `#0b090a` | Fondo de alto impacto para declaraciones solemnes, juramento y contrastes dramáticos con modelo a contraluz. |
| **Magenta Alta Costura (Accent)** | `#d8318a` | Color primario de acento de Friduchas. Se usa en palabras clave en cursiva, badges circulares, barras de acento y puntos de foco. |
| **Rosa Suave Pétalo (Soft Border)** | `#f48fb1` | Bordes circulares para micrografías celulares, etapas de tiempo y pinceladas vectoriales SVG de cabecera. |
| **Rosa Antiguo (Muted Accent)** | `#a55572` | Texto de acento secundario y pequeños separadores en diapositivas Blush y Dark. |
| **Carbón Profundo (Text Dark)** | `#171412` | Texto principal de titulares y elementos de alto contraste. Nunca usar negro `#000000` puro sobre fondo marfil. |
| **Gris Neutro Cálido (Text Body)** | `#292524` / `#57534e` | Texto de párrafos explicativos, subtítulos y metadatos del encabezado. |

---

## 3. Tipografía y Estructura de Titulares

### Familias Tipográficas:
- **Serif de Título:** `Playfair Display`, `Cormorant Garamond` o `Bodoni Moda` (clase `.serif-title`).
- **Sans-Serif de Cuerpo:** `Plus Jakarta Sans` o `Inter` (clase `.header-meta` y texto general).

### Estructura Editorial de Titulares (MANDATORIA):
Los titulares no se escriben en una sola línea plana. Se dividen en dos niveles con respiración visual:

```html
<!-- CORRECTO: Cadencia editorial 1:1 -->
<h1 class="serif-title text-5xl md:text-6xl lg:text-[5.5rem] text-[#171412] leading-[0.94] tracking-tight mb-5">
  Colorimetria<br>
  <span class="pink-italic">e pigmentologia</span>
</h1>

<!-- CORRECTO: Título con conector eufónico en italiano -->
<h1 class="serif-title text-5xl md:text-6xl lg:text-[5.5rem] text-[#171412] leading-[0.94] tracking-tight mb-5">
  Strumentazione<br>
  <span class="pink-italic">ed aghi</span>
</h1>
```

---

## 4. Regla Absoluta Anti-Slop: Prohibición de Ampersands (`&`)

> [!CAUTION]
> **PROHIBIDO EL USO DE `&` O `&amp;` EN TITULARES Y TEXTO DIDÁCTICO.**
> La colocación de un ampersand `&` aislado en una línea o como nexo decorativo en titulares (ejemplo: `Colorimetria & Pigmentologia`) es un cliché trillado de generadores automáticos de IA y plantillas genéricas.

### Reglas de Sustitución Lingüística (Italiano Editorial Puro):
1. **En titulares y subtítulos:** Usar la conjunción italiana natural **`e`** (o **`ed`** si la siguiente palabra empieza por vocal: `ed aghi`, `ed igiene`).
2. **En listados de características clínicas:**
   - ❌ `Pelle Grassa & Pori Dilatati` → ✅ `Pelle Grassa con Pori Dilatati`
   - ❌ `Pelle Sottile & Sensibile` → ✅ `Pelle Sottile e Sensibile`
   - ❌ `Contorno & infracigliare` → ✅ `Contorno e infracigliare`
   - ❌ `Lip blush & campitura` → ✅ `Lip blush e campitura`
   - ❌ `Powder & Ombré` → ✅ `Powder ed effetto ombré`

---

## 5. Micro-Interacciones y Detalles de Craft (Emil Kowalski)

1. **Botones e Interactividad en Visor:**
   - Todo elemento clicable o interactivo cuenta con retroalimentación háptica táctil: `:active { transform: scale(0.97); }`.
   - Transiciones rápidas y elegantes: `transition: transform 160ms cubic-bezier(0.23, 1, 0.32, 1)`.
   - Nunca usar `ease-in` en interfaces web. Utilizar siempre curvas `ease-out`.
2. **Badges Circulares Consistentes:**
   - Los iconos no flotan sueltos. Se colocan dentro de círculos uniformes de `32x32px` (`w-8 h-8 rounded-full bg-[#d8318a] text-white flex items-center justify-center flex-shrink-0 text-xs shadow-sm`).
3. **Tarjetas sin "Efecto Caja":**
   - No encajonar el texto en tarjetas rectangulares grises idénticas. Priorizar listas con números grandes serifados (`01`, `02`, `03`) o divisores sutiles de borde superior `border-t-[3px] border-t-[#d8318a]`.
4. **Espaciado y Descensores Tipográficos:**
   - Al usar cursivas con letras descendentes (`p`, `g`, `y`, `q`), asegurarse de reservar margen inferior (`pb-1` o `mb-1`) para que el borde inferior del contenedor no corte la tipografía.

---

## 6. Los 8 Arquetipos de Diapositivas (Layouts)

Para mantener dinamismo editorial sin repetir el mismo esquema dos veces seguidas:

- **L1 Cover:** Gran titular serif con palabra clave fucsia, pincelada SVG superior, pie institucional con barra fucsia y recorte de modelo 3D a la derecha.
- **L2 Opener (Apertura de Capítulo):** Gran formato, etiqueta superior de capítulo (`CAPITOLO 1.X • MECCANICA DI PRECISIONE`), párrafo lead conciso y silueta o foto en máscara diagonal.
- **L3 Agenda ("Cosa vedremo"):** Numeración editorial corrida con acento fucsia y recorte angular con textura cosmética.
- **L4 Explain (Núcleo Didáctico):** Columna izquierda con titular + párrafo introductorio + 3-4 filas con badges circulares magenta y modelo/esquema a la derecha.
- **L5 Anatomy & Esquemas Científicos:** Ilustraciones 3D médicas o 4 discos circulares concéntricos (`w-36 h-36 rounded-full border-[3px] border-[#f48fb1]`).
- **L6 Compare (Comparativas Clínicas):** Tablas o columnas sin bordes toscos; contrastes claros entre técnica correcta vs error o comparativa de agujas.
- **L7 Process (Cronogramas y Fases):** Fases secuenciales de izquierda a derecha (como el ciclo de cicatrización de 28 días) con etiquetas temporales y badges de estado.
- **L8 Statement (Obsidian / Blush):** Fondos monocromáticos plenos (`#000000` o `#F1B5CB`) con citas solemnes a gran escala y foto de modelo a sangre hasta el filo del marco.
