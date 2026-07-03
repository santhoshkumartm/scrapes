# Creative WebDesign & Three.js Lab (Scrapes) 🌌🧪

Welcome to the **Creative WebDesign & Three.js Lab** repository! This is a curated collection of advanced front-end engineering projects, high-performance WebGL/Three.js experiments, custom GLSL shaders, micro-animations, and AI data orchestration tools.

---

## 📂 Repository Structure & Project Directory

This workspace is organized into three primary divisions: **WebGL & Shader Experiments**, **Creative Transitions & Interactions**, and **AI Code Engineering Tools**.

### 1. WebGL & 3D Shaders (Three.js & React Three Fiber)
*   **[three/](three/)** — A complete 30-Day Three.js and WebGL learning curriculum. Key highlights include:
    *   `Day6_Haunted_House` — 3D scene lighting, shadow mapping, and fog integration.
    *   `Day8_Galaxy` — Custom particle generator using float arrays to render a spiral galaxy.
    *   `Day25_Earth` — Atmosphere glow shader (`Rayleigh scattering`) and day-to-night spherical vector math.
    *   `Day28_GPGPU` — GPU-computed physics simulation driven by 4D Simplex Noise.
    *   `Day29_Wobble` — Vertex displacement shader using 4D Simplex noise for organic mesh deformation.
*   **[torus/](torus/)** — Next.js project showcasing realistic glass refractive indexes, chromatic aberration dispersion, and HDR environment projections using `MeshTransmissionMaterial`.
*   **[waveshader/](waveshader/)** — An interactive image reveal shader. Bends plane geometry with dynamic sine waves (`position.z += uAmplitude * sin(position.x * uWaveLength + uTime)`) mapped to page scroll.
*   **[curvedimage/](curvedimage/)** — Jelly mouse-trail hover effect using vertex displacement based on cursor movement velocity.

### 2. High-End Creative UI & Transitions
*   **[ptgsap/](ptgsap/)** — Seamless Next.js page transition orchestrations utilizing global GreenSock (GSAP) timeline contexts.
*   **[threept/](threept/)** — Staggered page transitions splitting the viewport into 5 sliding columns using Framer Motion.
*   **[pixel/](pixel/)** — Retro pixel-dissolve layout transition calculating grid blocks on the fly and randomizing transition delays via a Fisher-Yates shuffle algorithm.
*   **[gooey/](gooey/)** — Lava-lamp style liquid morphing animations between SVG numeric paths using Gaussian blur and color matrix filter overlays.
*   **[morph/](morph/)** — Seamless vector path morphing between distinct shapes (like play buttons to smiles) using custom Flubber mixers.

### 3. AI Data Engineering & Code Automation 🤖
*   **[cot_generator.py](cot_generator.py)** — Automatically generates step-by-step developer reasoning (Chain-of-Thought) for front-end layouts using local Ollama LLMs.
*   **[question_generator.py](question_generator.py)** — Converts raw HTML code blocks into beginner-style developer prompts to create high-quality training pairs.
*   **[code_scorer.py](code_scorer.py)** — Automates code validation scoring (1-10) based on style, responsive layout, logic, and visual effects.
*   **[format_html.py](format_html.py)** — Leverages DeepSeek-R1 via OpenRouter to read and semantically annotate complex SVG layouts.

---

## 🛠️ Tech Stack & Dependencies

*   **Three.js Ecosystem:** Three.js, React Three Fiber (R3F), `@react-three/drei`, Leva (GUI debugging)
*   **Animation Libraries:** GreenSock (GSAP), Framer Motion, Flubber (SVG path morphing)
*   **Frontend Frameworks:** Next.js (App & Pages Routers), React, Vite, TailwindCSS, SCSS Modules
*   **Data & AI Pipeline:** Python, Pandas, Requests, Ollama, OpenRouter, Puppeteer
