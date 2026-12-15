/**
 * 3D Element Explorer - Side-by-Side Element Comparison Tool
 * Multi-element comparator with synchronized dual 3D models and diff matrix
 */

class ElementComparator {
    constructor(containerId, options = {}) {
        this.container = typeof containerId === 'string' ? document.getElementById(containerId) : containerId;
        this.options = Object.assign({
            elements: [],
            onSelectElement: null
        }, options);

        this.elements = this.options.elements || [];
        this.selectedNumbers = [6, 14]; // Carbon and Silicon default
        this.viewers = [];

        this.init();
    }

    init() {
        if (!this.container) return;
        this.render();
    }

    setElements(elements) {
        this.elements = elements;
        this.render();
    }

    setComparedElements(numbers) {
        this.selectedNumbers = numbers.slice(0, 3);
        this.render();
    }

    render() {
        // Destroy existing 3D viewers
        this.cleanupViewers();

        const selectedEls = this.selectedNumbers.map(n => this.elements.find(e => e.number === n)).filter(Boolean);

        let html = `
            <div class="compare-wrapper">
                <!-- Header & Presets -->
                <div class="compare-header-row">
                    <div class="compare-title-block">
                        <h2 class="compare-title">Element Comparison Laboratory</h2>
                        <p class="compare-subtitle">Compare up to 3 elements side-by-side with synchronized 3D atomic structures & properties</p>
                    </div>

                    <!-- Comparison Presets -->
                    <div class="compare-presets-wrap">
                        <span class="preset-label">Quick Presets:</span>
                        <button class="btn-preset" data-elements="6,14">C vs Si</button>
                        <button class="btn-preset" data-elements="29,47,79">Coinage: Cu, Ag, Au</button>
                        <button class="btn-preset" data-elements="3,11,19">Alkali: Li, Na, K</button>
                        <button class="btn-preset" data-elements="9,17,35">Halogens: F, Cl, Br</button>
                        <button class="btn-preset" data-elements="8,16">O vs S</button>
                    </div>
                </div>

                <!-- Selectors Bar -->
                <div class="compare-selectors-grid cols-${selectedEls.length}">
                    ${selectedEls.map((el, idx) => `
                        <div class="compare-selector-card">
                            <div class="selector-header">
                                <span class="slot-badge">Element ${idx + 1}</span>
                                ${selectedEls.length > 2 ? `<button class="btn-remove-slot" data-index="${idx}" title="Remove element">✕</button>` : ''}
                            </div>
                            <div class="select-dropdown-wrap">
                                <select class="compare-dropdown" data-index="${idx}">
                                    ${this.elements.map(e => `
                                        <option value="${e.number}" ${e.number === el.number ? 'selected' : ''}>
                                            ${e.number}. ${e.name} (${e.symbol})
                                        </option>
                                    `).join('')}
                                </select>
                            </div>
                        </div>
                    `).join('')}

                    ${selectedEls.length < 3 ? `
                        <div class="add-element-slot">
                            <button class="btn-add-element-slot" id="btn-add-compare-slot">
                                <span class="plus-icon">+</span>
                                <span>Add 3rd Element</span>
                            </button>
                        </div>
                    ` : ''}
                </div>

                <!-- Dual/Triple 3D Atomic Model Viewers -->
                <div class="compare-3d-grid cols-${selectedEls.length}">
                    ${selectedEls.map((el, idx) => `
                        <div class="compare-3d-box">
                            <div class="box-tag">
                                <span class="box-sym cat-${this.getCatSlug(el.category)}">${el.symbol}</span>
                                <span class="box-name">${el.name} (Z=${el.number})</span>
                            </div>
                            <div class="compare-canvas-mount" id="compare-canvas-${idx}"></div>
                            <div class="compare-shells-tag">${(el.shells || []).join(' • ')} electrons</div>
                        </div>
                    `).join('')}
                </div>

                <!-- Comparison Matrix Table -->
                <div class="compare-matrix-card">
                    <h3 class="matrix-title">Property Differential Matrix</h3>
                    <div class="matrix-table-scroll">
                        <table class="compare-table">
                            <thead>
                                <tr>
                                    <th class="th-property">Property</th>
                                    ${selectedEls.map(el => `
                                        <th class="th-element cat-${this.getCatSlug(el.category)}">
                                            <div class="th-elem-head">
                                                <span class="th-sym">${el.symbol}</span>
                                                <span class="th-name">${el.name}</span>
                                                <span class="th-num">#${el.number}</span>
                                            </div>
                                        </th>
                                    `).join('')}
                                </tr>
                            </thead>
                            <tbody>
                                ${this.renderComparisonRows(selectedEls)}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        `;

        this.container.innerHTML = html;

        // Initialize 3D viewers for each compared element
        this.setupViewers(selectedEls);

        // Attach event listeners
        this.attachListeners(selectedEls);
    }

    renderComparisonRows(elements) {
        const rows = [
            { label: 'Category', getVal: e => e.category, type: 'text' },
            { label: 'Atomic Number', getVal: e => e.number, type: 'number' },
            { label: 'Atomic Mass', getVal: e => typeof e.atomicMass === 'number' ? e.atomicMass.toFixed(3) + ' u' : e.atomicMass, raw: e => e.atomicMass, type: 'number' },
            { label: 'Period / Group', getVal: e => `Period ${e.period}, Group ${e.group || '—'}`, type: 'text' },
            { label: 'Standard State', getVal: e => e.stateAtSTP || 'Solid', type: 'text' },
            { label: 'Atomic Radius', getVal: e => e.atomicRadius ? e.atomicRadius + ' pm' : '—', raw: e => e.atomicRadius, type: 'number' },
            { label: 'Covalent Radius', getVal: e => e.covalentRadius ? e.covalentRadius + ' pm' : '—', raw: e => e.covalentRadius, type: 'number' },
            { label: 'Electronegativity', getVal: e => e.electronegativity !== null ? e.electronegativity : '—', raw: e => e.electronegativity, type: 'number' },
            { label: '1st Ionization Energy', getVal: e => e.firstIonizationEnergy ? e.firstIonizationEnergy + ' kJ/mol' : '—', raw: e => e.firstIonizationEnergy, type: 'number' },
            { label: 'Density', getVal: e => e.density ? e.density + ' g/cm³' : '—', raw: e => e.density, type: 'number' },
            { label: 'Melting Point', getVal: e => e.meltingPointC !== null ? `${e.meltingPointC} °C` : '—', raw: e => e.meltingPointK, type: 'number' },
            { label: 'Boiling Point', getVal: e => e.boilingPointC !== null ? `${e.boilingPointC} °C` : '—', raw: e => e.boilingPointK, type: 'number' },
            { label: 'Valency', getVal: e => e.valency || '—', type: 'text' },
            { label: 'Oxidation States', getVal: e => e.oxidationStates || '—', type: 'text' },
            { label: 'Electron Configuration', getVal: e => e.electronConfigurationSemantic || e.electronConfiguration, type: 'code' },
            { label: 'Crystal Structure', getVal: e => e.crystalStructure || '—', type: 'text' },
            { label: 'Radioactivity', getVal: e => (e.safety && e.safety.radioactive) ? '☢ Radioactive' : 'Stable', type: 'text' }
        ];

        return rows.map(r => {
            const rawVals = elements.map(e => r.raw ? r.raw(e) : null);
            let maxVal = -Infinity;
            let minVal = Infinity;
            let hasNumericDiff = false;

            if (r.type === 'number' && rawVals.every(v => v !== null && v !== undefined && !isNaN(v))) {
                hasNumericDiff = true;
                rawVals.forEach(v => {
                    if (v > maxVal) maxVal = v;
                    if (v < minVal) minVal = v;
                });
            }

            return `
                <tr>
                    <td class="td-prop-name">${r.label}</td>
                    ${elements.map((e, idx) => {
                        const val = r.getVal(e);
                        const raw = rawVals[idx];
                        let diffBadge = '';

                        if (hasNumericDiff && maxVal !== minVal && raw !== null && raw !== undefined) {
                            if (raw === maxVal) diffBadge = '<span class="diff-badge is-highest">▲ Max</span>';
                            else if (raw === minVal) diffBadge = '<span class="diff-badge is-lowest">▼ Min</span>';
                        }

                        return `
                            <td class="td-prop-val ${r.type === 'code' ? 'code-cell' : ''}">
                                <div class="val-flex">
                                    <span class="v-text">${val}</span>
                                    ${diffBadge}
                                </div>
                            </td>
                        `;
                    }).join('')}
                </tr>
            `;
        }).join('');
    }

    setupViewers(elements) {
        elements.forEach((el, idx) => {
            const mount = document.getElementById(`compare-canvas-${idx}`);
            if (!mount) return;

            const viewer = new window.AtomViewer3D(mount, {
                autoRotate: true,
                autoRotateSpeed: 0.8,
                showLabels: false // keep compact for side-by-side
            });
            viewer.setElement(el);
            this.viewers.push(viewer);
        });
    }

    cleanupViewers() {
        this.viewers.forEach(v => {
            if (v && typeof v.destroy === 'function') {
                v.destroy();
            }
        });
        this.viewers = [];
    }

    attachListeners(elements) {
        // Dropdown changes
        const dropdowns = this.container.querySelectorAll('.compare-dropdown');
        dropdowns.forEach(dd => {
            dd.addEventListener('change', (e) => {
                const idx = parseInt(dd.getAttribute('data-index'), 10);
                const newNum = parseInt(e.target.value, 10);
                this.selectedNumbers[idx] = newNum;
                this.render();
            });
        });

        // Add 3rd slot button
        const btnAdd = document.getElementById('btn-add-compare-slot');
        if (btnAdd) {
            btnAdd.addEventListener('click', () => {
                const available = [26, 79, 11, 8, 17, 80].find(n => !this.selectedNumbers.includes(n)) || 1;
                this.selectedNumbers.push(available);
                this.render();
            });
        }

        // Remove slot buttons
        const removeBtns = this.container.querySelectorAll('.btn-remove-slot');
        removeBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = parseInt(btn.getAttribute('data-index'), 10);
                this.selectedNumbers.splice(idx, 1);
                this.render();
            });
        });

        // Preset buttons
        const presetBtns = this.container.querySelectorAll('.btn-preset');
        presetBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const nums = btn.getAttribute('data-elements').split(',').map(n => parseInt(n.trim(), 10));
                this.selectedNumbers = nums;
                this.render();
            });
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
    window.ElementComparator = ElementComparator;
}
