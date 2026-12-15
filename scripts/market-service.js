/**
 * 3D Element Explorer - Market Value Service & Visualization Component
 * Manages commodity references, offline/online indicators, and interactive price history SVG charts.
 */

class MarketService {
    constructor() {
        this.isOnline = typeof navigator !== 'undefined' ? navigator.onLine : true;
        this.lastCheckedTime = new Date().toLocaleDateString('en-US', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        });

        if (typeof window !== 'undefined') {
            window.addEventListener('online', () => { this.isOnline = true; this.updateAllMarketBadges(); });
            window.addEventListener('offline', () => { this.isOnline = false; this.updateAllMarketBadges(); });
        }
    }

    updateAllMarketBadges() {
        const badges = document.querySelectorAll('.market-live-status-pill');
        badges.forEach(b => {
            if (this.isOnline) {
                b.className = 'market-live-status-pill status-online';
                b.innerHTML = '<span class="status-dot"></span><span>Verified Benchmark Reference</span>';
            } else {
                b.className = 'market-live-status-pill status-offline';
                b.innerHTML = '<span class="status-dot"></span><span>Live market price unavailable in offline mode.</span>';
            }
        });
    }

    /**
     * Render the prominent Market Value Card
     * @param {Object} el - Element object from ELEMENTS_DATA
     * @returns {string} HTML string
     */
    renderMarketCard(el) {
        if (!el) return '';

        const mkt = el.market || {};
        const isTraded = mkt.isPubliclyTraded;
        const hasHistory = mkt.priceHistory && Array.isArray(mkt.priceHistory) && mkt.priceHistory.length > 0;
        const displayPrice = mkt.displayPrice || el.marketValue || 'Market price not publicly available';
        const priceType = mkt.priceType || el.priceType || 'Not a normally traded commodity';
        const priceSource = mkt.priceSource || el.priceSource || 'USGS / Chemical Market Reference';
        const lastUpdated = mkt.lastUpdated || el.lastUpdated || this.lastCheckedTime;
        const priceAvailability = mkt.isAvailable ? (isTraded ? 'Public Commodity Exchange' : 'Industrial Reference') : 'Not Publicly Quoted';

        // 24h Daily change if available
        let changePill = '';
        if (mkt.dailyChangePercent !== undefined && mkt.dailyChangePercent !== null) {
            const isPositive = mkt.dailyChangePercent >= 0;
            const sign = isPositive ? '+' : '';
            const changeValStr = mkt.dailyChange !== undefined ? `${sign}$${Math.abs(mkt.dailyChange).toFixed(2)} ` : '';
            changePill = `
                <div class="mkt-daily-change-pill ${isPositive ? 'is-up' : 'is-down'}">
                    <span>${isPositive ? '▲' : '▼'}</span>
                    <span>${changeValStr}(${sign}${mkt.dailyChangePercent.toFixed(2)}%) 24h</span>
                </div>
            `;
        }

        return `
            <div class="market-value-card ${isTraded ? 'is-traded' : 'is-non-traded'}">
                <div class="market-card-top">
                    <div class="market-header-label">
                        <span class="mkt-icon">📊</span>
                        <span class="mkt-title">Market Value & Commercial Importance</span>
                    </div>
                    <div class="market-live-status-pill ${this.isOnline ? 'status-online' : 'status-offline'}">
                        <span class="status-dot"></span>
                        <span>${this.isOnline ? 'Verified Benchmark Reference' : 'Live market price unavailable in offline mode.'}</span>
                    </div>
                </div>

                <div class="market-price-hero">
                    <div class="mkt-hero-pricing-row">
                        <div class="mkt-big-price ${!mkt.price ? 'mkt-price-text-sm' : ''}">${this.escapeHtml(displayPrice)}</div>
                        ${changePill}
                    </div>
                    ${mkt.price ? `
                        <div class="mkt-currency-badge">
                            Currency: <strong>USD ($)</strong> • Base Unit: <strong>${mkt.priceUnit || 'per unit'}</strong>
                            ${mkt.contractUnit ? ` • Benchmark Lot: <strong>${mkt.contractUnit}</strong>` : ''}
                        </div>
                    ` : ''}
                </div>

                <div class="market-meta-grid">
                    <div class="mkt-meta-item">
                        <span class="mkt-k">Market / Price Type:</span>
                        <span class="mkt-v badge-price-type">${this.escapeHtml(priceType)}</span>
                    </div>
                    <div class="mkt-meta-item">
                        <span class="mkt-k">Price Source:</span>
                        <span class="mkt-v">${this.escapeHtml(priceSource)}</span>
                    </div>
                    <div class="mkt-meta-item">
                        <span class="mkt-k">Last Updated:</span>
                        <span class="mkt-v code-font">${this.escapeHtml(lastUpdated)}</span>
                    </div>
                    <div class="mkt-meta-item">
                        <span class="mkt-k">Price Availability:</span>
                        <span class="mkt-v ${mkt.isAvailable ? 'text-cyan' : 'text-muted'}">${this.escapeHtml(priceAvailability)}</span>
                    </div>
                </div>

                ${mkt.commercialUses ? `
                    <div class="mkt-commercial-uses-row">
                        <span class="comm-label">💼 Key Commercial Drivers:</span>
                        <span class="comm-text">${this.escapeHtml(mkt.commercialUses)}</span>
                    </div>
                ` : ''}

                ${!this.isOnline ? `
                    <div class="market-offline-alert">
                        <span class="alert-icon">⚠️</span>
                        <span>Live market price unavailable in offline mode. Displaying verified scientific & commodity benchmark data.</span>
                    </div>
                ` : ''}

                ${hasHistory ? `
                    <div class="market-history-section">
                        <div class="history-header">
                            <span class="history-title">📈 Benchmark Price Trend</span>
                            <span class="history-badge">${this.calculateChangeBadge(mkt.priceHistory)}</span>
                        </div>
                        <div class="history-chart-container">
                            ${this.renderHistorySvgChart(mkt.priceHistory, mkt.priceUnit || 'USD')}
                        </div>
                    </div>
                ` : `
                    <div class="market-no-chart-note">
                        <span class="note-icon">ℹ️</span>
                        <span>${isTraded ? 'Historical trend chart is not tracked for this specialty reference tier.' : 'Price History unavailable: Element is not a normally traded public exchange commodity.'}</span>
                    </div>
                `}

                <div class="market-actions-footer">
                    <button class="btn-jump-to-market" data-number="${el.number}">
                        <span>📊 Open in Element Market Dashboard</span>
                        <span class="btn-arrow">➔</span>
                    </button>
                </div>

                <div class="market-disclaimer-footer">
                    <span class="disc-bullet">✦</span>
                    <span>Prices reflect official physical exchange benchmarks (LME, COMEX, LBMA) and USGS mineral commodity summaries. Contract terms vary based on purity, quantity, and delivery lots.</span>
                </div>
            </div>
        `;
    }

    calculateChangeBadge(history) {
        if (!history || history.length < 2) return '';
        const first = history[0].price;
        const last = history[history.length - 1].price;
        const pct = (((last - first) / first) * 100).toFixed(1);
        const isUp = last >= first;
        return `<span class="pill-change ${isUp ? 'pct-up' : 'pct-down'}">${isUp ? '▲ +' : '▼ '}${pct}%</span>`;
    }

    renderHistorySvgChart(history, unit) {
        if (!history || history.length === 0) return '';

        const width = 580;
        const height = 140;
        const padLeft = 45;
        const padRight = 20;
        const padTop = 20;
        const padBottom = 30;

        const chartW = width - padLeft - padRight;
        const chartH = height - padTop - padBottom;

        const prices = history.map(h => h.price);
        const minP = Math.min(...prices) * 0.95;
        const maxP = Math.max(...prices) * 1.05;
        const pRange = maxP - minP || 1;

        const points = history.map((h, i) => {
            const x = padLeft + (i / (history.length - 1)) * chartW;
            const y = padTop + chartH - ((h.price - minP) / pRange) * chartH;
            return { x, y, date: h.date, price: h.price };
        });

        const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(' ');
        const areaD = `${pathD} L ${points[points.length - 1].x.toFixed(1)} ${(padTop + chartH).toFixed(1)} L ${points[0].x.toFixed(1)} ${(padTop + chartH).toFixed(1)} Z`;

        let dotsHtml = '';
        points.forEach(p => {
            dotsHtml += `
                <g class="chart-point-group" tabindex="0">
                    <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="4.5" class="chart-dot" />
                    <circle cx="${p.x.toFixed(1)}" cy="${p.y.toFixed(1)}" r="8" class="chart-dot-hit" />
                    <title>${p.date}: $${p.price.toLocaleString()} ${unit}</title>
                </g>
            `;
        });

        let xLabelsHtml = '';
        points.forEach((p, i) => {
            if (i === 0 || i === Math.floor(points.length / 2) || i === points.length - 1) {
                xLabelsHtml += `<text x="${p.x.toFixed(1)}" y="${height - 8}" text-anchor="middle" class="chart-axis-label">${p.date}</text>`;
            }
        });

        return `
            <svg viewBox="0 0 ${width} ${height}" class="price-history-svg" preserveAspectRatio="none" role="img" aria-label="Commodity price history chart">
                <defs>
                    <linearGradient id="chartGradientFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stop-color="#00f0ff" stop-opacity="0.35" />
                        <stop offset="100%" stop-color="#00f0ff" stop-opacity="0.0" />
                    </linearGradient>
                </defs>

                <!-- Gridlines -->
                <line x1="${padLeft}" y1="${padTop}" x2="${width - padRight}" y2="${padTop}" class="chart-gridline" />
                <line x1="${padLeft}" y1="${padTop + chartH / 2}" x2="${width - padRight}" y2="${padTop + chartH / 2}" class="chart-gridline" />
                <line x1="${padLeft}" y1="${padTop + chartH}" x2="${width - padRight}" y2="${padTop + chartH}" class="chart-gridline" />

                <!-- Y Axis labels -->
                <text x="${padLeft - 8}" y="${padTop + 4}" text-anchor="end" class="chart-axis-label">$${Math.round(maxP)}</text>
                <text x="${padLeft - 8}" y="${padTop + chartH}" text-anchor="end" class="chart-axis-label">$${Math.round(minP)}</text>

                <!-- Area fill & Line path -->
                <path d="${areaD}" fill="url(#chartGradientFill)" />
                <path d="${pathD}" fill="none" stroke="#00f0ff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="chart-line" />

                <!-- Data point dots -->
                ${dotsHtml}

                <!-- X Axis date labels -->
                ${xLabelsHtml}
            </svg>
        `;
    }

    escapeHtml(str) {
        if (!str) return '';
        return String(str).replace(/[&<>"']/g, (m) => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
        }[m]));
    }
}

// Global instance
window.MarketService = MarketService;
window.marketService = new MarketService();
