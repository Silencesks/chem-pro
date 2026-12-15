# 3D Element Explorer — Interactive Chemistry Learning Platform

> A modern, interactive educational web application exploring all **118 chemical elements** through interactive **3D atomic models**, physical appearance specimens, periodic table trends, side-by-side element comparisons, and deep physical and chemical properties.

---

## 🌟 Key Features

### 1. Interactive 3D Atomic Model Engine (WebGL / Three.js)
- **Visual Atomic Representation**:
  - **Dynamic Nucleus**: packed cluster of Protons (ruby-red glowing spheres) and Neutrons (metallic cyan/slate spheres) with subtle quantum Brownian motion and central luminescence.
  - **Electron Shells & Orbitals**: concentric orbital rings (K, L, M, N, O, P, Q) configured accurately to each element's electron configuration.
  - **Orbiting Electrons**: glowing cyan spheres revolving with Keplerian-scaled velocities (inner shells move faster than outer shells).
- **Multiple Viewing Modes**:
  - **Bohr Orbits**: Classic planetary gyroscopic model with inclined 3D orbital planes.
  - **Coplanar Shells**: Flat concentric rings ideal for counting electrons per shell.
  - **Quantum Cloud**: Shimmering quantum probability cloud representing electron density.
  - **Nucleus Zoom**: Focused examination of nuclear nucleon packing.
- **Interactive Controls HUD**:
  - Rotate, Zoom, Pan, Reset Camera, Auto-Rotate toggle, and Fullscreen mode.
  - Granular visibility toggles: Nucleus, Shells, Electrons, Shell Labels ($K, L, M...$).
  - Animation speed slider ($0.1\times$ to $3.0\times$ or pause).
  - Clear scientific disclaimer badge: *Educational visual representation scaled for conceptual clarity, not scale-accurate physical orbits.*

### 2. Complete 118 Elements Interactive Periodic Table
- Standard 18-column IUPAC layout with all 118 elements (1 to 118: Hydrogen to Oganesson).
- Separate dedicated rows for Lanthanides ($Z=57\text{--}71$) and Actinides ($Z=89\text{--}103$).
- **Distinguishable Visual Category Styling**:
  - Alkali metals (crimson red)
  - Alkaline earth metals (orange)
  - Transition metals (gold)
  - Post-transition metals (green)
  - Metalloids (cyan)
  - Reactive nonmetals (sky blue)
  - Halogens (purple)
  - Noble gases (magenta)
  - Lanthanides (teal)
  - Actinides (rose)
- **Interactive Filters**:
  - Categories: All, Metals, Nonmetals, Metalloids, Noble gases, Halogens, Alkali, Alkaline earth, Transition, Lanthanides, Actinides, Radioactive.
  - State of Matter at STP: Solid, Liquid, Gas.
- **Real-Time Temperature Simulation Slider ($0\text{ K}$ to $6000\text{ K}$)**:
  - Dynamically computes the phase state of every element across the table based on melting and boiling points in real time!
- **Periodic Table Heatmap Mode**:
  - Renders smooth thermal color gradients across all 118 tiles based on:
    - Atomic Radius
    - Electronegativity (Pauling)
    - 1st Ionization Energy
    - Melting Point
    - Boiling Point
    - Density
- **Hover Snapshot Tooltip**: instant preview card displaying symbol, atomic mass, category, state, and electron configuration.

### 3. Global Instant Search with Autocomplete
- Search seamlessly by:
  - **Element Name** (e.g. `Carbon`, `Gold`, `Mercury`)
  - **Chemical Symbol** (e.g. `C`, `Au`, `Hg`)
  - **Atomic Number** (e.g. `6`, `79`, `80`)
- Live autocomplete suggestions with category badge, atomic mass, and keyboard navigation (`↑`, `↓`, `Enter`, `Esc`).
- Keyboard shortcut: Press `/` or `Ctrl+K` anywhere to focus search.

### 4. Comprehensive Element Properties (Tabbed Interface)
- **Header Card**:
  - Element name, symbol, atomic number, atomic mass in atomic mass units ($u$), category, period, group, block ($s, p, d, f$), valency, oxidation states, electron configuration with superscript notation, and radioactivity badge.
- **Tab 1 — Basic Properties**:
  - Atomic number, symbol, name, atomic mass, category, period, group, block, valency, electron configuration.
- **Tab 2 — Physical Properties**:
  - Appearance, state at room temperature, density ($g/cm^3$), melting point ($K$ & $^\circ C$), boiling point ($K$ & $^\circ C$), atomic radius ($pm$), covalent radius ($pm$), van der Waals radius ($pm$), crystal structure (FCC, BCC, HCP, Diamond, etc.), thermal conductivity ($W/(m\cdot K)$), electrical conductivity ($S/m$), color, and luster.
- **Tab 3 — Chemical Properties**:
  - Electronegativity (Pauling scale), first ionization energy ($kJ/mol$), electron affinity ($kJ/mol$), common oxidation states, reactivity profile, typical compounds, and detailed chemical behavior.
- **Tab 4 — Atomic Structure**:
  - Exact subatomic particle counts: Protons ($p^+$), Neutrons ($n^0$), Electrons ($e^-$).
  - Shell distribution with progress capacity bars for $K, L, M, N, O, P, Q$ shells.
- **Tab 5 — Occurrence & Uses**:
  - Natural primordial vs synthetic origin, cosmic and terrestrial abundance, important minerals and sources, industrial applications, biological importance, and common applications.
- **Tab 6 — Safety & Hazards**:
  - Toxicity evaluation, radioactivity status, specific chemical hazards, safe handling protocols, and protective precautions.

### 5. "What Does It Look Like?" (Physical Appearance Showcase)
- High-resolution photographic specimen images from Wikimedia Commons for real-world elements (e.g., lustrous copper metal, vibrant yellow sulfur crystals, heavy liquid mercury mirror bead, halogen vapors, and gold nuggets).
- Dynamic SVG fallback renders depicting realistic crystal geometries, liquid droplet specular beads, and gas discharge plasma glows.
- Specimen specifications: Room temperature state, crystal lattice structure, density, color swatch, and melting point.

### 6. Side-by-Side Element Comparison Tool
- Compare 2 or 3 elements simultaneously.
- **Dual / Triple Synchronized 3D Atom Models** rendered concurrently to contrast atomic radius, shell count, and electron density visually.
- **Property Differential Matrix**: side-by-side comparison table with automated **Max** (green) and **Min** (pink) diff badges.
- One-click quick presets:
  - *Carbon vs Silicon (Group 14 comparison)*
  - *Coinage Metals: Copper, Silver, Gold*
  - *Alkali Metals: Lithium, Sodium, Potassium*
  - *Halogens: Fluorine, Chlorine, Bromine*
  - *Chalcogens: Oxygen vs Sulfur*

### 7. Periodic Trends Visualizer & SVG Charts
- Interactive trend curves across Periods ($1\text{ to }7$) or Groups ($1\text{ to }18$).
- Properties: Atomic Radius, First Ionization Energy, Electronegativity, Electron Affinity, Density, Melting Point.
- Interactive SVG data points displaying exact numerical values and element symbols.
- Educational scientific mechanisms explaining $Z_{eff}$ (effective nuclear charge), electron shielding, and shell addition.

### 8. Interactive Chemistry Challenge Quiz
- Gamified learning with multiple question types:
  - Mystery Element Challenge (identifying elements from properties, groups, and periods)
  - Chemical Symbol to Name Challenge
  - Subatomic Particle & Shell Distribution Challenge
- Score tracker and streak counter with instant scientific explanations and a direct button to explore the element in 3D.

---

## 🚀 How to Run

The application is completely self-contained with no external build tools, Node.js, or complex installations required.

### Option 1: Direct File Launch (No server required)
Double-click `index.html` or open it in any modern browser:
```sh
# In PowerShell:
Start-Process "index.html"
```

### Option 2: Lightweight Local Server
Run the included PowerShell server script:
```powershell
.\start-server.ps1
```
Then open your browser at `http://localhost:8080/`.

---

## 📂 Project Architecture

```
3D-Element-Explorer/
├── index.html                   # Master HTML5 application interface
├── start-server.ps1             # Native .NET HTTP server launcher
├── README.md                    # Project documentation
├── libs/
│   ├── three.min.js             # Three.js 3D rendering library
│   └── OrbitControls.js         # Interactive 3D camera controls
├── styles/
│   ├── main.css                 # Core design system & glassmorphism theme
│   ├── periodic-table.css       # 18-column grid & temperature simulator
│   ├── explorer.css             # 3D canvas HUD & property tabs
│   ├── compare.css              # Multi-element comparison & diff matrix
│   ├── trends.css               # Periodic trend curves & SVG charts
│   └── quiz.css                 # Chemistry challenge & flashcards
├── scripts/
│   ├── data/
│   │   ├── elements.js          # Complete 118-element enriched dataset
│   │   └── raw-elements.json    # Source IUPAC periodic data
│   ├── three-atom.js            # Three.js 3D atomic visualization engine
│   ├── periodic-table.js        # Periodic table component
│   ├── element-explorer.js      # Element explorer controller
│   ├── compare.js               # Multi-element comparator controller
│   ├── trends.js                # Periodic trends visualizer controller
│   ├── quiz.js                  # Chemistry quiz controller
│   └── app.js                   # Application coordinator & search router
└── assets/
    ├── preview-home.png         # Home dashboard preview screenshot
    ├── preview-table.png        # Periodic table view preview screenshot
    ├── preview-explorer.png     # 3D atomic model preview screenshot
    ├── preview-compare.png      # Dual 3D comparator preview screenshot
    ├── preview-trends.png       # Periodic trends preview screenshot
    └── preview-quiz.png         # Chemistry quiz preview screenshot
```

---

## 🔬 Scientific Data References
- **IUPAC** (*International Union of Pure and Applied Chemistry*): Standard atomic weights and element classifications.
- **NIST** (*National Institute of Standards and Technology*): Atomic spectra, ionization energies, and electron configurations.
- **CRC Handbook of Chemistry and Physics**: Thermal and physical constants.
- **Wikimedia Commons**: Curated natural specimen photography.
