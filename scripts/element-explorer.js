/**
 * 3D Element Explorer - Element Explorer Controller
 * Manages 3D atom view, property cards, appearance showcase, and educational facts
 */

class ElementExplorer {
    constructor(containerId, options = {}) {
        this.container = typeof containerId === 'string' ? document.getElementById(containerId) : containerId;
        this.options = Object.assign({
            elements: [],
            onSelectOtherElement: null
        }, options);

        this.elements = this.options.elements || [];
        this.currentElement = null;
        this.atomViewer = null;
        this.activeTab = 'basic'; // 'basic', 'physical', 'chemical', 'atomic', 'uses', 'safety'

        this.init();
    }

    init() {
        if (!this.container) return;
    }

    setElements(elements) {
        this.elements = elements;
    }

    formatElectronConfig(cfg) {
        if (!cfg) return '—';
        // Replace numbers following orbital letters with superscripts
        // e.g., 1s2 2s2 2p6 -> 1s² 2s² 2p⁶
        const superscripts = {
            '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
            '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹'
        };
        return cfg.replace(/([spdfg])(\d+)/g, (match, orbital, count) => {
            const superCount = count.split('').map(digit => superscripts[digit] || digit).join('');
            return `${orbital}<sup>${superCount}</sup>`;
        });
    }

    loadElement(elementOrNumber) {
        let el = null;
        if (typeof elementOrNumber === 'object') {
            el = elementOrNumber;
        } else {
            const num = parseInt(elementOrNumber, 10);
            el = this.elements.find(e => e.number === num);
        }

        if (!el) {
            console.error('Element not found:', elementOrNumber);
            return;
        }

        this.currentElement = el;
        this.render();
    }

    render() {
        const el = this.currentElement;
        if (!el) return;

        const prevEl = this.elements.find(e => e.number === el.number - 1);
        const nextEl = this.elements.find(e => e.number === el.number + 1);

        const massFormatted = typeof el.atomicMass === 'number' ? el.atomicMass.toFixed(el.atomicMass > 100 ? 2 : 3) : el.atomicMass;
        const configFormatted = this.formatElectronConfig(el.electronConfigurationSemantic || el.electronConfiguration);
        const isRadioactive = el.safety && el.safety.radioactive;

        let html = `
            <div class="explorer-wrapper">
                <!-- Top Quick Navigation Bar -->
                <div class="explorer-nav-bar">
                    ${prevEl ? `
                        <button class="btn-nav-element prev-btn" data-number="${prevEl.number}">
                            <span class="nav-arrow">←</span>
                            <span class="nav-elem-num">#${prevEl.number}</span>
                            <span class="nav-elem-name">${prevEl.name} (${prevEl.symbol})</span>
                        </button>
                    ` : '<div class="nav-spacer"></div>'}

                    <div class="explorer-breadcrumbs">
                        <span class="bc-cat cat-${this.getCatSlug(el.category)}">${el.category}</span>
                        <span class="bc-sep">/</span>
                        <span class="bc-period">Period ${el.period}</span>
                        ${el.group ? `<span class="bc-sep">/</span><span class="bc-group">Group ${el.group}</span>` : ''}
                        <span class="bc-sep">/</span>
                        <span class="bc-block">${el.block}-block</span>
                    </div>

                    ${nextEl ? `
                        <button class="btn-nav-element next-btn" data-number="${nextEl.number}">
                            <span class="nav-elem-name">${nextEl.name} (${nextEl.symbol})</span>
                            <span class="nav-elem-num">#${nextEl.number}</span>
                            <span class="nav-arrow">→</span>
                        </button>
                    ` : '<div class="nav-spacer"></div>'}
                </div>

                <!-- 3D Model Hero Section -->
                <div class="explorer-3d-section">
                    <div class="model-canvas-container" id="atom-3d-canvas">
                        <!-- Three.js will attach here -->
                    </div>

                    <!-- 3D Viewport Controls HUD -->
                    <div class="model-controls-hud">
                        <div class="hud-top-bar">
                            <div class="hud-view-modes">
                                <button class="btn-mode is-active" data-mode="bohr" title="Classic Gyroscopic Bohr Orbitals">Bohr Orbits</button>
                                <button class="btn-mode" data-mode="coplanar" title="Flat Coplanar Shells">Coplanar</button>
                                <button class="btn-mode" data-mode="cloud" title="Quantum Probability Cloud">Quantum Cloud</button>
                                <button class="btn-mode" data-mode="nucleus" title="Zoom to Nucleus Structure">Nucleus Zoom</button>
                            </div>
                            <div class="hud-action-buttons">
                                <button class="btn-hud-icon btn-autorotate is-active" id="btn-toggle-rotate" title="Toggle Auto-Rotation">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21.5 2v6h-6M2.5 22v-6h6M2 11.5a10 10 0 0 1 18.8-4.3M22 12.5a10 10 0 0 1-18.8 4.2"/></svg>
                                    <span class="hud-btn-text">Rotate</span>
                                </button>
                                <button class="btn-hud-icon" id="btn-reset-cam" title="Reset Camera View">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/></svg>
                                    <span class="hud-btn-text">Reset</span>
                                </button>
                                <button class="btn-hud-icon" id="btn-fullscreen-3d" title="Full Screen 3D Viewer">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg>
                                    <span class="hud-btn-text">Full</span>
                                </button>
                            </div>
                        </div>

                        <!-- Bottom Toggles & Speed Slider -->
                        <div class="hud-bottom-bar">
                            <div class="hud-toggles">
                                <label class="hud-switch">
                                    <input type="checkbox" id="toggle-nuc" checked>
                                    <span class="switch-slider"></span>
                                    <span class="switch-label">Nucleus</span>
                                </label>
                                <label class="hud-switch">
                                    <input type="checkbox" id="toggle-shells" checked>
                                    <span class="switch-slider"></span>
                                    <span class="switch-label">Shells</span>
                                </label>
                                <label class="hud-switch">
                                    <input type="checkbox" id="toggle-electrons" checked>
                                    <span class="switch-slider"></span>
                                    <span class="switch-label">Electrons</span>
                                </label>
                                <label class="hud-switch">
                                    <input type="checkbox" id="toggle-labels" checked>
                                    <span class="switch-slider"></span>
                                    <span class="switch-label">Labels</span>
                                </label>
                            </div>

                            <div class="hud-speed-ctrl">
                                <span class="speed-label">Speed:</span>
                                <input type="range" id="speed-slider" min="0" max="3" step="0.25" value="1">
                                <span class="speed-val" id="speed-display">1.0x</span>
                            </div>
                        </div>

                        <!-- Scientific Disclaimer Banner -->
                        <div class="model-disclaimer-tag">
                            <span class="disclaimer-icon">ℹ️</span>
                            <span>Educational Visual Representation: Electron orbits and nucleon sizes are scaled for conceptual visualization, not physical scale.</span>
                        </div>
                    </div>
                </div>

                <!-- Element Header Identity Card -->
                <div class="element-identity-card cat-${this.getCatSlug(el.category)}">
                    <div class="id-symbol-box">
                        <div class="id-atom-num">${el.number}</div>
                        <div class="id-symbol">${el.symbol}</div>
                        <div class="id-mass">${massFormatted} u</div>
                    </div>

                    <div class="id-details">
                        <div class="id-title-row">
                            <h1 class="id-element-name">${el.name}</h1>
                            ${isRadioactive ? '<span class="badge-radioactive">☢ RADIOACTIVE</span>' : '<span class="badge-stable">STABLE ISOTOPE</span>'}
                            <span class="badge-category cat-${this.getCatSlug(el.category)}">${el.category}</span>
                            <span class="badge-phase phase-${(el.stateAtSTP || 'solid').toLowerCase()}">${el.stateAtSTP || 'Solid'}</span>
                        </div>

                        <div class="id-summary-text">
                            ${el.summary || ''}
                        </div>

                        <!-- Educational: Why Is This Element Important? (Requirement 10) -->
                        <div class="explorer-importance-box">
                            <div class="importance-badge-title">
                                <span class="importance-icon">🌟</span>
                                <strong>Why Is ${el.name} Important?</strong>
                            </div>
                            <p class="importance-text">${el.importance || 'A foundational element in physical chemistry and materials science, playing key roles in terrestrial nature, chemical synthesis, and modern technology.'}</p>
                        </div>

                        <div class="id-chips-grid">
                            <div class="id-chip"><span class="chip-k">Period</span><span class="chip-v">${el.period}</span></div>
                            <div class="id-chip"><span class="chip-k">Group</span><span class="chip-v">${el.group || '—'}</span></div>
                            <div class="id-chip"><span class="chip-k">Block</span><span class="chip-v">${el.block}-block</span></div>
                            <div class="id-chip"><span class="chip-k">Valency</span><span class="chip-v">${el.valency || '—'}</span></div>
                            <div class="id-chip"><span class="chip-k">Oxidation States</span><span class="chip-v">${el.oxidationStates || '—'}</span></div>
                            <div class="id-chip config-chip"><span class="chip-k">Configuration</span><span class="chip-v">${configFormatted}</span></div>
                        </div>
                    </div>
                </div>

                <!-- Properties Navigation Tabs -->
                <div class="properties-section-container">
                    <div class="properties-tabs-nav" role="tablist">
                        <button class="prop-tab-btn ${this.activeTab === 'basic' ? 'is-active' : ''}" data-tab="basic" role="tab">
                            <span class="tab-icon">📋</span> Basic Properties
                        </button>
                        <button class="prop-tab-btn ${this.activeTab === 'physical' ? 'is-active' : ''}" data-tab="physical" role="tab">
                            <span class="tab-icon">🌡️</span> Physical Properties
                        </button>
                        <button class="prop-tab-btn ${this.activeTab === 'chemical' ? 'is-active' : ''}" data-tab="chemical" role="tab">
                            <span class="tab-icon">⚗️</span> Chemical Properties
                        </button>
                        <button class="prop-tab-btn ${this.activeTab === 'atomic' ? 'is-active' : ''}" data-tab="atomic" role="tab">
                            <span class="tab-icon">⚛️</span> Atomic Structure
                        </button>
                        <button class="prop-tab-btn ${this.activeTab === 'applications' ? 'is-active' : ''}" data-tab="applications" role="tab">
                            <span class="tab-icon">🏭</span> Real-World Applications
                        </button>
                        <button class="prop-tab-btn ${this.activeTab === 'market' ? 'is-active' : ''}" data-tab="market" role="tab">
                            <span class="tab-icon">📊</span> Current Market Value
                        </button>
                        <button class="prop-tab-btn ${this.activeTab === 'uses' ? 'is-active' : ''}" data-tab="uses" role="tab">
                            <span class="tab-icon">🚀</span> Occurrence & Sources
                        </button>
                        <button class="prop-tab-btn ${this.activeTab === 'safety' ? 'is-active' : ''}" data-tab="safety" role="tab">
                            <span class="tab-icon">🛡️</span> Safety & Hazards
                        </button>
                    </div>

                    <div class="properties-tab-content">
                        ${this.renderActiveTabContent(el)}
                    </div>
                </div>

                <!-- Prominent Market Value Card (Requirements 5, 6, 7) -->
                <div class="explorer-market-wrapper">
                    ${window.marketService ? window.marketService.renderMarketCard(el) : ''}
                </div>

                <!-- Real-World Applications Section (Requirements 9, 11) -->
                <div class="explorer-applications-section">
                    <div class="section-header-row">
                        <div class="sec-title-wrap">
                            <h2 class="section-title">🏭 Real-World Applications & Global Utility</h2>
                            <p class="section-subtitle">How ${el.name} is utilized across commercial industry, technology, and consumer life</p>
                        </div>
                        <button class="btn-open-full-applications" id="btn-jump-to-apps" data-number="${el.number}">
                            <span>View Full Applications Profile</span>
                            <span>➔</span>
                        </button>
                    </div>

                    <div class="apps-overview-box">
                        <div class="apps-overview-row">
                            <span class="apps-overview-label">💡 Why Is It Useful?</span>
                            <div class="apps-overview-val">${el.whyUseful || (el.applications && el.applications[0] && (el.applications[0].why || el.applications[0].description)) || 'Possesses unique elemental and chemical properties critical for specialized applications.'}</div>
                        </div>

                        <div class="apps-overview-row">
                            <span class="apps-overview-label">🔬 Key Property Making It Useful</span>
                            <div class="apps-overview-val">
                                <span class="used-in-tag" style="background: rgba(0, 240, 255, 0.15); border-color: var(--cyan-glow); color: var(--cyan-glow);">
                                    ${el.keyProperty || (el.applications && el.applications[0] && (el.applications[0].propertyUsed || el.applications[0].property)) || 'Electronic and thermal characteristics'}
                                </span>
                            </div>
                        </div>

                        <div class="apps-overview-row">
                            <span class="apps-overview-label">📦 Where Is It Used?</span>
                            <div class="apps-used-in-list">
                                ${(el.applications || []).map(a => `
                                    <span class="used-in-tag" title="${a.why || a.description}">
                                        ${a.category === 'Electronics & Technology' ? '💻' :
                                          a.category === 'Medicine & Healthcare' ? '🏥' :
                                          a.category === 'Construction' ? '🏗️' :
                                          a.category === 'Energy' ? '⚡' :
                                          a.category === 'Transportation' ? '🚗' :
                                          a.category === 'Aerospace' ? '🚀' :
                                          a.category === 'Agriculture' ? '🌾' :
                                          a.category === 'Manufacturing' ? '⚙️' :
                                          a.category === 'Chemical Industry' ? '⚗️' :
                                          a.category === 'Everyday Life' ? '☕' : '✦'} ${a.title}
                                    </span>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Section: "What Does It Look Like?" -->
                <div class="appearance-section-card">
                    <div class="section-header-row">
                        <div class="sec-title-wrap">
                            <h2 class="section-title">What does it look like?</h2>
                            <p class="section-subtitle">Real physical appearance in its natural, isolated, or standard physical state</p>
                        </div>
                        <span class="specimen-badge">Physical Specimen</span>
                    </div>

                    <div class="appearance-grid">
                        <div class="appearance-visual-box">
                            ${this.renderAppearanceMedia(el)}
                        </div>

                        <div class="appearance-info-box">
                            <div class="desc-callout">
                                <span class="desc-icon">👁️</span>
                                <p class="desc-text">${el.appearance || 'Lustrous solid element with characteristic metallic or nonmetallic sheen.'}</p>
                            </div>

                            <div class="specimen-specs-grid">
                                <div class="spec-item">
                                    <span class="spec-label">State at Room Temp</span>
                                    <span class="spec-val">${el.stateAtSTP || 'Solid'}</span>
                                </div>
                                <div class="spec-item">
                                    <span class="spec-label">Color / CPK Hex</span>
                                    <span class="spec-val color-val">
                                        <span class="color-dot" style="background-color: #${el.color || 'cccccc'};"></span>
                                        #${el.color || 'cccccc'}
                                    </span>
                                </div>
                                <div class="spec-item">
                                    <span class="spec-label">Crystal Structure</span>
                                    <span class="spec-val">${el.crystalStructure || 'Cubic'}</span>
                                </div>
                                <div class="spec-item">
                                    <span class="spec-label">Density (STP)</span>
                                    <span class="spec-val">${el.density ? el.density + ' g/cm³' : '—'}</span>
                                </div>
                                <div class="spec-item">
                                    <span class="spec-label">Melting Point</span>
                                    <span class="spec-val">${el.meltingPointC !== null ? `${el.meltingPointC} °C (${el.meltingPointK} K)` : '—'}</span>
                                </div>
                                <div class="spec-item">
                                    <span class="spec-label">Boiling Point</span>
                                    <span class="spec-val">${el.boilingPointC !== null ? `${el.boilingPointC} °C (${el.boilingPointK} K)` : '—'}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Section: Periodic Trends Mini Comparison -->
                <div class="trends-mini-card">
                    <div class="section-header-row">
                        <div class="sec-title-wrap">
                            <h2 class="section-title">Periodic Trends Comparison</h2>
                            <p class="section-subtitle">How ${el.name} compares with neighboring elements in Period ${el.period} and Group ${el.group || '—'}</p>
                        </div>
                    </div>
                    ${this.renderTrendsMiniBars(el)}
                </div>

                <!-- Educational Section: "Did You Know?" & Discovery History -->
                <div class="educational-facts-grid">
                    <div class="edu-card did-you-know-card">
                        <div class="edu-card-header">
                            <span class="edu-icon">💡</span>
                            <h3>Did You Know?</h3>
                        </div>
                        <ul class="facts-list">
                            ${(el.interestingFacts && el.interestingFacts.length > 0 ? el.interestingFacts : [
                                `Element ${el.number} (${el.name}) was classified by Dmitri Mendeleev and modern IUPAC standards.`,
                                `Its electron configuration features ${el.shells ? el.shells.length : 1} principal energy shells.`,
                                `Possesses an atomic mass of ${massFormatted} atomic mass units.`
                            ]).map(fact => `<li><span class="bullet">✦</span> ${fact}</li>`).join('')}
                        </ul>
                    </div>

                    <div class="edu-card history-card">
                        <div class="edu-card-header">
                            <span class="edu-icon">📜</span>
                            <h3>Discovery & Name Origin</h3>
                        </div>
                        <div class="history-content">
                            <div class="hist-row">
                                <span class="hist-label">Discovered By:</span>
                                <span class="hist-val">${el.discoveredBy || 'Known since antiquity'}</span>
                            </div>
                            ${el.namedBy ? `
                                <div class="hist-row">
                                    <span class="hist-label">Named By:</span>
                                    <span class="hist-val">${el.namedBy}</span>
                                </div>
                            ` : ''}
                            <div class="hist-row">
                                <span class="hist-label">Name Origin:</span>
                                <span class="hist-val">${el.nameOrigin || 'Derived from ancient classical or mineral terminology.'}</span>
                            </div>
                            <div class="hist-row">
                                <span class="hist-label">Natural Abundance:</span>
                                <span class="hist-val">${el.occurrence || 'Primordial natural element'}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        this.container.innerHTML = html;

        // Initialize 3D Atom Viewer
        this.setup3DViewer(el);

        // Attach event listeners
        this.attachListeners();
    }

    renderActiveTabContent(el) {
        const configFormatted = this.formatElectronConfig(el.electronConfigurationSemantic || el.electronConfiguration);
        const massFormatted = typeof el.atomicMass === 'number' ? el.atomicMass.toFixed(3) : el.atomicMass;

        switch (this.activeTab) {
            case 'basic':
                return `
                    <div class="prop-grid-2col">
                        <div class="prop-card">
                            <div class="prop-row"><span class="pk">Atomic Number</span><span class="pv">${el.number}</span></div>
                            <div class="prop-row"><span class="pk">Symbol</span><span class="pv">${el.symbol}</span></div>
                            <div class="prop-row"><span class="pk">Element Name</span><span class="pv">${el.name}</span></div>
                            <div class="prop-row"><span class="pk">Atomic Mass</span><span class="pv">${massFormatted} u</span></div>
                            <div class="prop-row"><span class="pk">Category</span><span class="pv">${el.category}</span></div>
                        </div>
                        <div class="prop-card">
                            <div class="prop-row"><span class="pk">Period</span><span class="pv">${el.period}</span></div>
                            <div class="prop-row"><span class="pk">Group</span><span class="pv">${el.group || '—'}</span></div>
                            <div class="prop-row"><span class="pk">Block</span><span class="pv">${el.block}-block</span></div>
                            <div class="prop-row"><span class="pk">Valency</span><span class="pv">${el.valency || '—'}</span></div>
                            <div class="prop-row"><span class="pk">Electron Configuration</span><span class="pv">${configFormatted}</span></div>
                        </div>
                    </div>
                `;

            case 'physical':
                return `
                    <div class="prop-grid-3col">
                        <div class="prop-card">
                            <h4 class="card-subtitle">State & Thermodynamics</h4>
                            <div class="prop-row"><span class="pk">Standard State</span><span class="pv">${el.stateAtSTP || 'Solid'}</span></div>
                            <div class="prop-row"><span class="pk">Melting Point</span><span class="pv">${el.meltingPointC !== null ? `${el.meltingPointC} °C (${el.meltingPointK} K)` : '—'}</span></div>
                            <div class="prop-row"><span class="pk">Boiling Point</span><span class="pv">${el.boilingPointC !== null ? `${el.boilingPointC} °C (${el.boilingPointK} K)` : '—'}</span></div>
                            <div class="prop-row"><span class="pk">Density</span><span class="pv">${el.density ? el.density + ' g/cm³' : '—'}</span></div>
                        </div>
                        <div class="prop-card">
                            <h4 class="card-subtitle">Radii & Structure</h4>
                            <div class="prop-row"><span class="pk">Atomic Radius</span><span class="pv">${el.atomicRadius ? el.atomicRadius + ' pm' : '—'}</span></div>
                            <div class="prop-row"><span class="pk">Covalent Radius</span><span class="pv">${el.covalentRadius ? el.covalentRadius + ' pm' : '—'}</span></div>
                            <div class="prop-row"><span class="pk">Van der Waals</span><span class="pv">${el.vanDerWaalsRadius ? el.vanDerWaalsRadius + ' pm' : '—'}</span></div>
                            <div class="prop-row"><span class="pk">Crystal Structure</span><span class="pv">${el.crystalStructure || 'Cubic'}</span></div>
                        </div>
                        <div class="prop-card">
                            <h4 class="card-subtitle">Transport & Optics</h4>
                            <div class="prop-row"><span class="pk">Thermal Conductivity</span><span class="pv">${el.thermalConductivity ? el.thermalConductivity + ' W/(m·K)' : '—'}</span></div>
                            <div class="prop-row"><span class="pk">Electrical Conductivity</span><span class="pv">${el.electricalConductivity ? el.electricalConductivity.toExponential(2) + ' S/m' : '—'}</span></div>
                            <div class="prop-row"><span class="pk">Appearance Color</span><span class="pv">#${el.color || 'cccccc'}</span></div>
                            <div class="prop-row"><span class="pk">Luster</span><span class="pv">${el.category.includes('metal') ? 'Metallic luster' : 'Nonmetallic'}</span></div>
                        </div>
                    </div>
                `;

            case 'chemical':
                return `
                    <div class="prop-grid-2col">
                        <div class="prop-card">
                            <h4 class="card-subtitle">Chemical Energetics</h4>
                            <div class="prop-row"><span class="pk">Electronegativity (Pauling)</span><span class="pv">${el.electronegativity !== null ? el.electronegativity : '—'}</span></div>
                            <div class="prop-row"><span class="pk">1st Ionization Energy</span><span class="pv">${el.firstIonizationEnergy ? el.firstIonizationEnergy + ' kJ/mol' : '—'}</span></div>
                            <div class="prop-row"><span class="pk">Electron Affinity</span><span class="pv">${el.electronAffinity ? el.electronAffinity + ' kJ/mol' : '—'}</span></div>
                            <div class="prop-row"><span class="pk">Common Oxidation States</span><span class="pv">${el.oxidationStates || '—'}</span></div>
                            <div class="prop-row"><span class="pk">Reactivity Profile</span><span class="pv">${el.reactivity || 'Typical for element group'}</span></div>
                        </div>
                        <div class="prop-card">
                            <h4 class="card-subtitle">Compounds & Behavior</h4>
                            <div class="prop-row compound-row"><span class="pk">Typical Compounds</span><span class="pv code-font">${el.typicalCompounds || '—'}</span></div>
                            <div class="prop-desc-block">
                                <span class="pk">Chemical Behavior:</span>
                                <p class="pv-desc">${el.chemicalBehavior || 'Exhibits standard bonding geometry and chemical characteristics associated with its periodic block and electronic valence configuration.'}</p>
                            </div>
                        </div>
                    </div>
                `;

            case 'atomic':
                const shells = el.shells || [el.number];
                const shellNames = ['K', 'L', 'M', 'N', 'O', 'P', 'Q'];
                return `
                    <div class="prop-grid-2col">
                        <div class="prop-card">
                            <h4 class="card-subtitle">Subatomic Particle Counts</h4>
                            <div class="particle-stats-row">
                                <div class="particle-stat-box proton-box">
                                    <span class="part-count">${el.protons}</span>
                                    <span class="part-name">Protons (p⁺)</span>
                                </div>
                                <div class="particle-stat-box neutron-box">
                                    <span class="part-count">${el.neutrons}</span>
                                    <span class="part-name">Neutrons (n⁰)</span>
                                </div>
                                <div class="particle-stat-box electron-box">
                                    <span class="part-count">${el.electrons}</span>
                                    <span class="part-name">Electrons (e⁻)</span>
                                </div>
                            </div>

                            <div class="prop-row"><span class="pk">Electron Configuration (Full)</span><span class="pv">${configFormatted}</span></div>
                            <div class="prop-row"><span class="pk">Valence Electrons</span><span class="pv">${shells[shells.length - 1]}</span></div>
                            <div class="prop-row"><span class="pk">Occupied Shells</span><span class="pv">${shells.length}</span></div>
                        </div>

                        <div class="prop-card">
                            <h4 class="card-subtitle">Electron Shell Distribution</h4>
                            <div class="shells-distribution-bars">
                                ${shells.map((count, idx) => {
                                    const maxCapacity = 2 * Math.pow(idx + 1, 2);
                                    const pct = Math.min(100, Math.round((count / maxCapacity) * 100));
                                    return `
                                        <div class="shell-bar-item">
                                            <div class="shell-bar-label">
                                                <span class="s-name">${shellNames[idx] || `Shell ${idx + 1}`} (n=${idx + 1})</span>
                                                <span class="s-val">${count} / ${maxCapacity} e⁻</span>
                                            </div>
                                            <div class="shell-progress-track">
                                                <div class="shell-progress-fill" style="width: ${pct}%;"></div>
                                            </div>
                                        </div>
                                    `;
                                }).join('')}
                            </div>
                        </div>
                    </div>
                `;

            case 'uses':
                return `
                    <div class="prop-grid-2col">
                        <div class="prop-card">
                            <h4 class="card-subtitle">Natural Occurrence & Origin</h4>
                            <div class="prop-row"><span class="pk">Occurrence</span><span class="pv">${el.occurrence}</span></div>
                            <div class="prop-desc-block">
                                <span class="pk">Important Minerals & Sources:</span>
                                <p class="pv-desc">${el.sources || 'Found in Earth crust minerals, marine brines, or produced synthetically in nuclear facilities.'}</p>
                            </div>
                            <div class="prop-desc-block">
                                <span class="pk">Biological Importance:</span>
                                <p class="pv-desc">${el.biologicalImportance || 'No essential physiological role known; non-critical for living cellular processes.'}</p>
                            </div>
                        </div>
                        <div class="prop-card">
                            <h4 class="card-subtitle">Industrial & Everyday Uses</h4>
                            <div class="prop-desc-block">
                                <span class="pk">Industrial Uses:</span>
                                <p class="pv-desc">${el.industrialUses || 'Widely used in specialized alloys, chemical catalysis, and technological manufacturing.'}</p>
                            </div>
                            <div class="prop-desc-block">
                                <span class="pk">Common Applications:</span>
                                <p class="pv-desc">${el.commonApplications || 'Consumer goods, electronics, infrastructure, or scientific laboratory applications.'}</p>
                            </div>
                        </div>
                    </div>
                `;

            case 'safety':
                const isRad = el.safety && el.safety.radioactive;
                return `
                    <div class="prop-grid-2col">
                        <div class="prop-card ${isRad ? 'hazard-critical-border' : ''}">
                            <h4 class="card-subtitle">Toxicity & Radiation Hazards</h4>
                            <div class="prop-row">
                                <span class="pk">Radioactivity Status</span>
                                <span class="pv">${isRad ? '<span class="status-rad">☢ Radioactive Isotope</span>' : '<span class="status-safe">✓ Stable (Non-radioactive)</span>'}</span>
                            </div>
                            <div class="prop-row"><span class="pk">Toxicity Rating</span><span class="pv">${el.safety ? el.safety.toxicity : 'Low toxicity'}</span></div>
                            <div class="hazard-tags-list">
                                ${el.safety && el.safety.hazards ? el.safety.hazards.map(h => `<span class="hazard-tag">${h}</span>`).join('') : '<span class="hazard-tag">Standard Lab Precautions</span>'}
                            </div>
                        </div>
                        <div class="prop-card">
                            <h4 class="card-subtitle">Handling & Storage Precautions</h4>
                            <div class="prop-desc-block">
                                <span class="pk">Safe Handling Guidelines:</span>
                                <p class="pv-desc">${el.safety ? el.safety.handling : 'Handle with standard chemistry personal protective equipment (safety goggles, lab coat, nitrile gloves).'}</p>
                            </div>
                            <div class="prop-desc-block">
                                <span class="pk">Regulatory Guidance:</span>
                                <p class="pv-desc">Consult standard Material Safety Data Sheets (MSDS / SDS) for comprehensive chemical exposure limits and emergency protocols.</p>
                            </div>
                        </div>
                    </div>
                `;

            case 'applications':
                const apps = el.applications || [];
                return `
                    <div class="explorer-apps-tab-content">
                        <div class="apps-tab-header-banner">
                            <div class="banner-title-row">
                                <h4>🏭 Real-World Applications & Uses for ${el.name}</h4>
                                <button class="btn-jump-full-apps" id="btn-tab-jump-apps" data-number="${el.number}">
                                    Open Full Applications Page ➔
                                </button>
                            </div>
                            <div class="why-useful-callout">
                                <strong>💡 Why is it useful?</strong>
                                <p>${el.whyUseful || (apps[0] && (apps[0].why || apps[0].description)) || 'Unique electronic configuration and physical properties grant this element special utility in engineering and industry.'}</p>
                            </div>
                            <div class="prop-used-callout">
                                <strong>🔬 Which property makes it useful?</strong>
                                <span class="key-prop-tag">${el.keyProperty || (apps[0] && (apps[0].propertyUsed || apps[0].property)) || 'Characteristic elemental properties'}</span>
                            </div>
                        </div>

                        <div class="apps-grid-cards">
                            ${apps.map(app => `
                                <div class="explorer-app-card">
                                    <div class="app-card-top">
                                        <span class="app-card-cat-badge">${app.category}</span>
                                        <h5>${app.title}</h5>
                                    </div>
                                    <p class="app-card-why">${app.why || app.description}</p>
                                    <div class="app-card-prop">
                                        <span class="prop-label">Key Property:</span>
                                        <span class="prop-pill">${app.propertyUsed || app.property}</span>
                                    </div>
                                    ${app.products && app.products.length > 0 ? `
                                        <div class="app-card-products">
                                            <span class="products-label">Common Products:</span>
                                            <div class="products-pills">
                                                ${app.products.map(p => `<span class="prod-pill">${p}</span>`).join('')}
                                            </div>
                                        </div>
                                    ` : ''}
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `;

            case 'market':
                if (window.marketService) {
                    return window.marketService.renderMarketCard(el);
                }
                return '<div class="market-loading">Market data service unavailable.</div>';

            default:
                return '';
        }
    }

    renderAppearanceMedia(el) {
        // High quality Wikimedia photo or simulated specimen render
        if (el.imageUrl) {
            return `
                <div class="specimen-img-wrapper">
                    <img src="${el.imageUrl}"
                         alt="Physical appearance of ${el.name}"
                         class="specimen-real-img"
                         loading="lazy"
                         onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                    <div class="specimen-simulated-render" style="display: none;">
                        ${this.generateSimulatedSpecimenSVG(el)}
                    </div>
                    ${el.imageAttribution ? `<div class="img-attrib" title="${el.imageAttribution}">Source: Wikimedia Commons</div>` : ''}
                </div>
            `;
        } else {
            return `
                <div class="specimen-simulated-render">
                    ${this.generateSimulatedSpecimenSVG(el)}
                </div>
            `;
        }
    }

    generateSimulatedSpecimenSVG(el) {
        const hex = el.color || 'cccccc';
        const phase = (el.stateAtSTP || 'solid').toLowerCase();
        const isGas = phase === 'gas';
        const isLiquid = phase === 'liquid';

        if (isGas) {
            return `
                <svg viewBox="0 0 200 200" class="specimen-svg">
                    <defs>
                        <radialGradient id="gasGrad-${el.number}" cx="50%" cy="50%" r="50%">
                            <stop offset="0%" stop-color="#${hex}" stop-opacity="0.9"/>
                            <stop offset="60%" stop-color="#${hex}" stop-opacity="0.3"/>
                            <stop offset="100%" stop-color="#${hex}" stop-opacity="0"/>
                        </radialGradient>
                    </defs>
                    <circle cx="100" cy="100" r="85" fill="url(#gasGrad-${el.number})" filter="blur(4px)" />
                    <circle cx="100" cy="100" r="45" fill="#${hex}" opacity="0.8" filter="blur(8px)" />
                    <text x="100" y="105" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="bold">${el.name} Vapor</text>
                </svg>
            `;
        } else if (isLiquid) {
            return `
                <svg viewBox="0 0 200 200" class="specimen-svg">
                    <defs>
                        <radialGradient id="liqGrad-${el.number}" cx="35%" cy="30%" r="65%">
                            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.9"/>
                            <stop offset="30%" stop-color="#${hex}" stop-opacity="0.95"/>
                            <stop offset="100%" stop-color="#111122" stop-opacity="1"/>
                        </radialGradient>
                    </defs>
                    <!-- Liquid droplet with specular highlight -->
                    <ellipse cx="100" cy="115" rx="75" ry="55" fill="url(#liqGrad-${el.number})" />
                    <ellipse cx="78" cy="95" rx="22" ry="12" fill="#ffffff" opacity="0.65" transform="rotate(-15, 78, 95)" />
                    <text x="100" y="185" text-anchor="middle" fill="#94a3b8" font-size="12">Liquid Bead</text>
                </svg>
            `;
        } else {
            return `
                <svg viewBox="0 0 200 200" class="specimen-svg">
                    <defs>
                        <radialGradient id="solidGrad-${el.number}" cx="35%" cy="30%" r="70%">
                            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.8"/>
                            <stop offset="35%" stop-color="#${hex}"/>
                            <stop offset="100%" stop-color="#0f172a"/>
                        </radialGradient>
                    </defs>
                    <!-- Metallic/Crystalline Specimen Nugget -->
                    <polygon points="100,25 160,60 175,130 115,175 40,145 30,75" fill="url(#solidGrad-${el.number})" stroke="rgba(255,255,255,0.2)" stroke-width="2"/>
                    <polygon points="100,25 160,60 115,105 55,75" fill="#ffffff" opacity="0.25"/>
                    <polygon points="115,105 175,130 115,175" fill="#000000" opacity="0.3"/>
                    <text x="100" y="195" text-anchor="middle" fill="#94a3b8" font-size="12">${el.crystalStructure || 'Solid Specimen'}</text>
                </svg>
            `;
        }
    }

    renderTrendsMiniBars(el) {
        // Compare atomic radius, electronegativity, ionization energy with neighbor elements
        const neighbors = this.elements.filter(e => {
            return (e.period === el.period && Math.abs(e.number - el.number) <= 2) ||
                   (e.group === el.group && Math.abs(e.period - el.period) <= 1);
        }).slice(0, 5);

        if (neighbors.length < 2) return '';

        return `
            <div class="trends-bars-grid">
                <div class="trend-bar-card">
                    <h4>Atomic Radius (pm)</h4>
                    <div class="mini-bar-list">
                        ${neighbors.map(n => {
                            const val = n.atomicRadius || 100;
                            const isCur = n.number === el.number;
                            const pct = Math.min(100, (val / 300) * 100);
                            return `
                                <div class="mini-bar-row ${isCur ? 'is-target' : ''}">
                                    <span class="m-sym">${n.symbol}</span>
                                    <div class="m-track"><div class="m-fill ${isCur ? 'target-fill' : ''}" style="width: ${pct}%;"></div></div>
                                    <span class="m-val">${val} pm</span>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>

                <div class="trend-bar-card">
                    <h4>Electronegativity (Pauling)</h4>
                    <div class="mini-bar-list">
                        ${neighbors.map(n => {
                            const val = n.electronegativity || 0;
                            const isCur = n.number === el.number;
                            const pct = Math.min(100, (val / 4.0) * 100);
                            return `
                                <div class="mini-bar-row ${isCur ? 'is-target' : ''}">
                                    <span class="m-sym">${n.symbol}</span>
                                    <div class="m-track"><div class="m-fill ${isCur ? 'target-fill' : ''}" style="width: ${pct}%;"></div></div>
                                    <span class="m-val">${val ? val : '—'}</span>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>

                <div class="trend-bar-card">
                    <h4>1st Ionization Energy (kJ/mol)</h4>
                    <div class="mini-bar-list">
                        ${neighbors.map(n => {
                            const val = n.firstIonizationEnergy || 500;
                            const isCur = n.number === el.number;
                            const pct = Math.min(100, (val / 2400) * 100);
                            return `
                                <div class="mini-bar-row ${isCur ? 'is-target' : ''}">
                                    <span class="m-sym">${n.symbol}</span>
                                    <div class="m-track"><div class="m-fill ${isCur ? 'target-fill' : ''}" style="width: ${pct}%;"></div></div>
                                    <span class="m-val">${val}</span>
                                </div>
                            `;
                        }).join('')}
                    </div>
                </div>
            </div>
        `;
    }

    setup3DViewer(el) {
        if (this.atomViewer) {
            this.atomViewer.destroy();
            this.atomViewer = null;
        }

        const canvasContainer = document.getElementById('atom-3d-canvas');
        if (!canvasContainer) return;

        this.atomViewer = new window.AtomViewer3D(canvasContainer, {
            autoRotate: true,
            autoRotateSpeed: 1.0,
            showNucleus: true,
            showShells: true,
            showElectrons: true,
            showLabels: true
        });

        this.atomViewer.setElement(el);
    }

    attachListeners() {
        // Nav prev/next buttons
        const navBtns = this.container.querySelectorAll('.btn-nav-element');
        navBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const num = parseInt(btn.getAttribute('data-number'), 10);
                if (typeof this.options.onSelectOtherElement === 'function') {
                    this.options.onSelectOtherElement(num);
                } else {
                    this.loadElement(num);
                }
            });
        });

        // 3D View mode buttons
        const modeBtns = this.container.querySelectorAll('.btn-mode');
        modeBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                modeBtns.forEach(b => b.classList.remove('is-active'));
                btn.classList.add('is-active');
                const mode = btn.getAttribute('data-mode');
                if (this.atomViewer) {
                    this.atomViewer.setViewMode(mode);
                }
            });
        });

        // Auto rotate button
        const btnRotate = document.getElementById('btn-toggle-rotate');
        if (btnRotate) {
            btnRotate.addEventListener('click', () => {
                if (this.atomViewer) {
                    const isRotating = this.atomViewer.toggleAutoRotate();
                    btnRotate.classList.toggle('is-active', isRotating);
                }
            });
        }

        // Reset camera
        const btnReset = document.getElementById('btn-reset-cam');
        if (btnReset) {
            btnReset.addEventListener('click', () => {
                if (this.atomViewer) this.atomViewer.resetCamera();
            });
        }

        // Fullscreen
        const btnFs = document.getElementById('btn-fullscreen-3d');
        if (btnFs) {
            btnFs.addEventListener('click', () => {
                if (this.atomViewer) this.atomViewer.toggleFullscreen();
            });
        }

        // Toggles
        const tNuc = document.getElementById('toggle-nuc');
        if (tNuc) tNuc.addEventListener('change', (e) => this.atomViewer && this.atomViewer.toggleNucleus(e.target.checked));

        const tShells = document.getElementById('toggle-shells');
        if (tShells) tShells.addEventListener('change', (e) => this.atomViewer && this.atomViewer.toggleShells(e.target.checked));

        const tElectrons = document.getElementById('toggle-electrons');
        if (tElectrons) tElectrons.addEventListener('change', (e) => this.atomViewer && this.atomViewer.toggleElectrons(e.target.checked));

        const tLabels = document.getElementById('toggle-labels');
        if (tLabels) tLabels.addEventListener('change', (e) => this.atomViewer && this.atomViewer.toggleLabels(e.target.checked));

        // Speed slider
        const speedSlider = document.getElementById('speed-slider');
        const speedDisplay = document.getElementById('speed-display');
        if (speedSlider) {
            speedSlider.addEventListener('input', (e) => {
                const val = parseFloat(e.target.value);
                if (speedDisplay) speedDisplay.textContent = val.toFixed(1) + 'x';
                if (this.atomViewer) this.atomViewer.setAnimationSpeed(val);
            });
        }

        // Property Tabs
        const tabBtns = this.container.querySelectorAll('.prop-tab-btn');
        const tabContent = this.container.querySelector('.properties-tab-content');
        tabBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                tabBtns.forEach(b => b.classList.remove('is-active'));
                btn.classList.add('is-active');
                this.activeTab = btn.getAttribute('data-tab');
                if (tabContent && this.currentElement) {
                    tabContent.innerHTML = this.renderActiveTabContent(this.currentElement);
                }
            });
        });

        // Navigation jumps to Full Applications Page & Element Market Dashboard
        this.container.addEventListener('click', (e) => {
            const btnApps = e.target.closest('#btn-jump-to-apps, #btn-tab-jump-apps, .btn-open-full-applications, .btn-jump-full-apps');
            if (btnApps) {
                e.preventDefault();
                const num = parseInt(btnApps.getAttribute('data-number'), 10) || (this.currentElement && this.currentElement.number);
                if (typeof this.options.onOpenApplications === 'function') {
                    this.options.onOpenApplications(num);
                } else if (window.switchAppView) {
                    window.switchAppView('applications', num);
                } else {
                    window.location.hash = 'applications';
                }
                return;
            }

            const btnMkt = e.target.closest('.btn-jump-to-market, #btn-tab-jump-market');
            if (btnMkt) {
                e.preventDefault();
                const num = parseInt(btnMkt.getAttribute('data-number'), 10) || (this.currentElement && this.currentElement.number);
                if (typeof this.options.onOpenMarket === 'function') {
                    this.options.onOpenMarket(num);
                } else if (window.switchAppView) {
                    window.switchAppView('market', num);
                } else {
                    window.location.hash = 'market';
                }
                return;
            }
        });
    }

    getCatSlug(cat) {
        if (!cat) return 'unknown';
        const c = cat.toLowerCase();
        if (c.includes('alkali metal')) return 'alkali';
        if (c.includes('alkaline earth')) return 'alkaline';
        if (c.includes('transition metal')) return 'transition';
        if (c.includes('post-transition')) return 'post-transition';
        if (c.includes('metalloid')) return 'metalloid';
        if (c.includes('halogen')) return 'halogen';
        if (c.includes('noble gas')) return 'noble';
        if (c.includes('lanthanide')) return 'lanthanide';
        if (c.includes('actinide')) return 'actinide';
        if (c.includes('nonmetal')) return 'nonmetal';
        return 'unknown';
    }
}

if (typeof window !== 'undefined') {
    window.ElementExplorer = ElementExplorer;
}
