/**
 * 3D Element Explorer - Interactive Periodic Table Component
 * Standard IUPAC 18-column periodic table with real-time temperature simulation & heatmaps
 */

class PeriodicTable {
    constructor(containerId, options = {}) {
        this.container = typeof containerId === 'string' ? document.getElementById(containerId) : containerId;
        this.options = Object.assign({
            onSelectElement: null,
            elements: []
        }, options);

        this.elements = this.options.elements || [];
        this.filteredCategory = 'all';
        this.filteredState = 'all';
        this.filteredOrigin = 'all';
        this.temperatureK = 298.15; // Room temperature (25°C)
        this.heatmapProperty = null; // null or property name
        this.selectedNumber = 6; // Carbon default

        this.init();
    }

    init() {
        if (!this.container) return;
        this.renderTable();
    }

    setElements(elements) {
        this.elements = elements;
        this.renderTable();
    }

    setSelected(elementNumber) {
        this.selectedNumber = elementNumber;
        const prev = this.container.querySelectorAll('.pt-cell.is-selected');
        prev.forEach(el => el.classList.remove('is-selected'));

        const current = this.container.querySelector(`.pt-cell[data-number="${elementNumber}"]`);
        if (current) {
            current.classList.add('is-selected');
        }
    }

    setCategoryFilter(category) {
        this.filteredCategory = category;
        this.applyFilters();
    }

    setStateFilter(state) {
        this.filteredState = state;
        this.applyFilters();
    }

    setOriginFilter(origin) {
        this.filteredOrigin = origin;
        this.applyFilters();
    }

    setTemperature(tempK) {
        this.temperatureK = tempK;
        this.updateTemperatureStates();
    }

    setHeatmapProperty(propName) {
        this.heatmapProperty = propName;
        this.applyHeatmap();
    }

    getStateAtTemp(el, tempK) {
        if (!el.meltingPointK && !el.boilingPointK) {
            return el.stateAtSTP || 'Solid';
        }
        if (el.meltingPointK && tempK < el.meltingPointK) {
            return 'Solid';
        }
        if (el.boilingPointK && tempK >= el.boilingPointK) {
            return 'Gas';
        }
        if (el.meltingPointK && tempK >= el.meltingPointK) {
            return 'Liquid';
        }
        return 'Solid';
    }

    getCategoryClass(category) {
        if (!category) return 'cat-unknown';
        const c = category.toLowerCase();
        if (c.includes('alkali metal')) return 'cat-alkali';
        if (c.includes('alkaline earth')) return 'cat-alkaline';
        if (c.includes('transition metal')) return 'cat-transition';
        if (c.includes('post-transition')) return 'cat-post-transition';
        if (c.includes('metalloid')) return 'cat-metalloid';
        if (c.includes('halogen')) return 'cat-halogen';
        if (c.includes('noble gas')) return 'cat-noble';
        if (c.includes('lanthanide')) return 'cat-lanthanide';
        if (c.includes('actinide')) return 'cat-actinide';
        if (c.includes('nonmetal')) return 'cat-nonmetal';
        return 'cat-unknown';
    }

    renderTable() {
        if (!this.elements || this.elements.length === 0) {
            this.container.innerHTML = '<div class="loading-spinner">Loading periodic table...</div>';
            return;
        }

        let html = '<div class="periodic-table-grid">';

        // 18 Group Headers (1 to 18)
        for (let g = 1; g <= 18; g++) {
            html += `<div class="pt-group-header" style="grid-column: ${g}; grid-row: 1;">${g}</div>`;
        }

        // 7 Period Headers (1 to 7)
        for (let p = 1; p <= 7; p++) {
            html += `<div class="pt-period-header" style="grid-column: 1; grid-row: ${p + 1};">${p}</div>`;
        }

        // Lanthanide & Actinide Placeholders in the main grid
        html += `<div class="pt-cell pt-placeholder cat-lanthanide" style="grid-column: 3; grid-row: 7;" title="Lanthanides 57-71">
            <span class="pt-range">57-71</span>
            <span class="pt-symbol">La-Lu</span>
            <span class="pt-name">Lanthanoids</span>
        </div>`;

        html += `<div class="pt-cell pt-placeholder cat-actinide" style="grid-column: 3; grid-row: 8;" title="Actinides 89-103">
            <span class="pt-range">89-103</span>
            <span class="pt-symbol">Ac-Lr</span>
            <span class="pt-name">Actinoids</span>
        </div>`;

        // Render each element tile
        this.elements.forEach(el => {
            let col = el.xpos;
            let row = el.ypos + 1; // +1 due to group header row

            // Position Lanthanides (57-71) in Row 9
            if (el.number >= 57 && el.number <= 71) {
                col = (el.number - 57) + 3;
                row = 9;
            }
            // Position Actinides (89-103) in Row 10
            else if (el.number >= 89 && el.number <= 103) {
                col = (el.number - 89) + 3;
                row = 10;
            }

            const catClass = this.getCategoryClass(el.category);
            const isSelected = el.number === this.selectedNumber ? 'is-selected' : '';
            const isRadioactive = el.safety && el.safety.radioactive ? 'is-radioactive' : '';
            const currentState = this.getStateAtTemp(el, this.temperatureK);

            const massFormatted = typeof el.atomicMass === 'number' ? el.atomicMass.toFixed(el.atomicMass > 100 ? 1 : 2) : el.atomicMass;

            html += `
                <div class="pt-cell ${catClass} ${isSelected} ${isRadioactive}"
                     data-number="${el.number}"
                     data-category="${el.category}"
                     data-state="${currentState}"
                     data-origin="${el.occurrence}"
                     data-radioactive="${el.safety && el.safety.radioactive ? 'true' : 'false'}"
                     style="grid-column: ${col}; grid-row: ${row};"
                     role="button"
                     tabindex="0"
                     aria-label="${el.name}, Atomic Number ${el.number}, ${el.category}">
                    <div class="pt-top-row">
                        <span class="pt-number">${el.number}</span>
                        ${el.safety && el.safety.radioactive ? '<span class="pt-rad-badge" title="Radioactive">☢</span>' : ''}
                    </div>
                    <span class="pt-symbol">${el.symbol}</span>
                    <span class="pt-name">${el.name}</span>
                    <span class="pt-mass">${massFormatted}</span>
                </div>
            `;
        });

        // Lanthanide & Actinide row labels on the left
        html += `<div class="pt-row-label cat-lanthanide-label" style="grid-column: 1 / span 2; grid-row: 9;">Lanthanides (57-71)</div>`;
        html += `<div class="pt-row-label cat-actinide-label" style="grid-column: 1 / span 2; grid-row: 10;">Actinides (89-103)</div>`;

        html += '</div>';

        this.container.innerHTML = html;
        this.attachEventListeners();
        this.applyFilters();
    }

    attachEventListeners() {
        const cells = this.container.querySelectorAll('.pt-cell[data-number]');
        cells.forEach(cell => {
            cell.addEventListener('click', () => {
                const num = parseInt(cell.getAttribute('data-number'), 10);
                this.setSelected(num);
                if (typeof this.options.onSelectElement === 'function') {
                    const el = this.elements.find(e => e.number === num);
                    this.options.onSelectElement(el);
                }
            });

            cell.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    cell.click();
                }
            });

            // Hover preview tooltip trigger
            cell.addEventListener('mouseenter', (e) => {
                const num = parseInt(cell.getAttribute('data-number'), 10);
                const el = this.elements.find(e => e.number === num);
                if (el && typeof this.options.onHoverElement === 'function') {
                    this.options.onHoverElement(el, e);
                }
            });

            cell.addEventListener('mouseleave', () => {
                if (typeof this.options.onLeaveElement === 'function') {
                    this.options.onLeaveElement();
                }
            });
        });
    }

    applyFilters() {
        const cells = this.container.querySelectorAll('.pt-cell[data-number]');
        cells.forEach(cell => {
            const cat = cell.getAttribute('data-category') || '';
            const state = cell.getAttribute('data-state') || '';
            const origin = cell.getAttribute('data-origin') || '';
            const radioactive = cell.getAttribute('data-radioactive') === 'true';

            let show = true;

            // Category Filter
            if (this.filteredCategory !== 'all') {
                if (this.filteredCategory === 'metals') {
                    show = cat.toLowerCase().includes('metal') && !cat.toLowerCase().includes('metalloid');
                } else if (this.filteredCategory === 'nonmetals') {
                    show = cat.toLowerCase().includes('nonmetal') || cat.toLowerCase().includes('noble') || cat.toLowerCase().includes('halogen');
                } else if (this.filteredCategory === 'radioactive') {
                    show = radioactive;
                } else {
                    show = cat.toLowerCase().includes(this.filteredCategory.toLowerCase());
                }
            }

            // State Filter
            if (show && this.filteredState !== 'all') {
                show = state.toLowerCase().includes(this.filteredState.toLowerCase());
            }

            // Origin Filter
            if (show && this.filteredOrigin !== 'all') {
                if (this.filteredOrigin === 'natural') {
                    show = origin.toLowerCase().includes('natural');
                } else if (this.filteredOrigin === 'synthetic') {
                    show = origin.toLowerCase().includes('synthetic');
                }
            }

            if (show) {
                cell.classList.remove('is-dimmed');
            } else {
                cell.classList.add('is-dimmed');
            }
        });
    }

    updateTemperatureStates() {
        const cells = this.container.querySelectorAll('.pt-cell[data-number]');
        cells.forEach(cell => {
            const num = parseInt(cell.getAttribute('data-number'), 10);
            const el = this.elements.find(e => e.number === num);
            if (el) {
                const state = this.getStateAtTemp(el, this.temperatureK);
                cell.setAttribute('data-state', state);

                // Add indicator class for phase
                cell.classList.remove('state-solid', 'state-liquid', 'state-gas');
                if (state.toLowerCase().includes('solid')) cell.classList.add('state-solid');
                else if (state.toLowerCase().includes('liquid')) cell.classList.add('state-liquid');
                else if (state.toLowerCase().includes('gas')) cell.classList.add('state-gas');
            }
        });
        this.applyFilters();
    }

    applyHeatmap() {
        const cells = this.container.querySelectorAll('.pt-cell[data-number]');

        if (!this.heatmapProperty) {
            cells.forEach(cell => {
                cell.style.removeProperty('--heatmap-bg');
                cell.classList.remove('has-heatmap');
            });
            return;
        }

        // Calculate min and max for this property across all elements
        let min = Infinity;
        let max = -Infinity;
        const validValues = [];

        this.elements.forEach(el => {
            let val = el[this.heatmapProperty];
            if (val !== null && val !== undefined && !isNaN(val)) {
                validValues.push(val);
                if (val < min) min = val;
                if (val > max) max = val;
            }
        });

        if (validValues.length === 0 || min === max) return;

        cells.forEach(cell => {
            const num = parseInt(cell.getAttribute('data-number'), 10);
            const el = this.elements.find(e => e.number === num);
            if (!el) return;

            const val = el[this.heatmapProperty];
            if (val === null || val === undefined || isNaN(val)) {
                cell.style.removeProperty('--heatmap-bg');
                cell.classList.remove('has-heatmap');
                return;
            }

            // Normalized ratio [0, 1]
            const ratio = Math.max(0, Math.min(1, (val - min) / (max - min)));

            // Color map: Deep Blue (0.0) -> Cyan (0.3) -> Emerald (0.6) -> Gold (0.85) -> Coral Red (1.0)
            const color = this.interpolateHeatmapColor(ratio);
            cell.style.setProperty('--heatmap-bg', color);
            cell.classList.add('has-heatmap');
        });
    }

    interpolateHeatmapColor(t) {
        // Multi-stop high-contrast scientific colormap
        // 0.0: #1e3a8a (Navy)
        // 0.25: #0284c7 (Sky Blue)
        // 0.5: #10b981 (Emerald)
        // 0.75: #f59e0b (Amber)
        // 1.0: #ef4444 (Crimson)
        const stops = [
            { pos: 0.0, r: 30, g: 58, b: 138 },
            { pos: 0.25, r: 2, g: 132, b: 199 },
            { pos: 0.5, r: 16, g: 185, b: 129 },
            { pos: 0.75, r: 245, g: 158, b: 11 },
            { pos: 1.0, r: 239, g: 68, b: 68 }
        ];

        let lower = stops[0];
        let upper = stops[stops.length - 1];

        for (let i = 0; i < stops.length - 1; i++) {
            if (t >= stops[i].pos && t <= stops[i + 1].pos) {
                lower = stops[i];
                upper = stops[i + 1];
                break;
            }
        }

        const range = upper.pos - lower.pos;
        const localT = range === 0 ? 0 : (t - lower.pos) / range;

        const r = Math.round(lower.r + (upper.r - lower.r) * localT);
        const g = Math.round(lower.g + (upper.g - lower.g) * localT);
        const b = Math.round(lower.b + (upper.b - lower.b) * localT);

        return `rgba(${r}, ${g}, ${b}, 0.88)`;
    }
}

if (typeof window !== 'undefined') {
    window.PeriodicTable = PeriodicTable;
}
