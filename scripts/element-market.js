/**
 * 3D Element Explorer - Financial Market Dashboard & Commodities Tracker
 * Comprehensive market intelligence, multi-timeframe charts (1D, 1W, 1M, 1Y),
 * category filters, sorting, and honest reference pricing for all 118 chemical elements.
 */

class ElementMarket {
    constructor(containerId, options = {}) {
        this.container = typeof containerId === 'string' ? document.getElementById(containerId) : containerId;
        this.options = Object.assign({
            elements: [],
            onSelectElement: null,
            onExploreIn3D: null,
            onOpenApplications: null
        }, options);

        this.elements = this.options.elements || [];
        this.currentElementNumber = 79; // Gold (Au) default
        this.activeCategoryFilter = 'all'; // 'all', 'precious', 'industrial', 'other', 'unavailable'
        this.activeSortMode = 'market-cap'; // 'market-cap', 'price-desc', 'price-asc', 'change-desc', 'change-asc', 'number-asc', 'name-asc'
        this.activeTimeframe = '1M'; // '1D', '1W', '1M', '1Y'
        this.searchQuery = '';
        this.isOnline = typeof navigator !== 'undefined' ? navigator.onLine : true;

        if (typeof window !== 'undefined') {
            window.addEventListener('online', () => { this.isOnline = true; this.updateOnlineStatus(); });
            window.addEventListener('offline', () => { this.isOnline = false; this.updateOnlineStatus(); });
        }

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

    loadElement(number, shouldScroll = false) {
        this.currentElementNumber = parseInt(number, 10);
        this.render();
        if (shouldScroll) {
            const spotlight = this.container.querySelector('.market-spotlight-terminal');
            if (spotlight) {
                spotlight.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        }
    }

    setTimeframe(tf) {
        if (!['1D', '1W', '1M', '1Y'].includes(tf)) return;
        this.activeTimeframe = tf;
        const chartWrapper = this.container.querySelector('#spotlight-chart-mount');
        const tfBtns = this.container.querySelectorAll('.btn-tf');
        tfBtns.forEach(btn => {
            btn.classList.toggle('is-active', btn.getAttribute('data-tf') === tf);
        });

        const el = this.elements.find(e => e.number === this.currentElementNumber) || this.elements[78];
        if (chartWrapper && el) {
            chartWrapper.innerHTML = this.renderSpotlightChart(el);
        }
    }

    updateOnlineStatus() {
        const badge = this.container.querySelector('.market-global-status-pill');
        if (badge) {
            if (this.isOnline) {
                badge.className = 'market-global-status-pill status-online';
                badge.innerHTML = '<span class="status-dot"></span><span>Verified Exchange Benchmark Data (LME, COMEX, LBMA, USGS)</span>';
            } else {
                badge.className = 'market-global-status-pill status-offline';
                badge.innerHTML = '<span class="status-dot"></span><span>Live market price unavailable in offline mode. Displaying verified local benchmark cache.</span>';
            }
        }
    }

    render() {
        if (!this.elements || this.elements.length === 0) {
            this.container.innerHTML = '<div class="loading-spinner">Loading Commodity Market Tracker...</div>';
            return;
        }

        const el = this.elements.find(e => e.number === this.currentElementNumber) || this.elements[78] || this.elements[0];
        const filteredElements = this.getFilteredAndSortedElements();

        // Calculate quick market stats
        const tradedElements = this.elements.filter(e => e.market && e.market.isPubliclyTraded);
        const preciousCount = this.elements.filter(e => e.market && e.market.marketCategory === 'precious').length;
        const industrialCount = this.elements.filter(e => e.market && e.market.marketCategory === 'industrial').length;
        const gainersCount = this.elements.filter(e => e.market && e.market.dailyChangePercent > 0).length;

        let html = `
            <div class="element-market-dashboard">
                <!-- 1. Hero Header Banner -->
                <div class="mkt-hero-banner">
                    <div class="mkt-hero-glow"></div>
                    <div class="mkt-hero-content">
                        <div class="mkt-hero-topline">
                            <span class="mkt-badge-icon">📊</span>
                            <span class="mkt-badge-text">Chemical Commodities & Financial Intelligence</span>
                            <div class="market-global-status-pill ${this.isOnline ? 'status-online' : 'status-offline'}">
                                <span class="status-dot"></span>
                                <span>${this.isOnline ? 'Verified Exchange Benchmark Data (LME, COMEX, LBMA, USGS)' : 'Live market price unavailable in offline mode.'}</span>
                            </div>
                        </div>
                        <h1 class="mkt-hero-title">Chemical Elements Financial Market Tracker</h1>
                        <p class="mkt-hero-subtitle">
                            Explore the commercial market value, commodities exchange benchmarks, and historical price trends of chemical elements. Track precious metals, industrial base metals, and technology commodities with authentic pricing references.
                        </p>
                    </div>

                    <!-- Macro Ticker Cards -->
                    <div class="mkt-macro-strip">
                        <div class="macro-card">
                            <span class="macro-label">Tracked Commodities</span>
                            <span class="macro-val">${tradedElements.length} <small>/ 118</small></span>
                            <span class="macro-sub">Exchange-Traded & Spot</span>
                        </div>
                        <div class="macro-card">
                            <span class="macro-label">Precious Metals</span>
                            <span class="macro-val text-gold">${preciousCount} Elements</span>
                            <span class="macro-sub">Au, Ag, Pt, Pd benchmarked</span>
                        </div>
                        <div class="macro-card">
                            <span class="macro-label">Industrial Base Metals</span>
                            <span class="macro-val text-cyan">${industrialCount} Elements</span>
                            <span class="macro-sub">LME / COMEX cash contracts</span>
                        </div>
                        <div class="macro-card">
                            <span class="macro-label">24h Gainers</span>
                            <span class="macro-val text-up">${gainersCount} Commodities ▲</span>
                            <span class="macro-sub">Daily upward momentum</span>
                        </div>
                    </div>
                </div>

                <!-- 2. Active Element Spotlight Terminal -->
                <div class="market-spotlight-terminal" id="market-spotlight">
                    ${this.renderSpotlightTerminal(el)}
                </div>

                <!-- 3. Search, Category Filter, and Sorting Controls -->
                <div class="market-toolbar-panel">
                    <div class="mkt-search-row">
                        <div class="mkt-search-box">
                            <span class="mkt-search-icon">🔍</span>
                            <input type="text"
                                   id="mkt-search-input"
                                   class="mkt-search-input"
                                   placeholder="Search elements by name, symbol, or atomic number (e.g. Copper, Cu, 29)..."
                                   value="${this.escapeHtml(this.searchQuery)}"
                                   autocomplete="off"
                                   aria-label="Search elements by name, symbol, or atomic number">
                            ${this.searchQuery ? '<button class="btn-clear-search" id="btn-clear-mkt-search">✕</button>' : ''}
                        </div>

                        <!-- Direct 118 Element Selector Dropdown -->
                        <div class="mkt-direct-select-wrap">
                            <select id="mkt-all-elements-select" class="mkt-all-elements-select" aria-label="Select any element to inspect market value">
                                <option value="" disabled>-- Quick Select Any Element (1–118) --</option>
                                ${this.elements.map(e => `
                                    <option value="${e.number}" ${e.number === el.number ? 'selected' : ''}>
                                        ${e.number}. ${e.name} (${e.symbol}) ${e.market && e.market.isPubliclyTraded ? '• ' + (e.market.displayPrice || '') : '• Unquoted'}
                                    </option>
                                `).join('')}
                            </select>
                        </div>
                    </div>

                    <!-- Category Pills & Sort Dropdown -->
                    <div class="mkt-filters-sort-row">
                        <div class="mkt-category-tabs" role="tablist">
                            <button class="mkt-cat-tab ${this.activeCategoryFilter === 'all' ? 'is-active' : ''}" data-cat="all">
                                <span>🌐 All 118 Elements</span>
                                <span class="tab-badge">${this.elements.length}</span>
                            </button>
                            <button class="mkt-cat-tab ${this.activeCategoryFilter === 'precious' ? 'is-active' : ''}" data-cat="precious">
                                <span>👑 Precious Metals</span>
                                <span class="tab-badge">${preciousCount}</span>
                            </button>
                            <button class="mkt-cat-tab ${this.activeCategoryFilter === 'industrial' ? 'is-active' : ''}" data-cat="industrial">
                                <span>🏗️ Industrial Metals</span>
                                <span class="tab-badge">${industrialCount}</span>
                            </button>
                            <button class="mkt-cat-tab ${this.activeCategoryFilter === 'other' ? 'is-active' : ''}" data-cat="other">
                                <span>⚡ Other Commodities</span>
                                <span class="tab-badge">${this.elements.filter(e => e.market && e.market.marketCategory === 'other').length}</span>
                            </button>
                            <button class="mkt-cat-tab ${this.activeCategoryFilter === 'unavailable' ? 'is-active' : ''}" data-cat="unavailable">
                                <span>🔒 Unavailable Pricing</span>
                                <span class="tab-badge">${this.elements.filter(e => !e.market || !e.market.isPubliclyTraded).length}</span>
                            </button>
                        </div>

                        <div class="mkt-sort-controls">
                            <label for="mkt-sort-select" class="sort-label">Sort by:</label>
                            <select id="mkt-sort-select" class="mkt-sort-select">
                                <option value="market-cap" ${this.activeSortMode === 'market-cap' ? 'selected' : ''}>Benchmark Relevance</option>
                                <option value="price-desc" ${this.activeSortMode === 'price-desc' ? 'selected' : ''}>Price: High to Low</option>
                                <option value="price-asc" ${this.activeSortMode === 'price-asc' ? 'selected' : ''}>Price: Low to High</option>
                                <option value="change-desc" ${this.activeSortMode === 'change-desc' ? 'selected' : ''}>24h Change: Gainers First (▲)</option>
                                <option value="change-asc" ${this.activeSortMode === 'change-asc' ? 'selected' : ''}>24h Change: Losers First (▼)</option>
                                <option value="number-asc" ${this.activeSortMode === 'number-asc' ? 'selected' : ''}>Atomic Number (1–118)</option>
                                <option value="name-asc" ${this.activeSortMode === 'name-asc' ? 'selected' : ''}>Element Name (A–Z)</option>
                            </select>
                        </div>
                    </div>
                </div>

                <!-- 4. Element Cards Grid (All 118 Elements) -->
                <div class="mkt-cards-section">
                    <div class="mkt-cards-header">
                        <h3 class="mkt-cards-title">
                            <span>📋</span> Chemical Elements Market Overview
                        </h3>
                        <span class="mkt-results-count">Showing ${filteredElements.length} of ${this.elements.length} elements</span>
                    </div>

                    ${filteredElements.length === 0 ? `
                        <div class="mkt-empty-notice">
                            <span class="empty-icon">🔍</span>
                            <h4>No matching chemical elements found</h4>
                            <p>No element matches your query "<strong>${this.escapeHtml(this.searchQuery)}</strong>" within this category filter.</p>
                            <button class="btn-reset-mkt-filter" id="btn-reset-mkt-search">Reset Search & Filters</button>
                        </div>
                    ` : `
                        <div class="mkt-elements-grid">
                            ${filteredElements.map(e => this.renderElementMarketCard(e, e.number === el.number)).join('')}
                        </div>
                    `}
                </div>

                <!-- 5. Educational Methodology & Disclosure Section -->
                <div class="mkt-disclosure-card">
                    <div class="disc-head">
                        <span class="disc-icon">🏛️</span>
                        <h3>Market Pricing Methodology, Exchange Sources & Truthfulness Policy</h3>
                    </div>
                    <div class="disc-grid">
                        <div class="disc-item">
                            <h4>Physical Commodity Exchanges</h4>
                            <p>Reference prices for benchmark metals (Gold, Silver, Platinum, Palladium, Copper, Aluminium, Nickel, Zinc, Lead, Tin) reflect official cash settlement figures from the <strong>London Metal Exchange (LME)</strong>, <strong>LBMA</strong>, and <strong>COMEX / CME Group</strong>.</p>
                        </div>
                        <div class="disc-item">
                            <h4>Industrial & USGS Mineral Summaries</h4>
                            <p>Minor metals and critical technology materials (Lithium, Cobalt, Titanium, Rare Earths, Silicon) are grounded in annual USGS Mineral Commodity Summaries and long-term industrial contract pricing.</p>
                        </div>
                        <div class="disc-item">
                            <h4>Authenticity & Non-Traded Policy</h4>
                            <p>Synthetic, radioactive, and laboratory-synthesized elements (e.g. Francium, Astatine, Oganesson) carry <strong>no fictional or fabricated prices</strong>. They are truthfully catalogued as <em>"Not commercially traded / synthetic"</em>.</p>
                        </div>
                    </div>
                </div>
            </div>
        `;

        this.container.innerHTML = html;
        this.attachEventListeners();
    }

    renderSpotlightTerminal(el) {
        const mkt = el.market || {};
        const isTraded = mkt.isPubliclyTraded;
        const displayPrice = mkt.displayPrice || el.marketValue || 'Market price not publicly available';
        const priceType = mkt.priceType || el.priceType || 'Not a normally traded commodity';
        const priceSource = mkt.priceSource || el.priceSource || 'USGS / Chemical Market Reference';
        const lastUpdated = mkt.lastUpdated || el.lastUpdated || 'Current Benchmark Reference';
        const contractUnit = mkt.contractUnit || 'Commercial Ingot / Lot';
        const commercialUses = mkt.commercialUses || (el.applications && el.applications[0] && el.applications[0].title) || 'Specialized chemical applications';
        const categoryBadge = this.getCategoryBadge(mkt.marketCategory);

        // Daily change
        let changePill = '';
        if (mkt.dailyChangePercent !== undefined && mkt.dailyChangePercent !== null) {
            const isPositive = mkt.dailyChangePercent >= 0;
            const sign = isPositive ? '+' : '';
            const dollarChange = mkt.dailyChange !== undefined ? `${sign}$${Math.abs(mkt.dailyChange).toFixed(2)} ` : '';
            changePill = `
                <div class="spotlight-change-pill ${isPositive ? 'is-up' : 'is-down'}">
                    <span class="change-arrow">${isPositive ? '▲' : '▼'}</span>
                    <span class="change-val">${dollarChange}(${sign}${mkt.dailyChangePercent.toFixed(2)}%)</span>
                    <span class="change-label">24h Change</span>
                </div>
            `;
        }

        // Multi-unit conversions for traded elements
        let unitEquivalents = '';
        if (mkt.price && mkt.priceUnit) {
            if (mkt.priceUnit.includes('troy oz')) {
                const perKg = (mkt.price * 32.1507).toFixed(2);
                const perGram = (mkt.price / 31.1035).toFixed(2);
                unitEquivalents = `
                    <div class="spotlight-conversions">
                        <div class="conv-item"><span class="conv-k">Per Kilogram:</span><span class="conv-v">$${Number(perKg).toLocaleString()} / kg</span></div>
                        <div class="conv-item"><span class="conv-k">Per Gram:</span><span class="conv-v">$${Number(perGram).toLocaleString()} / g</span></div>
                        <div class="conv-item"><span class="conv-k">Benchmark Lot:</span><span class="conv-v">${this.escapeHtml(contractUnit)}</span></div>
                    </div>
                `;
            } else if (mkt.priceUnit.includes('kg')) {
                const perTonne = (mkt.price * 1000).toFixed(2);
                const perPound = (mkt.price * 0.453592).toFixed(2);
                unitEquivalents = `
                    <div class="spotlight-conversions">
                        <div class="conv-item"><span class="conv-k">Per Metric Tonne:</span><span class="conv-v">$${Number(perTonne).toLocaleString()} / tonne</span></div>
                        <div class="conv-item"><span class="conv-k">Per Pound (lb):</span><span class="conv-v">$${Number(perPound).toLocaleString()} / lb</span></div>
                        <div class="conv-item"><span class="conv-k">Contract Unit:</span><span class="conv-v">${this.escapeHtml(contractUnit)}</span></div>
                    </div>
                `;
            } else if (mkt.priceUnit.includes('tonne')) {
                const perKg = (mkt.price / 1000).toFixed(2);
                const perPound = (mkt.price / 2204.62).toFixed(2);
                unitEquivalents = `
                    <div class="spotlight-conversions">
                        <div class="conv-item"><span class="conv-k">Per Kilogram:</span><span class="conv-v">$${Number(perKg).toLocaleString()} / kg</span></div>
                        <div class="conv-item"><span class="conv-k">Per Pound (lb):</span><span class="conv-v">$${Number(perPound).toLocaleString()} / lb</span></div>
                        <div class="conv-item"><span class="conv-k">Contract Unit:</span><span class="conv-v">${this.escapeHtml(contractUnit)}</span></div>
                    </div>
                `;
            }
        }

        return `
            <div class="spotlight-grid">
                <!-- Left: Identity, Current Price & Specs -->
                <div class="spotlight-left-panel">
                    <div class="spotlight-identity-head">
                        <div class="spotlight-sym-box cat-${this.getCatSlug(el.category)}">
                            <span class="sym-z">${el.number}</span>
                            <span class="sym-symbol">${el.symbol}</span>
                        </div>
                        <div class="spotlight-title-block">
                            <div class="spotlight-title-row">
                                <h2 class="spotlight-name">${el.name} (${el.symbol})</h2>
                                ${categoryBadge}
                            </div>
                            <div class="spotlight-sub-meta">
                                <span>Period ${el.period}</span> •
                                <span>Group ${el.group || '—'}</span> •
                                <span>${el.category}</span>
                            </div>
                        </div>
                    </div>

                    <!-- Hero Price Callout -->
                    <div class="spotlight-price-hero">
                        <div class="price-hero-label">CURRENT BENCHMARK REFERENCE PRICE</div>
                        <div class="price-hero-row">
                            <div class="spotlight-big-price ${!mkt.price ? 'price-unavailable' : ''}">
                                ${this.escapeHtml(displayPrice)}
                            </div>
                            ${changePill}
                        </div>
                        ${mkt.price ? `
                            <div class="price-currency-tag">
                                Currency: <strong>USD ($)</strong> • Primary Quoted Unit: <strong>${mkt.priceUnit || 'per unit'}</strong>
                            </div>
                        ` : ''}
                    </div>

                    ${unitEquivalents}

                    <!-- Specifications Table -->
                    <div class="spotlight-specs-table">
                        <div class="spec-row">
                            <span class="spec-k">Market / Price Type:</span>
                            <span class="spec-v badge-spec-type">${this.escapeHtml(priceType)}</span>
                        </div>
                        <div class="spec-row">
                            <span class="spec-k">Benchmark Source:</span>
                            <span class="spec-v text-cyan">${this.escapeHtml(priceSource)}</span>
                        </div>
                        <div class="spec-row">
                            <span class="spec-k">Last Updated:</span>
                            <span class="spec-v code-font">${this.escapeHtml(lastUpdated)}</span>
                        </div>
                        <div class="spec-row">
                            <span class="spec-k">Trading Liquidity:</span>
                            <span class="spec-v">${isTraded ? '<span class="status-active-badge">● Actively Traded / Quoted</span>' : '<span class="status-inactive-badge">○ Non-Exchanged / Laboratory</span>'}</span>
                        </div>
                        <div class="spec-row">
                            <span class="spec-k">Commercial Uses:</span>
                            <span class="spec-v text-secondary">${this.escapeHtml(commercialUses)}</span>
                        </div>
                    </div>

                    <!-- Action Navigation Buttons -->
                    <div class="spotlight-action-row">
                        <button class="btn-spotlight-nav btn-open-3d" data-number="${el.number}">
                            <span>🔬 Explore in 3D Atom Viewer</span>
                            <span>➔</span>
                        </button>
                        <button class="btn-spotlight-nav btn-open-apps" data-number="${el.number}">
                            <span>🏭 View Real-World Applications</span>
                            <span>➔</span>
                        </button>
                    </div>
                </div>

                <!-- Right: Interactive Multi-Timeframe Chart -->
                <div class="spotlight-right-panel">
                    <div class="chart-header-row">
                        <div class="chart-title-cluster">
                            <span class="chart-icon">📈</span>
                            <h3 class="chart-title">${el.name} Benchmark Price History</h3>
                        </div>
                        <!-- Timeframe Switcher Tabs (1D, 1W, 1M, 1Y) -->
                        <div class="timeframe-buttons-group" role="group" aria-label="Chart timeframes">
                            <button class="btn-tf ${this.activeTimeframe === '1D' ? 'is-active' : ''}" data-tf="1D">1D</button>
                            <button class="btn-tf ${this.activeTimeframe === '1W' ? 'is-active' : ''}" data-tf="1W">1W</button>
                            <button class="btn-tf ${this.activeTimeframe === '1M' ? 'is-active' : ''}" data-tf="1M">1M</button>
                            <button class="btn-tf ${this.activeTimeframe === '1Y' ? 'is-active' : ''}" data-tf="1Y">1Y</button>
                        </div>
                    </div>

                    <div class="chart-display-mount" id="spotlight-chart-mount">
                        ${this.renderSpotlightChart(el)}
                    </div>

                    <div class="chart-footnote">
                        <span class="fn-bullet">✦</span>
                        <span>Multi-timeframe data is standardized for institutional commodity and mineral references. Values indicate indicative exchange settlement trends.</span>
                    </div>
                </div>
            </div>
        `;
    }

    renderSpotlightChart(el) {
        const mkt = el.market || {};
        const isTraded = mkt.isPubliclyTraded;

        // Fetch series for active timeframe
        let series = null;
        if (mkt.timeframes && mkt.timeframes[this.activeTimeframe]) {
            series = mkt.timeframes[this.activeTimeframe];
        } else if (mkt.priceHistory && Array.isArray(mkt.priceHistory) && mkt.priceHistory.length > 0) {
            series = mkt.priceHistory;
        }

        if (!series || !Array.isArray(series) || series.length < 2) {
            return `
                <div class="chart-unavailable-placeholder">
                    <div class="placeholder-icon">ℹ️</div>
                    <h4>Historical Trend Chart Unavailable</h4>
                    <p>
                        ${isTraded ?
                            `Historical ${this.activeTimeframe} price series is not tracked for this specialty reference tier.` :
                            `<strong>${el.name} (${el.symbol})</strong> is not a publicly traded exchange commodity. Reliable continuous historical financial market data does not exist for this element.`
                        }
                    </p>
                    <span class="placeholder-tag">${isTraded ? 'Specialty Quoted Grade' : 'Not Publicly Traded'}</span>
                </div>
            `;
        }

        const width = 640;
        const height = 230;
        const padLeft = 65;
        const padRight = 25;
        const padTop = 25;
        const padBottom = 35;

        const chartW = width - padLeft - padRight;
        const chartH = height - padTop - padBottom;

        const prices = series.map(h => h.price);
        const minP = Math.min(...prices);
        const maxP = Math.max(...prices);
        const paddingRatio = (maxP - minP) === 0 ? 0.1 : 0.08;
        const yMin = minP - ((maxP - minP) || minP) * paddingRatio;
        const yMax = maxP + ((maxP - minP) || maxP) * paddingRatio;
        const pRange = yMax - yMin || 1;

        const points = series.map((h, i) => {
            const x = padLeft + (i / (series.length - 1)) * chartW;
            const y = padTop + chartH - ((h.price - yMin) / pRange) * chartH;
            return { x, y, date: h.date, price: h.price };
        });

        const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
        const areaD = `${pathD} L ${points[points.length - 1].x.toFixed(1)} ${(padTop + chartH).toFixed(1)} L ${points[0].x.toFixed(1)} ${(padTop + chartH).toFixed(1)} Z`;

        // SVG circles with accessible titles
        let dotsHtml = '';
        points.forEach(p => {
            dotsHtml += `
                <g class="chart-dot-group" tabindex="0">
                    <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.5" class="chart-point-dot" />
                    <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="10" class="chart-point-hitbox" />
                    <title>${p.date}: $${p.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} ${mkt.priceUnit || 'USD'}</title>
                </g>
            `;
        });

        // X Axis labels (Show 3-4 labels)
        let xLabelsHtml = '';
        const step = Math.max(1, Math.floor(series.length / 3));
        const labeledIndices = [0, step, Math.min(series.length - 1, step * 2), series.length - 1];
        const uniqueIndices = [...new Set(labeledIndices)].sort((a, b) => a - b);

        uniqueIndices.forEach(idx => {
            const p = points[idx];
            if (p) {
                xLabelsHtml += `<text x="${p.x.toFixed(1)}" y="${height - 10}" text-anchor="middle" class="chart-x-axis-text">${p.date}</text>`;
            }
        });

        // Change over this timeframe
        const firstPrice = series[0].price;
        const lastPrice = series[series.length - 1].price;
        const delta = lastPrice - firstPrice;
        const deltaPct = ((delta / firstPrice) * 100).toFixed(2);
        const isUp = delta >= 0;

        return `
            <div class="svg-chart-container">
                <div class="chart-metric-callout">
                    <span class="tf-label">${this.activeTimeframe} Return:</span>
                    <span class="tf-delta ${isUp ? 'is-up' : 'is-down'}">
                        ${isUp ? '▲ +' : '▼ '}$${Math.abs(delta).toFixed(2)} (${isUp ? '+' : ''}${deltaPct}%)
                    </span>
                    <span class="tf-high-low">Range: <strong>$${minP.toLocaleString()}</strong> – <strong>$${maxP.toLocaleString()}</strong></span>
                </div>

                <svg viewBox="0 0 ${width} ${height}" class="interactive-market-svg" preserveAspectRatio="none" role="img" aria-label="${el.name} ${this.activeTimeframe} price chart">
                    <defs>
                        <linearGradient id="mktGrad-${el.number}" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stop-color="${isUp ? '#00f0ff' : '#f43f5e'}" stop-opacity="0.3" />
                            <stop offset="100%" stop-color="${isUp ? '#00f0ff' : '#f43f5e'}" stop-opacity="0.0" />
                        </linearGradient>
                    </defs>

                    <!-- Horizontal Grid lines -->
                    <line x1="${padLeft}" y1="${padTop}" x2="${width - padRight}" y2="${padTop}" class="chart-gridline" />
                    <line x1="${padLeft}" y1="${padTop + chartH / 2}" x2="${width - padRight}" y2="${padTop + chartH / 2}" class="chart-gridline" />
                    <line x1="${padLeft}" y1="${padTop + chartH}" x2="${width - padRight}" y2="${padTop + chartH}" class="chart-gridline" />

                    <!-- Y Axis Labels -->
                    <text x="${padLeft - 10}" y="${padTop + 4}" text-anchor="end" class="chart-y-axis-text">$${Math.round(yMax).toLocaleString()}</text>
                    <text x="${padLeft - 10}" y="${padTop + chartH / 2 + 4}" text-anchor="end" class="chart-y-axis-text">$${Math.round((yMax + yMin) / 2).toLocaleString()}</text>
                    <text x="${padLeft - 10}" y="${padTop + chartH}" text-anchor="end" class="chart-y-axis-text">$${Math.round(yMin).toLocaleString()}</text>

                    <!-- Filled Area & Line Stroke -->
                    <path d="${areaD}" fill="url(#mktGrad-${el.number})" />
                    <path d="${pathD}" fill="none" stroke="${isUp ? '#00f0ff' : '#f43f5e'}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="chart-stroke-line" />

                    <!-- Data dots -->
                    ${dotsHtml}

                    <!-- X Axis Labels -->
                    ${xLabelsHtml}
                </svg>
            </div>
        `;
    }

    renderElementMarketCard(el, isSelected) {
        const mkt = el.market || {};
        const isTraded = mkt.isPubliclyTraded;
        const displayPrice = mkt.displayPrice || el.marketValue || 'Market price not publicly available';
        const priceType = mkt.priceType || el.priceType || 'Not a normally traded commodity';
        const priceSource = mkt.priceSource || el.priceSource || 'USGS / Reference';
        const categoryBadge = this.getCategoryBadge(mkt.marketCategory);

        let changeBadge = '';
        if (mkt.dailyChangePercent !== undefined && mkt.dailyChangePercent !== null) {
            const isUp = mkt.dailyChangePercent >= 0;
            const sign = isUp ? '+' : '';
            changeBadge = `<span class="grid-card-change ${isUp ? 'is-up' : 'is-down'}">${isUp ? '▲' : '▼'} ${sign}${mkt.dailyChangePercent.toFixed(2)}%</span>`;
        }

        // Mini sparkline for traded elements
        let sparklineSvg = '';
        if (mkt.priceHistory && Array.isArray(mkt.priceHistory) && mkt.priceHistory.length > 2) {
            sparklineSvg = this.generateMiniSparkline(mkt.priceHistory, (mkt.dailyChangePercent || 0) >= 0);
        }

        return `
            <div class="mkt-element-card ${isSelected ? 'is-spotlighted' : ''} ${isTraded ? 'is-traded-card' : 'is-unquoted-card'}"
                 data-number="${el.number}" role="button" tabindex="0" aria-label="Select ${el.name} for market spotlight">
                <div class="card-head-row">
                    <div class="card-identity-cluster">
                        <div class="card-sym-box cat-${this.getCatSlug(el.category)}">
                            <span class="c-num">${el.number}</span>
                            <span class="c-sym">${el.symbol}</span>
                        </div>
                        <div class="card-name-cluster">
                            <h4 class="c-name">${el.name}</h4>
                            <span class="c-cat">${el.category}</span>
                        </div>
                    </div>
                    ${categoryBadge}
                </div>

                <div class="card-pricing-block">
                    <div class="card-price-primary ${!mkt.price ? 'card-price-muted' : ''}">
                        ${this.escapeHtml(displayPrice)}
                    </div>
                    <div class="card-change-row">
                        ${changeBadge}
                        <span class="card-price-type">${this.escapeHtml(priceType)}</span>
                    </div>
                </div>

                ${sparklineSvg ? `
                    <div class="card-sparkline-row">
                        ${sparklineSvg}
                    </div>
                ` : `
                    <div class="card-unquoted-bar">
                        <span>${isTraded ? 'Industrial contract pricing' : 'Not a publicly traded commodity'}</span>
                    </div>
                `}

                <div class="card-footer-meta">
                    <span class="meta-source">${this.escapeHtml(priceSource)}</span>
                    <span class="meta-arrow">Inspect ➔</span>
                </div>
            </div>
        `;
    }

    generateMiniSparkline(history, isUp) {
        const width = 140;
        const height = 30;
        const prices = history.map(h => h.price);
        const minP = Math.min(...prices);
        const maxP = Math.max(...prices);
        const range = maxP - minP || 1;

        const pts = history.map((h, i) => {
            const x = (i / (history.length - 1)) * (width - 4) + 2;
            const y = height - 4 - ((h.price - minP) / range) * (height - 8);
            return `${x.toFixed(1)},${y.toFixed(1)}`;
        }).join(' ');

        const color = isUp ? '#00f0ff' : '#f43f5e';

        return `
            <svg viewBox="0 0 ${width} ${height}" class="mini-sparkline-svg" aria-hidden="true">
                <polyline fill="none" stroke="${color}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" points="${pts}" />
            </svg>
        `;
    }

    getCategoryBadge(cat) {
        switch (cat) {
            case 'precious':
                return '<span class="mkt-badge badge-precious">👑 Precious</span>';
            case 'industrial':
                return '<span class="mkt-badge badge-industrial">🏗️ Industrial</span>';
            case 'other':
                return '<span class="mkt-badge badge-other">⚡ Commodity</span>';
            case 'unavailable':
            default:
                return '<span class="mkt-badge badge-unavailable">🔒 Unquoted</span>';
        }
    }

    getFilteredAndSortedElements() {
        let list = [...this.elements];

        // 1. Search filter
        if (this.searchQuery) {
            const q = this.searchQuery.toLowerCase();
            list = list.filter(el => {
                const num = el.number.toString();
                const name = el.name.toLowerCase();
                const sym = el.symbol.toLowerCase();
                const cat = el.category.toLowerCase();
                return num === q || sym === q || name.includes(q) || sym.startsWith(q) || cat.includes(q);
            });
        }

        // 2. Category filter
        if (this.activeCategoryFilter !== 'all') {
            if (this.activeCategoryFilter === 'unavailable') {
                list = list.filter(el => !el.market || !el.market.isPubliclyTraded);
            } else {
                list = list.filter(el => el.market && el.market.marketCategory === this.activeCategoryFilter);
            }
        }

        // 3. Sorting
        list.sort((a, b) => {
            const mktA = a.market || {};
            const mktB = b.market || {};
            const priceA = mktA.price || 0;
            const priceB = mktB.price || 0;
            const changeA = mktA.dailyChangePercent !== undefined ? mktA.dailyChangePercent : -9999;
            const changeB = mktB.dailyChangePercent !== undefined ? mktB.dailyChangePercent : -9999;

            switch (this.activeSortMode) {
                case 'price-desc':
                    return priceB - priceA;
                case 'price-asc':
                    if (priceA === 0) return 1;
                    if (priceB === 0) return -1;
                    return priceA - priceB;
                case 'change-desc':
                    return changeB - changeA;
                case 'change-asc':
                    return changeA - changeB;
                case 'number-asc':
                    return a.number - b.number;
                case 'name-asc':
                    return a.name.localeCompare(b.name);
                case 'market-cap':
                default:
                    // Prioritize traded commodities, then by price
                    if (mktA.isPubliclyTraded && !mktB.isPubliclyTraded) return -1;
                    if (!mktA.isPubliclyTraded && mktB.isPubliclyTraded) return 1;
                    return priceB - priceA || a.number - b.number;
            }
        });

        return list;
    }

    attachEventListeners() {
        // Spotlight 3D & Applications buttons
        const btn3D = this.container.querySelector('.btn-open-3d');
        if (btn3D) {
            btn3D.addEventListener('click', () => {
                const num = parseInt(btn3D.getAttribute('data-number'), 10);
                if (typeof this.options.onExploreIn3D === 'function') {
                    this.options.onExploreIn3D(num);
                } else if (window.switchAppView) {
                    window.switchAppView('explorer', num);
                }
            });
        }

        const btnApps = this.container.querySelector('.btn-open-apps');
        if (btnApps) {
            btnApps.addEventListener('click', () => {
                const num = parseInt(btnApps.getAttribute('data-number'), 10);
                if (typeof this.options.onOpenApplications === 'function') {
                    this.options.onOpenApplications(num);
                } else if (window.switchAppView) {
                    window.switchAppView('applications', num);
                }
            });
        }

        // Timeframe Switcher buttons
        const tfBtns = this.container.querySelectorAll('.btn-tf');
        tfBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const tf = btn.getAttribute('data-tf');
                this.setTimeframe(tf);
            });
        });

        // Search Input
        const searchInput = this.container.querySelector('#mkt-search-input');
        if (searchInput) {
            searchInput.addEventListener('input', (e) => {
                this.searchQuery = e.target.value.trim();
                this.renderCardsOnly();
            });
        }

        const btnClear = this.container.querySelector('#btn-clear-mkt-search');
        if (btnClear) {
            btnClear.addEventListener('click', () => {
                this.searchQuery = '';
                this.render();
            });
        }

        const btnReset = this.container.querySelector('#btn-reset-mkt-search');
        if (btnReset) {
            btnReset.addEventListener('click', () => {
                this.searchQuery = '';
                this.activeCategoryFilter = 'all';
                this.activeSortMode = 'market-cap';
                this.render();
            });
        }

        // All 118 Elements Quick Dropdown
        const allSelect = this.container.querySelector('#mkt-all-elements-select');
        if (allSelect) {
            allSelect.addEventListener('change', (e) => {
                const num = parseInt(e.target.value, 10);
                if (num) this.loadElement(num);
            });
        }

        // Category Filter Tabs
        const catTabs = this.container.querySelectorAll('.mkt-cat-tab');
        catTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                this.activeCategoryFilter = tab.getAttribute('data-cat');
                this.render();
            });
        });

        // Sort Select
        const sortSelect = this.container.querySelector('#mkt-sort-select');
        if (sortSelect) {
            sortSelect.addEventListener('change', (e) => {
                this.activeSortMode = e.target.value;
                this.renderCardsOnly();
            });
        }

        // Element Card click to spotlight
        const cards = this.container.querySelectorAll('.mkt-element-card');
        cards.forEach(card => {
            card.addEventListener('click', () => {
                const num = parseInt(card.getAttribute('data-number'), 10);
                if (num) this.loadElement(num, true);
            });
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    const num = parseInt(card.getAttribute('data-number'), 10);
                    if (num) this.loadElement(num, true);
                }
            });
        });
    }

    renderCardsOnly() {
        const filteredElements = this.getFilteredAndSortedElements();
        const cardsSection = this.container.querySelector('.mkt-cards-section');
        const countSpan = this.container.querySelector('.mkt-results-count');

        if (countSpan) {
            countSpan.textContent = `Showing ${filteredElements.length} of ${this.elements.length} elements`;
        }

        if (!cardsSection) return;

        if (filteredElements.length === 0) {
            cardsSection.innerHTML = `
                <div class="mkt-cards-header">
                    <h3 class="mkt-cards-title"><span>📋</span> Chemical Elements Market Overview</h3>
                    <span class="mkt-results-count">Showing 0 of ${this.elements.length} elements</span>
                </div>
                <div class="mkt-empty-notice">
                    <span class="empty-icon">🔍</span>
                    <h4>No matching chemical elements found</h4>
                    <p>No element matches your query "<strong>${this.escapeHtml(this.searchQuery)}</strong>" within this category filter.</p>
                    <button class="btn-reset-mkt-filter" id="btn-reset-mkt-search">Reset Search & Filters</button>
                </div>
            `;
            const btnReset = cardsSection.querySelector('#btn-reset-mkt-search');
            if (btnReset) {
                btnReset.addEventListener('click', () => {
                    this.searchQuery = '';
                    this.activeCategoryFilter = 'all';
                    this.activeSortMode = 'market-cap';
                    this.render();
                });
            }
        } else {
            cardsSection.innerHTML = `
                <div class="mkt-cards-header">
                    <h3 class="mkt-cards-title"><span>📋</span> Chemical Elements Market Overview</h3>
                    <span class="mkt-results-count">Showing ${filteredElements.length} of ${this.elements.length} elements</span>
                </div>
                <div class="mkt-elements-grid">
                    ${filteredElements.map(e => this.renderElementMarketCard(e, e.number === this.currentElementNumber)).join('')}
                </div>
            `;

            // Re-attach card click listeners
            const cards = cardsSection.querySelectorAll('.mkt-element-card');
            cards.forEach(card => {
                card.addEventListener('click', () => {
                    const num = parseInt(card.getAttribute('data-number'), 10);
                    if (num) this.loadElement(num, true);
                });
            });
        }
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
window.ElementMarket = ElementMarket;
