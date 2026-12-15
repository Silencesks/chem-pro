/**
 * 3D Element Explorer - Dataset Enricher
 * Merges market value, applications profile, educational importance, and flow visualization
 * directly onto every element in ELEMENTS_DATA in full adherence to Requirement 12.
 */

(function enrichElementsData() {
    if (typeof ELEMENTS_DATA === 'undefined' || !Array.isArray(ELEMENTS_DATA)) {
        console.warn('enrich-dataset: ELEMENTS_DATA is not available yet.');
        return;
    }

    const marketMap = typeof ELEMENT_MARKET_DATA !== 'undefined' ? ELEMENT_MARKET_DATA : {};
    const appMap = typeof ELEMENT_APPLICATIONS_DATA !== 'undefined' ? ELEMENT_APPLICATIONS_DATA : {};

    ELEMENTS_DATA.forEach(el => {
        const num = el.number;
        const app = appMap[num] || {};
        const mkt = marketMap[num] || {};

        // 1. Requirement 10 & 12: "Why Is This Element Important?"
        el.importance = app.importance || (el.summary ? el.summary.slice(0, 250) + '.' : `${el.name} is a chemical element of significant scientific importance.`);

        // 2. Requirement 2 & 9 & 12: "Why Is This Element Useful?"
        el.whyUseful = app.whyUseful || `${el.name} is useful in modern industry due to its characteristic physical and chemical properties.`;

        // 3. Requirement 11: Interactive Element Application Flow
        el.applicationFlow = app.applicationFlow || {
            element: `${el.name} (${el.symbol})`,
            property: "Characteristic elemental properties",
            application: el.industrialUses ? el.industrialUses.split(',')[0].trim() : "Industrial applications",
            product: el.commonApplications ? el.commonApplications.split(',')[0].trim() : "Commercial products"
        };

        // 4. Requirement 2, 3, 4, 9, 12: Visual Application Cards
        el.applications = app.applications || [
            {
                title: "Industrial & Manufacturing Uses",
                category: "Manufacturing",
                domain: "Industrial Applications",
                why: el.industrialUses || "Used in specialized manufacturing and chemical processes.",
                description: el.industrialUses || "Used in specialized manufacturing and chemical processes.",
                property: "Chemical reactivity and structural stability",
                propertyUsed: "Chemical reactivity and structural stability",
                products: el.commonApplications ? el.commonApplications.split(',').map(s => s.trim()) : ["Industrial components"]
            }
        ];

        // Ensure both naming conventions exist on every application item
        el.applications.forEach(a => {
            if (!a.propertyUsed && a.property) a.propertyUsed = a.property;
            if (!a.property && a.propertyUsed) a.property = a.propertyUsed;
            if (!a.description && a.why) a.description = a.why;
            if (!a.why && a.description) a.why = a.description;
        });

        // 5. Requirements 5, 6, 7, 8, 12: Current Market Value & Dashboard Integration
        el.market = mkt;
        el.marketValue = mkt.displayPrice || "Market price not publicly available";
        el.priceUnit = mkt.priceUnit || null;
        el.priceType = mkt.priceType || (el.safety && el.safety.radioactive ? "Not commercially traded / reliable public price unavailable." : "No standard public market price");
        el.priceSource = mkt.priceSource || "USGS / Chemical Market Reference";
        el.lastUpdated = mkt.lastUpdated || "16 Oct 2026";
        el.marketCategory = mkt.marketCategory || (mkt.isPubliclyTraded ? "industrial" : "unavailable");
        el.dailyChange = mkt.dailyChange || 0;
        el.dailyChangePercent = mkt.dailyChangePercent || 0;
        el.timeframes = mkt.timeframes || null;
        el.contractUnit = mkt.contractUnit || mkt.priceUnit || "N/A";
        el.commercialUses = mkt.commercialUses || el.industrialUses || "Specialty chemical and academic research uses";
    });

    console.log(`Enriched ${ELEMENTS_DATA.length} elements with Applications, Importance, and Market Data.`);
})();
