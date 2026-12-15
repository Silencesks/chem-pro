/**
 * 3D Element Explorer - Periodic Trends Interactive Visualization
 * Interactive trend curve analysis across periods and groups with educational explanations
 */

class PeriodicTrends {
    constructor(containerId, options = {}) {
        this.container = typeof containerId === 'string' ? document.getElementById(containerId) : containerId;
        this.options = Object.assign({
            elements: [],
            onSelectElement: null
        }, options);

        this.elements = this.options.elements || [];
        this.currentProperty = 'atomicRadius';
        this.currentViewMode = 'periods'; // 'periods' or 'groups'
        this.selectedPeriod = 2; // Period 2 (Li to Ne)
        this.selectedGroup = 1;  // Group 1 (Alkali metals)

        this.trendDescriptions = {
            atomicRadius: {
                title: 'Atomic Radius',
                unit: 'pm (picometers)',
                summary: 'The distance from the center of the nucleus to the boundary of the surrounding electron cloud.',
                periodTrend: 'Decreases across a period (left to right) because increasing nuclear charge (more protons) pulls electrons closer while shielding remains nearly constant.',
                groupTrend: 'Increases down a group (top to bottom) because new electron shells (higher principal quantum number n) are added, increasing atomic size.'
            },
            firstIonizationEnergy: {
                title: 'First Ionization Energy',
                unit: 'kJ/mol',
                summary: 'The energy required to remove the most loosely bound electron from an isolated gaseous atom.',
                periodTrend: 'Increases across a period as effective nuclear charge increases and atomic radius decreases, holding valence electrons more tightly.',
                groupTrend: 'Decreases down a group as valence electrons are further from the nucleus and shielded by inner electron shells.'
            },
            electronegativity: {
                title: 'Electronegativity (Pauling Scale)',
                unit: 'dimensionless',
                summary: 'The chemical tendency of an atom to attract shared pairs of electrons in a covalent chemical bond.',
                periodTrend: 'Increases across a period towards Fluorine (3.98), as smaller atoms with high nuclear charge attract electrons strongly.',
                groupTrend: 'Decreases down a group due to increased atomic radius and distance between the bonding pair and the nucleus.'
            },
            electronAffinity: {
                title: 'Electron Affinity',
                unit: 'kJ/mol',
                summary: 'The amount of energy released when an electron is attached to a neutral atom in the gas phase to form an anion.',
                periodTrend: 'Generally becomes more exothermic (increases in magnitude) across a period, peaking at the halogens (Group 17).',
                groupTrend: 'Generally decreases down a group due to electron shielding and increasing atomic radius.'
            },
            density: {
                title: 'Density (STP)',
                unit: 'g/cm³',
                summary: 'Mass per unit volume of the element in its standard physical state.',
                periodTrend: 'Peaks near the center of transition metals (Group 8-10, such as Osmium and Iridium at ~22.6 g/cm³), where atoms are tightly packed.',
                groupTrend: 'Tends to increase down a group as atomic mass grows faster than atomic volume.'
            },
            meltingPointK: {
                title: 'Melting Point',
                unit: 'Kelvin (K)',
                summary: 'The temperature at which an element transitions from solid to liquid under standard atmospheric pressure.',
                periodTrend: 'Reaches a maximum in Group 14 (Carbon/Diamond melts above 3800 K) and Group 6 transition metals (Tungsten at 3695 K) due to strong covalent network and metallic bonding.',
                groupTrend: 'Decreases down Group 1 & 2 alkali/alkaline earth metals; increases down Group 17 halogens and Group 18 noble gases.'
            }
        };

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

    setProperty(propName) {
        this.currentProperty = propName;
        this.render();
    }

    render() {
        const trendInfo = this.trendDescriptions[this.currentProperty] || this.trendDescriptions.atomicRadius;

        // Filter elements for the chosen Period or Group
        let seriesElements = [];
        if (this.currentViewMode === 'periods') {
            seriesElements = this.elements.filter(e => e.period === this.selectedPeriod && e.group !== null)
                                          .sort((a, b) => a.number - b.number);
        } else {
            seriesElements = this.elements.filter(e => e.group === this.selectedGroup)
                                          .sort((a, b) => a.period - b.period);
        }

        let html = `
            <div class="trends-laboratory-wrapper">
                <!-- Header -->
                <div class="trends-header-row">
                    <div class="trends-title-block">
                        <h2 class="trends-main-title">Periodic Trends Visualizer</h2>
                        <p class="trends-subtitle">Analyze how fundamental atomic and chemical properties vary across the Periodic Table</p>
                    </div>

                    <!-- Property Selector -->
                    <div class="trends-prop-selector">
                        <label for="trend-prop-dropdown">Property:</label>
                        <select id="trend-prop-dropdown" class="trends-select">
                            <option value="atomicRadius" ${this.currentProperty === 'atomicRadius' ? 'selected' : ''}>Atomic Radius</option>
                            <option value="firstIonizationEnergy" ${this.currentProperty === 'firstIonizationEnergy' ? 'selected' : ''}>First Ionization Energy</option>
                            <option value="electronegativity" ${this.currentProperty === 'electronegativity' ? 'selected' : ''}>Electronegativity</option>
                            <option value="electronAffinity" ${this.currentProperty === 'electronAffinity' ? 'selected' : ''}>Electron Affinity</option>
                            <option value="density" ${this.currentProperty === 'density' ? 'selected' : ''}>Density</option>
                            <option value="meltingPointK" ${this.currentProperty === 'meltingPointK' ? 'selected' : ''}>Melting Point</option>
                        </select>
                    </div>
                </div>

                <!-- Mode & Series Switchers -->
                <div class="trends-controls-bar">
                    <div class="mode-toggles">
                        <button class="btn-trend-mode ${this.currentViewMode === 'periods' ? 'is-active' : ''}" data-mode="periods">
                            Compare Across Period (Horizontal)
                        </button>
                        <button class="btn-trend-mode ${this.currentViewMode === 'groups' ? 'is-active' : ''}" data-mode="groups">
                            Compare Down Group (Vertical)
                        </button>
                    </div>

                    <div class="series-pill-selector">
                        <span class="series-label">${this.currentViewMode === 'periods' ? 'Select Period:' : 'Select Group:'}</span>
                        <div class="pills-scroll">
                            ${this.renderSeriesPills()}
                        </div>
                    </div>
                </div>

                <!-- Interactive SVG Trend Chart -->
                <div class="trend-chart-card">
                    <div class="chart-header">
                        <h3 class="chart-title">
                            ${trendInfo.title}
                            <span class="chart-subtitle">(${this.currentViewMode === 'periods' ? `Period ${this.selectedPeriod}` : `Group ${this.selectedGroup}`}) • Unit: ${trendInfo.unit}</span>
                        </h3>
                    </div>

                    <div class="chart-render-area">
                        ${this.renderSVGChart(seriesElements, trendInfo)}
                    </div>
                </div>

                <!-- Scientific Explanation Cards -->
                <div class="trend-explanations-grid">
                    <div class="explain-card">
                        <div class="explain-icon">➡️</div>
                        <div class="explain-body">
                            <h4>Period Trend (Left to Right)</h4>
                            <p>${trendInfo.periodTrend}</p>
                        </div>
                    </div>

                    <div class="explain-card">
                        <div class="explain-icon">⬇️</div>
                        <div class="explain-body">
                            <h4>Group Trend (Top to Bottom)</h4>
                            <p>${trendInfo.groupTrend}</p>
                        </div>
                    </div>

                    <div class="explain-card full-width-explain">
                        <div class="explain-icon">🔬</div>
                        <div class="explain-body">
                            <h4>Physical Mechanism: ${trendInfo.title}</h4>
                            <p>${trendInfo.summary}</p>
                        </div>
                    </div>
                </div>
            </div>
        `;

        this.container.innerHTML = html;
        this.attachListeners();
    }

    renderSeriesPills() {
        if (this.currentViewMode === 'periods') {
            return [1, 2, 3, 4, 5, 6, 7].map(p => `
                <button class="pill-btn ${this.selectedPeriod === p ? 'is-active' : ''}" data-period="${p}">
                    Period ${p}
                </button>
            `).join('');
        } else {
            return [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18].map(g => `
                <button class="pill-btn ${this.selectedGroup === g ? 'is-active' : ''}" data-group="${g}">
                    Group ${g}
                </button>
            `).join('');
        }
    }

    renderSVGChart(elements, trendInfo) {
        if (!elements || elements.length === 0) {
            return '<div class="no-chart-data">No element data available for this selection.</div>';
        }

        const width = 800;
        const height = 320;
        const padX = 60;
        const padY = 40;
        const chartW = width - padX * 2;
        const chartH = height - padY * 2;

        const dataPoints = elements.map(e => ({
            element: e,
            val: e[this.currentProperty]
        })).filter(d => d.val !== null && d.val !== undefined && !isNaN(d.val));

        if (dataPoints.length === 0) {
            return '<div class="no-chart-data">No numerical values recorded for this property in this period/group.</div>';
        }

        const vals = dataPoints.map(d => d.val);
        const minVal = Math.min(...vals) * 0.85;
        const maxVal = Math.max(...vals) * 1.15;
        const valRange = maxVal - minVal || 1;

        // Compute SVG coordinates
        const points = dataPoints.map((d, i) => {
            const x = padX + (i / Math.max(1, dataPoints.length - 1)) * chartW;
            const y = height - padY - ((d.val - minVal) / valRange) * chartH;
            return { x, y, data: d };
        });

        // Path d string
        const pathD = points.reduce((acc, pt, i) => `${acc} ${i === 0 ? 'M' : 'L'} ${pt.x},${pt.y}`, '');
        const areaD = `${pathD} L ${points[points.length - 1].x},${height - padY} L ${points[0].x},${height - padY} Z`;

        return `
            <svg viewBox="0 0 ${width} ${height}" class="trend-svg-chart">
                <defs>
                    <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#00f0ff" stop-opacity="0.35"/>
                        <stop offset="100%" stop-color="#00f0ff" stop-opacity="0.0"/>
                    </linearGradient>
                    <linearGradient id="lineGradient" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stop-color="#38bdf8"/>
                        <stop offset="50%" stop-color="#818cf8"/>
                        <stop offset="100%" stop-color="#f43f5e"/>
                    </linearGradient>
                </defs>

                <!-- Horizontal grid lines -->
                <line x1="${padX}" y1="${padY}" x2="${width - padX}" y2="${padY}" stroke="rgba(255,255,255,0.08)" stroke-dasharray="4"/>
                <line x1="${padX}" y1="${padY + chartH / 2}" x2="${width - padX}" y2="${padY + chartH / 2}" stroke="rgba(255,255,255,0.08)" stroke-dasharray="4"/>
                <line x1="${padX}" y1="${height - padY}" x2="${width - padX}" y2="${height - padY}" stroke="rgba(255,255,255,0.2)"/>

                <!-- Y-Axis Labels -->
                <text x="${padX - 10}" y="${padY + 4}" fill="#94a3b8" font-size="11" text-anchor="end">${maxVal.toFixed(1)}</text>
                <text x="${padX - 10}" y="${padY + chartH / 2 + 4}" fill="#94a3b8" font-size="11" text-anchor="end">${((minVal + maxVal) / 2).toFixed(1)}</text>
                <text x="${padX - 10}" y="${height - padY + 4}" fill="#94a3b8" font-size="11" text-anchor="end">${minVal.toFixed(1)}</text>

                <!-- Area fill -->
                <path d="${areaD}" fill="url(#areaGradient)"/>

                <!-- Trend Line -->
                <path d="${pathD}" fill="none" stroke="url(#lineGradient)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>

                <!-- Data point nodes -->
                ${points.map(pt => `
                    <g class="chart-point-node" data-number="${pt.data.element.number}" style="cursor: pointer;">
                        <circle cx="${pt.x}" cy="${pt.y}" r="6" fill="#0f172a" stroke="#00f0ff" stroke-width="2.5" class="pt-outer-dot"/>
                        <circle cx="${pt.x}" cy="${pt.y}" r="3" fill="#ffffff" class="pt-inner-dot"/>
                        <text x="${pt.x}" y="${height - padY + 18}" fill="#e2e8f0" font-size="12" font-weight="bold" text-anchor="middle">${pt.data.element.symbol}</text>
                        <text x="${pt.x}" y="${pt.y - 12}" fill="#38bdf8" font-size="11" text-anchor="middle" font-weight="600">${pt.data.val}</text>
                    </g>
                `).join('')}
            </svg>
        `;
    }

    attachListeners() {
        // Property dropdown
        const propDropdown = document.getElementById('trend-prop-dropdown');
        if (propDropdown) {
            propDropdown.addEventListener('change', (e) => {
                this.currentProperty = e.target.value;
                this.render();
            });
        }

        // View mode buttons (Period vs Group)
        const modeBtns = this.container.querySelectorAll('.btn-trend-mode');
        modeBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                this.currentViewMode = btn.getAttribute('data-mode');
                this.render();
            });
        });

        // Pill buttons (Period 1-7 or Group 1-18)
        const pills = this.container.querySelectorAll('.pill-btn');
        pills.forEach(pill => {
            pill.addEventListener('click', () => {
                if (this.currentViewMode === 'periods') {
                    this.selectedPeriod = parseInt(pill.getAttribute('data-period'), 10);
                } else {
                    this.selectedGroup = parseInt(pill.getAttribute('data-group'), 10);
                }
                this.render();
            });
        });

        // Click on chart node to select element
        const pointNodes = this.container.querySelectorAll('.chart-point-node');
        pointNodes.forEach(node => {
            node.addEventListener('click', () => {
                const num = parseInt(node.getAttribute('data-number'), 10);
                if (typeof this.options.onSelectElement === 'function') {
                    const el = this.elements.find(e => e.number === num);
                    this.options.onSelectElement(el);
                }
            });
        });
    }
}

if (typeof window !== 'undefined') {
    window.PeriodicTrends = PeriodicTrends;
}
