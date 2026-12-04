# Source of Coco — Interactive 3D WebGL2 Experience

A zero-dependency, real-time 3D WebGL2 landing page and interactive harvest-to-jar ordering experience for **Source of Coco** (`SC` Organic Raw Young Coconut Water).

## Interactive 4-Step Harvest & Ordering Ritual

Each step of the ordering workflow advances the real-time 3D harvest choreography on the reclaimed barnwood workbench:

1. **Hero (`Stage 0`)** — Overhanging pinnate coconut palm crown with three hanging coconuts above the reclaimed hardwood workbench, whole tilted young coconut with woody stem, satin 304 stainless tasting cup & pitcher, and chilled **Ball® Wide Mouth** 32 oz quart Mason jar.
2. **01 · Punctured & Core Plug Ejected (`Step 1`)** — A fresh coconut drops onto the planks; the Brazilian stainless steel T-handle opener (`Furador de Coco`) plunges, twists 360°, shears a deep 3D white-meat bore into the shell, and flicks the cylindrical core plug onto the tabletop.
3. **02 · Drained into Steel Pitcher (`Step 2`)** — The pierced whole coconut lifts and tips upside-down, draining a curved 3D refractive stream of pure coconut water into the brushed stainless steel pitcher.
4. **03 · Tasting Pour to Little Cup (`Step 3`)** — The brushed pitcher tilts left to pour a tasting check into the small stainless cup.
5. **04 · Turns Around & Seals Jar (`Step 4`)** — The pitcher rotates 180°, pours chilled coconut water into the **Ball® Wide Mouth** Mason jar with rising capillary meniscus and sparkling micro-bubbles, and twists the 96-flute knurled two-piece silver canning lid shut.

## Engine & Graphics Architecture

- **Zero External Dependencies**: Pure single-file HTML5 + CSS3 + WebGL2 (`#version 300 es`) + Procedural WebAudio API (`index.html`).
- **Responsive Physical Ghost Focus Square (`#ghost-focus-square`)**: Container-query `1:1` stage focus square paired with a closed-form 3D off-axis frustum camera solver (`solveGhostSquareCamera`) that mathematically keeps every stage's active 3D focus keypoints framed inside the unobscured stage across desktop, tablet, and mobile portrait/landscape viewports. Toggle **`⬚ Focus`** in the bottom dock to visualize the live focus zone, or **`↻ 360°`** for free orbit inspection.
- **Multi-Pass AAA WebGL2 Pipeline**:
  - **Pass 1**: `768×768` directional sun depth shadow map with Interleaved-Gradient-Noise rotated Vogel-disk PCF soft shadows.
  - **Pass 2**: Cook-Torrance GGX + Anisotropic Brushed 304 Steel PBR, pre-baked `1024×512` shallow-DoF tropical plantation sky with 3D camera parallax, swaying palm-canopy gobo light dappling, zero-bias multi-occluder analytical Contact AO & soft sun penumbra, plank-seam crevice AO, and hardware `4× MSAA` (with automatic software-renderer adaptation).
  - **Pass 3**: Two-stage screen-space FBO refraction (`IOR 1.333` coconut water + inertial 2D spring-damper slosh + TIR capillary meniscus -> stage-2 FBO blit -> `Ball® WIDE MOUTH` raised cut-glass bevel dispersion, chilled micro-condensation dew beads, and volumetric sunlit pollen motes).
  - **Pass 4**: Luma-guided FXAA 3.11 silhouette anti-aliasing, AMD FidelityFX Contrast-Adaptive Sharpening (CAS), specular HDR bloom, crepuscular golden-hour sunbeams, and AgX Punchy filmic tone mapping.
- **Procedural Spatial Foley Audio**: Real-time WebAudio physical synthesis for coconut wood drop/bounce, fibrous husk twist, hollow cavity cork-pop + plug tap, rising-formant cavity water pour, and metallic canning lid clink.

## Running Locally or Deploying

Because the entire experience is self-contained in [`index.html`](./index.html) with zero build step or external assets:

- **Direct**: Open `index.html` directly in any modern WebGL2-capable browser.
- **Local Static Server**:
  ```bash
  python3 -m http.server 8080
  ```
- **GitHub Pages / Vercel / Netlify**: Deploy the repository root (`main` branch, `/` root directory) with no build command required.
