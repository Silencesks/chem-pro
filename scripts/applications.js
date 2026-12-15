/**
 * 3D Element Explorer - Element Applications View Controller
 * Interactive real-world application explorer, category filtering, visual flow diagrams, and educational profiles.
 */

class ElementApplications {
    constructor(containerId, options = {}) {
        this.container = typeof containerId === 'string' ? document.getElementById(containerId) : containerId;
        this.options = Object.assign({
            elements: [],
            onSelectElement: null,
            onExploreIn3D: null
        }, options);

        this.elements = this.options.elements || [];
        this.currentElementNumber = 29; // Copper default
        this.activeCategoryFilter = 'all'; // 'all' or one of the 12 categories
        this.activeBrowseCategory = null; // null or category string for category browsing mode
        this.activeFlowIndex = 0;

        this.categories = [
            { id: "Electronics & Technology", icon: "💻", label: "Electronics & Technology" },
            { id: "Medicine & Healthcare", icon: "🏥", label: "Medicine & Healthcare" },
            { id: "Construction", icon: "🏗️", label: "Construction" },
            { id: "Energy", icon: "⚡", label: "Energy" },
            { id: "Transportation", icon: "🚗", label: "Transportation" },
            { id: "Aerospace", icon: "🚀", label: "Aerospace" },
            { id: "Agriculture", icon: "🌾", label: "Agriculture" },
            { id: "Manufacturing", icon: "⚙️", label: "Manufacturing" },
            { id: "Chemical Industry", icon: "⚗️", label: "Chemical Industry" },
            { id: "Scientific Research", icon: "🔬", label: "Scientific Research" },
            { id: "Everyday Life", icon: "☕", label: "Everyday Life" },
            { id: "Environmental Applications", icon: "🌱", label: "Environmental Applications" }
        ];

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

    loadElement(number) {
        this.currentElementNumber = parseInt(number, 10);
        this.activeCategoryFilter = 'all';
        this.activeFlowIndex = 0;
        this.render();
    }

    render() {
        if (!this.elements || this.elements.length === 0) {
            this.container.innerHTML = '<div class="loading-spinner">Loading Applications...</div>';
            return;
        }

        const el = this.elements.find(e => e.number === this.currentElementNumber) || this.elements[28] || this.elements[0];
        const applications = el.applications || [];
        const filteredApps = this.activeCategoryFilter === 'all'
            ? applications
            : applications.filter(a => a.category.toLowerCase() === this.activeCategoryFilter.toLowerCase());

        // Group applications by domain (Requirement 2: Industrial, Technology, Construction, Everyday Life, etc.)
        const grouped = {};
        applications.forEach(app => {
            const domain = app.domain || 'General Applications';
            if (!grouped[domain]) grouped[domain] = [];
            grouped[domain].push(app);
        });

        // Current flow step data
        const currentAppForFlow = applications[this.activeFlowIndex] || applications[0] || {};
        const flow = {
            element: `${el.name} (${el.symbol})`,
            property: currentAppForFlow.property || (el.applicationFlow && el.applicationFlow.property) || "Characteristic physical/chemical properties",
            application: currentAppForFlow.title || (el.applicationFlow && el.applicationFlow.application) || "Industrial and technological applications",
            product: currentAppForFlow.products && currentAppForFlow.products.length > 0
                ? currentAppForFlow.products.join(', ')
                : ((el.applicationFlow && el.applicationFlow.product) || "Commercial and scientific products")
        };

        let html = `
            <div class="applications-page-container">
                <!-- Page Hero Header (Requirement 2) -->
                <div class="apps-hero-banner">
                    <div class="apps-hero-content">
                        <div class="apps-hero-badge">
                            <span>🏭</span>
                            <span>Real-World Chemistry & Global Utility</span>
                        </div>
                        <h1 class="apps-hero-title">Where Are Elements Used?</h1>
                        <p class="apps-hero-subtitle">
                            Discover how the elements around us are used in technology, medicine, industry, energy, agriculture and everyday life.
                        </p>
                    </div>

                    <!-- Search Bar & All 118 Elements Selector -->
                    <div class="apps-search-bar-wrap">
                        <div class="apps-search-controls-row">
                            <div class="apps-search-box">
                                <span class="apps-search-icon">🔍</span>
                                <input type="text"
                                       id="apps-element-search-input"
                                       class="apps-search-input"
                                       placeholder="Search element by name, symbol or atomic number (e.g. Copper, Cu, 29)..."
                                       autocomplete="off"
                                       aria-label="Search element by name, symbol or atomic number">
                            </div>
                            <div class="apps-all-elements-wrap">
                                <select id="apps-all-elements-select" class="apps-all-elements-select" aria-label="Select any of the 118 elements">
                                    <option value="" disabled>-- Choose Any Element (1 - 118) --</option>
                                    ${this.elements.map(e => `
                                        <option value="${e.number}" ${e.number === el.number ? 'selected' : ''}>
                                            ${e.number}. ${e.name} (${e.symbol})
                                        </option>
                                    `).join('')}
                                </select>
                            </div>
                        </div>
                        <div class="apps-search-dropdown" id="apps-search-dropdown" style="display: none;"></div>

                        <!-- Quick Popular Element Selector Pills -->
                        <div class="apps-quick-picker">
                            <span class="quick-picker-label">Featured elements:</span>
                            <div class="quick-picker-scroll">
                                ${[
                                    { num: 29, label: "Copper (Cu)" },
                                    { num: 14, label: "Silicon (Si)" },
                                    { num: 26, label: "Iron (Fe)" },
                                    { num: 3, label: "Lithium (Li)" },
                                    { num: 79, label: "Gold (Au)" },
                                    { num: 13, label: "Aluminium (Al)" },
                                    { num: 22, label: "Titanium (Ti)" },
                                    { num: 6, label: "Carbon (C)" },
                                    { num: 92, label: "Uranium (U)" },
                                    { num: 8, label: "Oxygen (O)" }
                                ].map(p => `
                                    <button class="pill-element-select ${p.num === el.number ? 'is-active' : ''}" data-number="${p.num}">
                                        ${p.label}
                                    </button>
                                `).join('')}
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Selected Element Profile Header (Requirement 2) -->
                <div class="apps-element-profile-card cat-${this.getCatSlug(el.category)}">
                    <div class="profile-top-row">
                        <div class="profile-id-cluster">
                            <div class="profile-sym-box cat-${this.getCatSlug(el.category)}">
                                <span class="profile-z">${el.number}</span>
                                <span class="profile-sym">${el.symbol}</span>
                            </div>
                            <div class="profile-title-block">
                                <div class="profile-headline">
                                    <h2 class="profile-name">${el.name.toUpperCase()} (${el.symbol})</h2>
                                    <span class="profile-cat-badge cat-${this.getCatSlug(el.category)}">${el.category}</span>
                                    <span class="profile-phase-badge">${el.stateAtSTP || 'Solid'}</span>
                                </div>
                                <div class="profile-subline">
                                    <span>Period ${el.period}</span> •
                                    <span>Group ${el.group || '—'}</span> •
                                    <span>Atomic Mass: ${typeof el.atomicMass === 'number' ? el.atomicMass.toFixed(2) : el.atomicMass} u</span>
                                </div>
                            </div>
                        </div>

                        <div class="profile-actions">
                            <button class="btn-goto-3d" id="btn-apps-explore-3d" data-number="${el.number}">
                                <span>🔬 Explore 3D Atom</span> ➔
                            </button>
                        </div>
                    </div>

                    <!-- "Why Is This Element Important?" (Requirement 10) -->
                    <div class="profile-importance-banner">
                        <div class="imp-icon-wrap">
                            <span class="imp-icon">💡</span>
                        </div>
                        <div class="imp-content">
                            <div class="imp-heading">Why Is This Element Important?</div>
                            <p class="imp-text">${this.escapeHtml(el.importance || el.summary)}</p>
                        </div>
                    </div>

                    <!-- "Why Is This Element Useful?" (Requirement 2 & 9) -->
                    <div class="profile-why-useful-banner">
                        <div class="useful-icon-wrap">
                            <span class="useful-icon">✨</span>
                        </div>
                        <div class="useful-content">
                            <div class="useful-heading">Why Is ${el.name} Useful in the Real World?</div>
                            <p class="useful-text">${this.escapeHtml(el.whyUseful)}</p>
                        </div>
                    </div>
                </div>

                <!-- Requirement 11: Interactive Element Application Flow Visualization -->
                <div class="apps-flow-section">
                    <div class="apps-section-header">
                        <div class="sec-title-cluster">
                            <h3 class="apps-section-title">
                                <span>🔄</span> Element Application Flow
                            </h3>
                            <p class="apps-section-desc">
                                Interactive pipeline demonstrating how ${el.name}'s fundamental scientific properties directly translate into finished commercial products.
                            </p>
                        </div>

                        <!-- Stepper controls if multiple applications exist -->
                        ${applications.length > 1 ? `
                            <div class="flow-selector-pills">
                                <span class="flow-pills-label">View Application Pipeline:</span>
                                ${applications.map((app, idx) => `
                                    <button class="btn-flow-select ${idx === this.activeFlowIndex ? 'is-active' : ''}" data-index="${idx}">
                                        ${idx + 1}. ${app.title.split(' ')[0]}
                                    </button>
                                `).join('')}
                            </div>
                        ` : ''}
                    </div>

                    <div class="flow-pipeline-container">
                        <div class="flow-node flow-node-element cat-${this.getCatSlug(el.category)}">
                            <div class="node-step-tag">STEP 1 • ELEMENT</div>
                            <div class="node-main-val">${flow.element}</div>
                            <div class="node-sub-val">${el.category}</div>
                        </div>

                        <div class="flow-arrow-wrap">
                            <span class="flow-arrow-symbol">➔</span>
                            <span class="flow-arrow-label">determines</span>
                        </div>

                        <div class="flow-node flow-node-property">
                            <div class="node-step-tag">STEP 2 • IMPORTANT PROPERTY</div>
                            <div class="node-main-val">${this.escapeHtml(flow.property)}</div>
                            <div class="node-sub-val">Scientific driver</div>
                        </div>

                        <div class="flow-arrow-wrap">
                            <span class="flow-arrow-symbol">➔</span>
                            <span class="flow-arrow-label">enables</span>
                        </div>

                        <div class="flow-node flow-node-application">
                            <div class="node-step-tag">STEP 3 • APPLICATION</div>
                            <div class="node-main-val">${this.escapeHtml(flow.application)}</div>
                            <div class="node-sub-val">${currentAppForFlow.category || 'Technology'}</div>
                        </div>

                        <div class="flow-arrow-wrap">
                            <span class="flow-arrow-symbol">➔</span>
                            <span class="flow-arrow-label">produces</span>
                        </div>

                        <div class="flow-node flow-node-product">
                            <div class="node-step-tag">STEP 4 • REAL-WORLD PRODUCT</div>
                            <div class="node-main-val">${this.escapeHtml(flow.product)}</div>
                            <div class="node-sub-val">Commercial & industrial items</div>
                        </div>
                    </div>
                </div>

                <!-- Requirement 3: Category Filter Toolbar -->
                <div class="apps-categories-toolbar">
                    <div class="cat-toolbar-header">
                        <span class="cat-toolbar-title">Filter Applications by Category:</span>
                        <span class="cat-toolbar-count">Showing ${filteredApps.length} of ${applications.length} applications</span>
                    </div>

                    <div class="apps-category-chips-row">
                        <button class="app-cat-btn ${this.activeCategoryFilter === 'all' ? 'is-active' : ''}" data-category="all">
                            <span>✨ All Categories</span>
                            <span class="cat-badge-count">${applications.length}</span>
                        </button>
                        ${this.categories.map(cat => {
                            const count = applications.filter(a => a.category.toLowerCase() === cat.id.toLowerCase()).length;
                            return `
                                <button class="app-cat-btn ${this.activeCategoryFilter.toLowerCase() === cat.id.toLowerCase() ? 'is-active' : ''}"
                                        data-category="${cat.id}">
                                    <span>${cat.icon} ${cat.label}</span>
                                    <span class="cat-badge-count ${count > 0 ? 'has-items' : 'zero-items'}">${count}</span>
                                </button>
                            `;
                        }).join('')}
                    </div>
                </div>

                <!-- Requirement 4: Visual Application Cards Grid -->
                <div class="apps-cards-section">
                    <h3 class="apps-section-title">
                        <span>📋</span> Application Profiles & Property Rationale
                    </h3>

                    ${filteredApps.length === 0 ? `
                        <div class="apps-empty-category-notice">
                            <div class="empty-icon">🔍</div>
                            <p>No applications listed under "<strong>${this.escapeHtml(this.activeCategoryFilter)}</strong>" for ${el.name}.</p>
                            <button class="btn-reset-cat" id="btn-reset-category">Show All Categories</button>
                        </div>
                    ` : `
                        <div class="visual-application-cards-grid">
                            ${filteredApps.map(app => this.renderApplicationCard(app, el)).join('')}
                        </div>
                    `}
                </div>

                <!-- Requirement 2: Grouped Industry & Domain Summary -->
                <div class="apps-domain-group-section">
                    <div class="apps-section-header">
                        <h3 class="apps-section-title">
                            <span>🏢</span> Applications Grouped by Domain
                        </h3>
                        <p class="apps-section-desc">
                            High-level overview of where ${el.name} is utilized across primary industrial and societal sectors.
                        </p>
                    </div>

                    <div class="apps-domains-grid">
                        ${Object.keys(grouped).map(domainName => `
                            <div class="domain-card">
                                <div class="domain-card-header">
                                    <span class="domain-icon">${this.getDomainIcon(domainName)}</span>
                                    <h4 class="domain-title">${domainName}</h4>
                                </div>
                                <ul class="domain-items-list">
                                    ${grouped[domainName].map(app => `
                                        <li class="domain-list-item">
                                            <span class="item-bullet">✦</span>
                                            <div class="item-info">
                                                <strong>${app.title}</strong>
                                                <small>${app.products && app.products.length > 0 ? app.products.slice(0, 3).join(', ') : app.property}</small>
                                            </div>
                                        </li>
                                    `).join('')}
                                </ul>
                            </div>
                        `).join('')}
                    </div>
                </div>

                <!-- Educational Cross-Link Bar -->
                <div class="apps-footer-banner">
                    <div class="footer-banner-text">
                        <h4>Explore the Atomic Science Behind ${el.name}</h4>
                        <p>Analyze its 3D electron orbital structure, Bohr shells, thermodynamic properties, and current market commodity value.</p>
                    </div>
                    <div class="footer-banner-actions">
                        <button class="btn-primary-glow btn-footer-explore" data-number="${el.number}">
                            Explore ${el.name} in 3D ➔
                        </button>
                    </div>
                </div>
            </div>
        `;

        this.container.innerHTML = html;
        this.attachEventListeners();
    }

    renderApplicationCard(app, el) {
        return `
            <div class="visual-app-card">
                <div class="app-card-head">
                    <div class="app-card-badge-row">
                        <span class="app-category-badge">
                            ${this.getCategoryIcon(app.category)} ${this.escapeHtml(app.category)}
                        </span>
                        <span class="app-domain-pill">${this.escapeHtml(app.domain || 'Application')}</span>
                    </div>
                    <h4 class="app-card-title">${this.escapeHtml(app.title)}</h4>
                </div>

                <div class="app-card-body">
                    <!-- Why Section (Requirement 4) -->
                    <div class="app-card-block block-why">
                        <div class="block-label">
                            <span class="label-icon">❓</span> Why is ${el.name} used?
                        </div>
                        <p class="block-text">${this.escapeHtml(app.why)}</p>
                    </div>

                    <!-- Important Property (Requirement 4) -->
                    <div class="app-card-block block-property">
                        <div class="block-label">
                            <span class="label-icon">⚙️</span> Important Property:
                        </div>
                        <div class="property-highlight-pill">
                            ${this.escapeHtml(app.property)}
                        </div>
                    </div>

                    <!-- Real-World Products (Requirement 4) -->
                    ${app.products && app.products.length > 0 ? `
                        <div class="app-card-block block-products">
                            <div class="block-label">
                                <span class="label-icon">📦</span> Real-World Products:
                            </div>
                            <div class="products-tags-row">
                                ${app.products.map(prod => `
                                    <span class="product-tag">${this.escapeHtml(prod)}</span>
                                `).join('')}
                            </div>
                        </div>
                    ` : ''}
                </div>
            </div>
        `;
    }

    attachEventListeners() {
        // All 118 Elements Selector Dropdown
        const allSelect = this.container.querySelector('#apps-all-elements-select');
        if (allSelect) {
            allSelect.addEventListener('change', (e) => {
                const num = parseInt(e.target.value, 10);
                if (num) this.loadElement(num);
            });
        }

        // Element Quick Picker Pills
        const pills = this.container.querySelectorAll('.pill-element-select');
        pills.forEach(p => {
            p.addEventListener('click', () => {
                const num = parseInt(p.getAttribute('data-number'), 10);
                this.loadElement(num);
            });
        });

        // Category Filter Buttons
        const catBtns = this.container.querySelectorAll('.app-cat-btn');
        catBtns.forEach(b => {
            b.addEventListener('click', () => {
                const cat = b.getAttribute('data-category');
                this.activeCategoryFilter = cat;
                this.render();
            });
        });

        // Reset Category Button (on empty filter)
        const btnResetCat = this.container.querySelector('#btn-reset-category');
        if (btnResetCat) {
            btnResetCat.addEventListener('click', () => {
                this.activeCategoryFilter = 'all';
                this.render();
            });
        }

        // Flow Stepper Pills
        const flowBtns = this.container.querySelectorAll('.btn-flow-select');
        flowBtns.forEach(b => {
            b.addEventListener('click', () => {
                const idx = parseInt(b.getAttribute('data-index'), 10);
                this.activeFlowIndex = idx;
                this.render();
            });
        });

        // Explore in 3D Action Buttons
        const btn3D = this.container.querySelector('#btn-apps-explore-3d');
        if (btn3D) {
            btn3D.addEventListener('click', () => {
                const num = parseInt(btn3D.getAttribute('data-number'), 10);
                if (typeof this.options.onExploreIn3D === 'function') {
                    this.options.onExploreIn3D(num);
                }
            });
        }

        const btnFooter = this.container.querySelector('.btn-footer-explore');
        if (btnFooter) {
            btnFooter.addEventListener('click', () => {
                const num = parseInt(btnFooter.getAttribute('data-number'), 10);
                if (typeof this.options.onExploreIn3D === 'function') {
                    this.options.onExploreIn3D(num);
                }
            });
        }

        // Autocomplete Search Bar inside Applications page
        this.setupApplicationsSearch();
    }

    setupApplicationsSearch() {
        const input = this.container.querySelector('#apps-element-search-input');
        const dropdown = this.container.querySelector('#apps-search-dropdown');
        if (!input || !dropdown) return;

        input.addEventListener('input', (e) => {
            const query = e.target.value.trim().toLowerCase();
            if (!query) {
                dropdown.style.display = 'none';
                dropdown.innerHTML = '';
                return;
            }

            const matches = this.elements.filter(el => {
                const numStr = el.number.toString();
                const nameStr = el.name.toLowerCase();
                const symStr = el.symbol.toLowerCase();
                return numStr === query ||
                       symStr === query ||
                       nameStr.startsWith(query) ||
                       symStr.startsWith(query) ||
                       nameStr.includes(query);
            }).sort((a, b) => {
                const qNum = parseInt(query, 10);
                if (a.number === qNum) return -1;
                if (b.number === qNum) return 1;
                if (a.symbol.toLowerCase() === query) return -1;
                if (b.symbol.toLowerCase() === query) return 1;
                return a.number - b.number;
            }).slice(0, 6);

            if (matches.length === 0) {
                dropdown.innerHTML = `<div class="apps-search-empty">No element found for "${this.escapeHtml(query)}"</div>`;
                dropdown.style.display = 'block';
                return;
            }

            dropdown.innerHTML = matches.map(m => `
                <div class="apps-search-item" data-number="${m.number}">
                    <span class="as-num">#${m.number}</span>
                    <strong class="as-sym">${m.symbol}</strong>
                    <span class="as-name">${m.name}</span>
                    <span class="as-cat">${m.category}</span>
                </div>
            `).join('');
            dropdown.style.display = 'block';

            dropdown.querySelectorAll('.apps-search-item').forEach(item => {
                item.addEventListener('click', () => {
                    const num = parseInt(item.getAttribute('data-number'), 10);
                    dropdown.style.display = 'none';
                    input.value = '';
                    this.loadElement(num);
                });
            });
        });

        document.addEventListener('click', (e) => {
            if (!input.contains(e.target) && !dropdown.contains(e.target)) {
                dropdown.style.display = 'none';
            }
        });
    }

    getCategoryIcon(cat) {
        if (!cat) return '⚙️';
        const c = cat.toLowerCase();
        if (c.includes('electronic') || c.includes('tech')) return '💻';
        if (c.includes('medicine') || c.includes('health')) return '🏥';
        if (c.includes('construct')) return '🏗️';
        if (c.includes('energy')) return '⚡';
        if (c.includes('transport')) return '🚗';
        if (c.includes('aero')) return '🚀';
        if (c.includes('agri')) return '🌾';
        if (c.includes('manufactur')) return '⚙️';
        if (c.includes('chem')) return '⚗️';
        if (c.includes('research') || c.includes('scien')) return '🔬';
        if (c.includes('everyday')) return '☕';
        if (c.includes('environ')) return '🌱';
        return '✦';
    }

    getDomainIcon(domain) {
        if (!domain) return '🏢';
        const d = domain.toLowerCase();
        if (d.includes('industrial')) return '🏭';
        if (d.includes('tech')) return '💻';
        if (d.includes('construct')) return '🏗️';
        if (d.includes('everyday')) return '☕';
        if (d.includes('medicine')) return '🏥';
        if (d.includes('energy')) return '⚡';
        return '🏢';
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

    escapeHtml(str) {
        if (!str) return '';
        return String(str).replace(/[&<>"']/g, (m) => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
        }[m]));
    }
}

// Global exposure
window.ElementApplications = ElementApplications;
