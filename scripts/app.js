/**
 * 3D Element Explorer - Main Application Coordinator
 * State management, view routing, global search with autocomplete, and keyboard shortcuts
 */

document.addEventListener('DOMContentLoaded', () => {
    // Check elements data availability
    if (typeof ELEMENTS_DATA === 'undefined' || !Array.isArray(ELEMENTS_DATA)) {
        console.error('3D Element Explorer: ELEMENTS_DATA is not defined!');
        return;
    }

    const elements = ELEMENTS_DATA;

    // View state
    let activeView = 'home'; // 'home', 'table', 'explorer', 'applications', 'market', 'compare', 'trends', 'quiz', 'about'
    let currentElementNumber = 6; // Carbon default

    // Component instances
    let periodicTableMain = null;
    let elementExplorer = null;
    let elementApplications = null;
    let elementMarket = null;
    let elementComparator = null;
    let periodicTrends = null;
    let chemistryQuiz = null;

    // DOM Elements
    const navLinks = document.querySelectorAll('.nav-link[data-view]');
    const viewSections = document.querySelectorAll('.view-section');
    const searchInput = document.getElementById('global-search-input');
    const searchDropdown = document.getElementById('search-dropdown-results');
    const btnRandom = document.getElementById('btn-random-element');
    const quickSearchTags = document.querySelectorAll('.quick-tag');

    // 1. Initialize Views and Components
    function init() {
        initPeriodicTableView();
        initExplorerView();
        initApplicationsView();
        initMarketView();
        initComparatorView();
        initTrendsView();
        initQuizView();
        initHomeDashboard();
        setupSearch();
        setupNavigation();
        setupKeyboardShortcuts();
        setupTeamInteractivity();

        // Check URL hash or default to home
        const initialHash = window.location.hash.replace('#', '');
        if (initialHash && ['home', 'table', 'explorer', 'applications', 'market', 'compare', 'trends', 'quiz', 'about'].includes(initialHash)) {
            switchView(initialHash);
        } else {
            switchView('home');
        }
    }

    // 2. Navigation & View Routing
    function switchView(viewName, elementNumber = null) {
        activeView = viewName;
        window.location.hash = viewName;

        // Update Nav UI
        navLinks.forEach(link => {
            const isMatch = link.getAttribute('data-view') === viewName;
            link.classList.toggle('is-active', isMatch);
            link.setAttribute('aria-selected', isMatch ? 'true' : 'false');
        });

        // Toggle View Containers
        viewSections.forEach(sec => {
            const isMatch = sec.id === `view-${viewName}`;
            sec.classList.toggle('is-active', isMatch);
            sec.style.display = isMatch ? 'block' : 'none';
        });

        // Window scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // View Specific Activations
        if (viewName === 'explorer') {
            const targetNum = elementNumber || currentElementNumber;
            currentElementNumber = targetNum;
            if (elementExplorer) {
                elementExplorer.loadElement(targetNum);
            }
        } else if (viewName === 'applications') {
            const targetNum = elementNumber || currentElementNumber;
            currentElementNumber = targetNum;
            if (elementApplications) {
                elementApplications.loadElement(targetNum);
            }
        } else if (viewName === 'market') {
            const targetNum = elementNumber || currentElementNumber;
            currentElementNumber = targetNum;
            if (elementMarket) {
                elementMarket.loadElement(targetNum);
            }
        } else if (viewName === 'table') {
            if (periodicTableMain) {
                periodicTableMain.setSelected(currentElementNumber);
            }
        } else if (viewName === 'compare') {
            if (elementComparator && elementNumber) {
                elementComparator.setComparedElements([currentElementNumber, elementNumber]);
            }
        }
    }

    // Expose globally for components
    window.switchAppView = switchView;

    function selectElement(elementOrNum) {
        const num = typeof elementOrNum === 'object' ? elementOrNum.number : parseInt(elementOrNum, 10);
        currentElementNumber = num;
        switchView('explorer', num);
    }

    // 3. Periodic Table View Controller
    function initPeriodicTableView() {
        const mount = document.getElementById('main-periodic-table-mount');
        if (!mount) return;

        periodicTableMain = new window.PeriodicTable(mount, {
            elements: elements,
            onSelectElement: (el) => selectElement(el),
            onHoverElement: (el, e) => showHoverPreviewTooltip(el, e),
            onLeaveElement: () => hideHoverPreviewTooltip()
        });

        // Filter chips on Periodic Table view
        const catFilterBtns = document.querySelectorAll('.pt-filter-cat');
        catFilterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                catFilterBtns.forEach(b => b.classList.remove('is-active'));
                btn.classList.add('is-active');
                const cat = btn.getAttribute('data-filter');
                if (periodicTableMain) periodicTableMain.setCategoryFilter(cat);
            });
        });

        // State filter buttons
        const stateFilterBtns = document.querySelectorAll('.pt-filter-state');
        stateFilterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                stateFilterBtns.forEach(b => b.classList.remove('is-active'));
                btn.classList.add('is-active');
                const state = btn.getAttribute('data-state');
                if (periodicTableMain) periodicTableMain.setStateFilter(state);
            });
        });

        // Temperature Slider
        const tempSlider = document.getElementById('pt-temp-slider');
        const tempDisplayK = document.getElementById('temp-display-k');
        const tempDisplayC = document.getElementById('temp-display-c');

        if (tempSlider) {
            tempSlider.addEventListener('input', (e) => {
                const tempK = parseFloat(e.target.value);
                const tempC = Math.round(tempK - 273.15);
                if (tempDisplayK) tempDisplayK.textContent = `${tempK} K`;
                if (tempDisplayC) tempDisplayC.textContent = `(${tempC} °C)`;
                if (periodicTableMain) periodicTableMain.setTemperature(tempK);
            });
        }

        // Heatmap property selector
        const heatmapSelect = document.getElementById('pt-heatmap-select');
        if (heatmapSelect) {
            heatmapSelect.addEventListener('change', (e) => {
                const prop = e.target.value === 'none' ? null : e.target.value;
                if (periodicTableMain) periodicTableMain.setHeatmapProperty(prop);
                const legend = document.getElementById('pt-heatmap-legend');
                if (legend) legend.style.display = prop ? 'flex' : 'none';
            });
        }
    }

    // 4. Element Explorer View
    function initExplorerView() {
        const mount = document.getElementById('element-explorer-mount');
        if (!mount) return;

        elementExplorer = new window.ElementExplorer(mount, {
            elements: elements,
            onSelectOtherElement: (num) => selectElement(num),
            onOpenApplications: (num) => switchView('applications', num),
            onOpenMarket: (num) => switchView('market', num)
        });

        // Load initial element
        elementExplorer.loadElement(currentElementNumber);
    }

    // 4b. Applications View (Requirement 2)
    function initApplicationsView() {
        const mount = document.getElementById('element-applications-mount');
        if (!mount) return;

        elementApplications = new window.ElementApplications(mount, {
            elements: elements,
            onSelectElement: (el) => selectElement(el),
            onExploreIn3D: (num) => selectElement(num),
            onOpenMarket: (num) => switchView('market', num)
        });
    }

    // 4c. Element Market View (Requirement 2)
    function initMarketView() {
        const mount = document.getElementById('element-market-mount');
        if (!mount) return;

        elementMarket = new window.ElementMarket(mount, {
            elements: elements,
            onSelectElement: (el) => selectElement(el),
            onExploreIn3D: (num) => selectElement(num),
            onOpenApplications: (num) => switchView('applications', num)
        });
    }

    // 5. Comparator View
    function initComparatorView() {
        const mount = document.getElementById('element-comparator-mount');
        if (!mount) return;

        elementComparator = new window.ElementComparator(mount, {
            elements: elements,
            onSelectElement: (el) => selectElement(el)
        });
    }

    // 6. Trends View
    function initTrendsView() {
        const mount = document.getElementById('periodic-trends-mount');
        if (!mount) return;

        periodicTrends = new window.PeriodicTrends(mount, {
            elements: elements,
            onSelectElement: (el) => selectElement(el)
        });
    }

    // 7. Quiz View
    function initQuizView() {
        const mount = document.getElementById('chemistry-quiz-mount');
        if (!mount) return;

        chemistryQuiz = new window.ChemistryQuiz(mount, {
            elements: elements,
            onSelectElement: (el) => selectElement(el)
        });
    }

    // 8. Home Dashboard View
    function initHomeDashboard() {
        // Featured Element of the day
        const featuredCard = document.getElementById('home-featured-card');
        if (featuredCard) {
            // Pick an intriguing element e.g. Gold (79), Carbon (6), Titanium (22), or Uranium (92)
            const todayIndex = (new Date().getDate() % 10);
            const featuredList = [6, 29, 79, 80, 26, 92, 11, 47, 8, 2];
            const featuredNum = featuredList[todayIndex] || 6;
            const featEl = elements.find(e => e.number === featuredNum) || elements[5];

            featuredCard.innerHTML = `
                <div class="feat-box cat-${getCatSlug(featEl.category)}">
                    <div class="feat-badge-row">
                        <span class="feat-tag">Featured Element</span>
                        <span class="feat-cat">${featEl.category}</span>
                    </div>
                    <div class="feat-main">
                        <div class="feat-symbol-box">
                            <span class="feat-z">${featEl.number}</span>
                            <span class="feat-sym">${featEl.symbol}</span>
                            <span class="feat-mass">${typeof featEl.atomicMass === 'number' ? featEl.atomicMass.toFixed(2) : featEl.atomicMass} u</span>
                        </div>
                        <div class="feat-content">
                            <h3 class="feat-name">${featEl.name}</h3>
                            <p class="feat-summary">${featEl.summary ? featEl.summary.slice(0, 180) + '...' : ''}</p>
                            <div class="feat-fact">
                                <span class="feat-fact-icon">✦</span>
                                <span>${(featEl.interestingFacts && featEl.interestingFacts[0]) || featEl.appearance}</span>
                            </div>
                        </div>
                    </div>
                    <button class="btn-explore-feat" data-number="${featEl.number}">
                        Explore ${featEl.name} in 3D ➔
                    </button>
                </div>
            `;

            const btnFeat = featuredCard.querySelector('.btn-explore-feat');
            if (btnFeat) {
                btnFeat.addEventListener('click', () => {
                    selectElement(featEl.number);
                });
            }
        }

        // Quick Category Cards click handler on Home
        const homeCatCards = document.querySelectorAll('.home-cat-card');
        homeCatCards.forEach(card => {
            card.addEventListener('click', () => {
                const cat = card.getAttribute('data-category');
                switchView('table');
                if (periodicTableMain) {
                    periodicTableMain.setCategoryFilter(cat);
                    const filterBtn = document.querySelector(`.pt-filter-cat[data-filter="${cat}"]`);
                    if (filterBtn) {
                        document.querySelectorAll('.pt-filter-cat').forEach(b => b.classList.remove('is-active'));
                        filterBtn.classList.add('is-active');
                    }
                }
            });
        });

        // Quick Action Buttons on Hero
        const btnHeroExplore = document.getElementById('btn-hero-explore');
        if (btnHeroExplore) {
            btnHeroExplore.addEventListener('click', () => switchView('table'));
        }

        const btnHeroCompare = document.getElementById('btn-hero-compare');
        if (btnHeroCompare) {
            btnHeroCompare.addEventListener('click', () => switchView('compare'));
        }
    }

    // 9. Prominent Search Bar with Autocomplete
    function setupSearch() {
        if (!searchInput || !searchDropdown) return;

        let selectedResultIndex = -1;

        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.trim().toLowerCase();
            if (!query) {
                searchDropdown.style.display = 'none';
                searchDropdown.innerHTML = '';
                return;
            }

            const results = searchElements(query);
            renderSearchResults(results, query);
        });

        searchInput.addEventListener('keydown', (e) => {
            const items = searchDropdown.querySelectorAll('.search-item');
            if (items.length === 0) return;

            if (e.key === 'ArrowDown') {
                e.preventDefault();
                selectedResultIndex = (selectedResultIndex + 1) % items.length;
                updateSelectedResult(items);
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                selectedResultIndex = (selectedResultIndex - 1 + items.length) % items.length;
                updateSelectedResult(items);
            } else if (e.key === 'Enter') {
                e.preventDefault();
                if (selectedResultIndex >= 0 && items[selectedResultIndex]) {
                    items[selectedResultIndex].click();
                } else if (items[0]) {
                    items[0].click();
                }
            } else if (e.key === 'Escape') {
                searchDropdown.style.display = 'none';
            }
        });

        document.addEventListener('click', (e) => {
            if (!searchInput.contains(e.target) && !searchDropdown.contains(e.target)) {
                searchDropdown.style.display = 'none';
            }
        });

        // Quick search tags (Carbon, C, 6, etc.)
        quickSearchTags.forEach(tag => {
            tag.addEventListener('click', () => {
                const query = tag.getAttribute('data-query');
                if (searchInput) {
                    searchInput.value = query;
                    searchInput.focus();
                    const results = searchElements(query.toLowerCase());
                    renderSearchResults(results, query.toLowerCase());
                }
            });
        });
    }

    function searchElements(query) {
        return elements.filter(el => {
            const numStr = el.number.toString();
            const nameStr = el.name.toLowerCase();
            const symStr = el.symbol.toLowerCase();
            const hasAppMatch = el.applications && el.applications.some(a => 
                (a.title && a.title.toLowerCase().includes(query)) ||
                (a.category && a.category.toLowerCase().includes(query)) ||
                (a.products && a.products.some(p => p.toLowerCase().includes(query)))
            );

            return numStr === query ||
                   symStr === query ||
                   nameStr.startsWith(query) ||
                   symStr.startsWith(query) ||
                   nameStr.includes(query) ||
                   hasAppMatch;
        }).sort((a, b) => {
            // Prioritize exact atomic number or exact symbol match
            const queryNum = parseInt(query, 10);
            if (a.number === queryNum) return -1;
            if (b.number === queryNum) return 1;
            if (a.symbol.toLowerCase() === query) return -1;
            if (b.symbol.toLowerCase() === query) return 1;
            if (a.name.toLowerCase().startsWith(query)) return -1;
            if (b.name.toLowerCase().startsWith(query)) return 1;
            return a.number - b.number;
        }).slice(0, 8);
    }

    function renderSearchResults(results, query) {
        if (!searchDropdown) return;

        if (results.length === 0) {
            searchDropdown.innerHTML = `
                <div class="search-empty">
                    <span>🔍 No chemical element found matching "<strong>${escapeHtml(query)}</strong>"</span>
                    <small>Try searching by element name (e.g. Carbon), symbol (C), atomic number (6), or application.</small>
                </div>
            `;
            searchDropdown.style.display = 'block';
            return;
        }

        let html = '';
        results.forEach((el, index) => {
            const catClass = getCatSlug(el.category);
            const marketSummary = el.marketValue || (el.market && el.market.displayPrice) || 'N/A';
            html += `
                <div class="search-item" data-number="${el.number}" role="option">
                    <div class="s-sym-box cat-${catClass}">
                        <span class="s-z">${el.number}</span>
                        <span class="s-sym">${el.symbol}</span>
                    </div>
                    <div class="s-info">
                        <div class="s-name-row">
                            <span class="s-name">${highlightMatch(el.name, query)}</span>
                            <span class="s-cat">${el.category}</span>
                        </div>
                        <div class="s-meta">
                            <span>Period ${el.period}</span>
                            <span>•</span>
                            <span>Group ${el.group || '—'}</span>
                            <span>•</span>
                            <span>Market: ${marketSummary}</span>
                        </div>
                    </div>
                    <span class="s-arrow">➔</span>
                </div>
            `;
        });

        searchDropdown.innerHTML = html;
        searchDropdown.style.display = 'block';

        const items = searchDropdown.querySelectorAll('.search-item');
        items.forEach(item => {
            item.addEventListener('click', () => {
                const num = parseInt(item.getAttribute('data-number'), 10);
                searchDropdown.style.display = 'none';
                if (searchInput) searchInput.value = '';
                selectElement(num);
            });
        });
    }

    function updateSelectedResult(items) {
        items.forEach((item, i) => {
            item.classList.toggle('is-selected', i === selectedResultIndex);
            if (i === selectedResultIndex) {
                item.scrollIntoView({ block: 'nearest' });
            }
        });
    }

    function highlightMatch(text, query) {
        if (!query) return text;
        const idx = text.toLowerCase().indexOf(query);
        if (idx === -1) return text;
        return text.substring(0, idx) + '<mark>' + text.substring(idx, idx + query.length) + '</mark>' + text.substring(idx + query.length);
    }

    function escapeHtml(str) {
        return str.replace(/[&<>"']/g, (m) => ({
            '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#039;'
        }[m]));
    }

    // 10. Navigation Listeners
    function setupNavigation() {
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const view = link.getAttribute('data-view');
                switchView(view);
            });
        });

        // Random Element Button
        if (btnRandom) {
            btnRandom.addEventListener('click', () => {
                const randNum = Math.floor(Math.random() * 118) + 1;
                selectElement(randNum);
            });
        }
    }

    // 11. Keyboard Shortcuts
    function setupKeyboardShortcuts() {
        document.addEventListener('keydown', (e) => {
            // '/' or Ctrl+K / Cmd+K to focus search
            if ((e.key === '/' || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) && document.activeElement !== searchInput) {
                e.preventDefault();
                if (searchInput) {
                    searchInput.focus();
                    searchInput.select();
                }
            }
        });
    }

    // 12. Hover Preview Tooltip on Periodic Table (Requirement 8)
    const hoverTooltip = document.getElementById('pt-hover-tooltip');

    function showHoverPreviewTooltip(el, event) {
        if (!hoverTooltip) return;

        const mass = typeof el.atomicMass === 'number' ? el.atomicMass.toFixed(2) : el.atomicMass;
        const marketVal = el.marketValue || (el.market && el.market.displayPrice) || 'N/A';
        hoverTooltip.innerHTML = `
            <div class="tt-head cat-${getCatSlug(el.category)}">
                <span class="tt-num">#${el.number}</span>
                <span class="tt-sym">${el.symbol}</span>
                <span class="tt-name">${el.name}</span>
            </div>
            <div class="tt-body">
                <div class="tt-row"><span>Category:</span><strong>${el.category}</strong></div>
                <div class="tt-row"><span>Atomic Mass:</span><strong>${mass} u</strong></div>
                <div class="tt-row"><span>Standard State:</span><strong>${el.stateAtSTP || 'Solid'}</strong></div>
                <div class="tt-row"><span>Market Value:</span><strong class="tt-market-value">${marketVal}</strong></div>
                <div class="tt-row"><span>Electrons:</span><strong>${(el.shells || []).join(', ')}</strong></div>
            </div>
        `;

        hoverTooltip.style.display = 'block';

        const x = Math.min(window.innerWidth - 260, event.clientX + 15);
        const y = Math.min(window.innerHeight - 190, event.clientY + 15);
        hoverTooltip.style.left = `${x}px`;
        hoverTooltip.style.top = `${y}px`;
    }

    function hideHoverPreviewTooltip() {
        if (hoverTooltip) {
            hoverTooltip.style.display = 'none';
        }
    }

    function getCatSlug(cat) {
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

    // 13. Meet Our Team Interactive Cards & Detail Panel
    function setupTeamInteractivity() {
        const teamCards = document.querySelectorAll('.team-member-card');
        const detailPanel = document.getElementById('team-detail-panel');
        const panelName = document.getElementById('panel-name');
        const panelInitials = document.getElementById('panel-initials');
        const panelSymbol = document.getElementById('panel-symbol');
        const panelMsg = document.getElementById('panel-msg');
        const panelAvatar = document.getElementById('panel-avatar-circle');
        const btnClose = document.getElementById('btn-close-team-panel');

        function openMember(card) {
            const name = card.getAttribute('data-member');
            const initials = card.getAttribute('data-initials');
            const symbol = card.getAttribute('data-symbol');
            const color = card.getAttribute('data-color') || '#00f0ff';

            teamCards.forEach(c => {
                c.classList.remove('is-active-member');
                c.setAttribute('aria-expanded', 'false');
            });
            card.classList.add('is-active-member');
            card.setAttribute('aria-expanded', 'true');

            if (panelName) panelName.textContent = name;
            if (panelInitials) panelInitials.textContent = initials;
            if (panelSymbol) panelSymbol.textContent = symbol;
            if (panelMsg) panelMsg.textContent = "Proud contributor to the 3D Element Explorer Chemistry project.";
            if (panelAvatar) {
                panelAvatar.style.borderColor = color;
                panelAvatar.style.boxShadow = `0 0 20px ${color}55`;
            }

            if (detailPanel) {
                detailPanel.style.display = 'block';
                detailPanel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }
        }

        teamCards.forEach(card => {
            card.addEventListener('click', () => openMember(card));
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openMember(card);
                }
            });
        });

        if (btnClose) {
            btnClose.addEventListener('click', () => {
                if (detailPanel) detailPanel.style.display = 'none';
                teamCards.forEach(c => {
                    c.classList.remove('is-active-member');
                    c.setAttribute('aria-expanded', 'false');
                });
            });
        }
    }

    // Launch application
    init();
});
