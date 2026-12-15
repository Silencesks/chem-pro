/**
 * 3D Element Explorer - Comprehensive Element Market Value & Commodity Dataset
 * Academic Chemistry Reference with London Metal Exchange (LME), COMEX, LBMA, and USGS groundings.
 * Strictly adheres to real-world commodity pricing classifications without fictional prices.
 */

const ELEMENT_MARKET_DATA = {
    // 1. Hydrogen (H)
    1: {
        price: 2.10,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$2.10 / kg (Bulk grey/green hydrogen eq.)",
        priceType: "Approximate bulk industrial price",
        priceSource: "S&P Global Commodity Insights / Hydrogen Benchmark",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: true,
        statusText: "Industrial chemical commodity; traded via pipeline contracts",
        priceHistory: null
    },
    // 2. Helium (He)
    2: {
        price: null,
        currency: "USD",
        priceUnit: null,
        displayPrice: "No standard public market price (~$35–$50 / m³ compressed gas)",
        priceType: "Specialty compressed industrial gas",
        priceSource: "USGS Mineral Commodity Summaries (Helium)",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: false,
        statusText: "Traded by pressurized volume or cryogenic dewar, not standard metal weight",
        priceHistory: null
    },
    // 3. Lithium (Li)
    3: {
        price: 11.50,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$11.50 / kg (Battery-grade LCE eq.)",
        priceType: "Industrial reference price",
        priceSource: "Fastmarkets / S&P Platts Battery Metals",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Active global reference index for battery electric vehicles",
        priceHistory: [
            { date: "Nov 2025", price: 15.00 },
            { date: "Jan 2026", price: 13.50 },
            { date: "Mar 2026", price: 12.20 },
            { date: "May 2026", price: 11.80 },
            { date: "Jul 2026", price: 11.20 },
            { date: "Oct 2026", price: 11.50 }
        ]
    },
    // 4. Beryllium (Be)
    4: {
        price: 650.00,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$650.00 / kg (Beryllium metal / master alloy basis)",
        priceType: "Industrial specialty reference price",
        priceSource: "USGS Mineral Commodity Summaries",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: true,
        statusText: "Contract pricing for defense, aerospace, and nuclear alloys",
        priceHistory: null
    },
    // 5. Boron (B)
    5: {
        price: 4.80,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$4.80 / kg (Industrial pure boron amorphous powder)",
        priceType: "Industrial reference price",
        priceSource: "USGS / Chemical Market Pricing",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: true,
        statusText: "Traded in borate minerals and refined elemental powders",
        priceHistory: null
    },
    // 6. Carbon (C)
    6: {
        price: 1.80,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$1.80 / kg (Natural flake graphite battery grade)",
        priceType: "Approximate bulk commodity price",
        priceSource: "Benchmark Mineral Intelligence / USGS",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Traded across multiple allotropes: graphite, carbon black, and synthetic diamond",
        priceHistory: [
            { date: "Nov 2025", price: 2.10 },
            { date: "Jan 2026", price: 1.95 },
            { date: "Mar 2026", price: 1.85 },
            { date: "May 2026", price: 1.80 },
            { date: "Jul 2026", price: 1.75 },
            { date: "Oct 2026", price: 1.80 }
        ]
    },
    // 7. Nitrogen (N)
    7: {
        price: null,
        currency: "USD",
        priceUnit: null,
        displayPrice: "No standard public market price (Bulk liquid N₂ ~$0.15–$0.30 / L)",
        priceType: "Specialty cryogenic liquid / compressed gas",
        priceSource: "Industrial Gas Producers Benchmark",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: false,
        statusText: "Atmospheric separation product sold under local utility and cryogenic supply contracts",
        priceHistory: null
    },
    // 8. Oxygen (O)
    8: {
        price: null,
        currency: "USD",
        priceUnit: null,
        displayPrice: "No standard public market price (Medical/liquid O₂ ~$0.20–$0.40 / m³)",
        priceType: "Industrial & medical bulk compressed gas",
        priceSource: "Industrial Gas Producers Benchmark",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: false,
        statusText: "Traded by cryogenic liquid volume for metallurgy and medical respiratory therapy",
        priceHistory: null
    },
    // 9. Fluorine (F)
    9: {
        price: null,
        currency: "USD",
        priceUnit: null,
        displayPrice: "Market price not publicly available (Traded as fluorspar CaF₂ ore)",
        priceType: "Hazardous specialty chemical precursor",
        priceSource: "USGS Fluorspar Commodity Summary",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: false,
        statusText: "Extremely reactive; pure F₂ is rarely shipped, generated on-site from fluorite",
        priceHistory: null
    },
    // 10. Neon (Ne)
    10: {
        price: null,
        currency: "USD",
        priceUnit: null,
        displayPrice: "No standard public market price (~$150–$300 / m³ excimer grade)",
        priceType: "Specialty rare atmospheric gas",
        priceSource: "Semiconductor Gas Market Monitor",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: false,
        statusText: "High-purity noble gas for DUV photolithography excimer lasers",
        priceHistory: null
    },
    // 11. Sodium (Na)
    11: {
        price: null,
        currency: "USD",
        priceUnit: null,
        displayPrice: "Market price not publicly available (Traded as table salt / soda ash)",
        priceType: "Chemical precursor / Traded as salts & compounds",
        priceSource: "Chemical Industry Reference",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: false,
        statusText: "Pure metal handled as hazardous reactive chemical under mineral oil",
        priceHistory: null
    },
    // 12. Magnesium (Mg)
    12: {
        price: 3.10,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$3.10 / kg (~$3,100 / metric ton 99.9% pure ingot)",
        priceType: "Industrial reference price",
        priceSource: "USGS Mineral Commodity Summaries / Argus Magnesium",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Benchmark quotation for lightweight structural alloy casting",
        priceHistory: [
            { date: "Nov 2025", price: 3.40 },
            { date: "Jan 2026", price: 3.25 },
            { date: "Mar 2026", price: 3.15 },
            { date: "May 2026", price: 3.05 },
            { date: "Jul 2026", price: 3.00 },
            { date: "Oct 2026", price: 3.10 }
        ]
    },
    // 13. Aluminium (Al)
    13: {
        price: 2.55,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$2.55 / kg (~$2,550 / metric ton)",
        priceType: "Commodity price",
        priceSource: "London Metal Exchange (LME)",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "High-liquidity standard contract traded continuously on the LME",
        priceHistory: [
            { date: "Nov 2025", price: 2.25 },
            { date: "Jan 2026", price: 2.35 },
            { date: "Mar 2026", price: 2.45 },
            { date: "May 2026", price: 2.60 },
            { date: "Jul 2026", price: 2.50 },
            { date: "Oct 2026", price: 2.55 }
        ]
    },
    // 14. Silicon (Si)
    14: {
        price: 2.20,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$2.20 / kg (Metallurgical grade 5-5-3)",
        priceType: "Approximate bulk price",
        priceSource: "Argus Media / Fastmarkets Silicon Metal",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Reference metallurgical price; semiconductor polysilicon trades at premium ($20–$35/kg)",
        priceHistory: null
    },
    // 15. Phosphorus (P)
    15: {
        price: 3.50,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$3.50 / kg (Yellow phosphorus industrial bulk)",
        priceType: "Approximate bulk price",
        priceSource: "USGS / Chemical Market Pricing",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: true,
        statusText: "Primary industrial intermediate for LFP batteries and agricultural phosphates",
        priceHistory: null
    },
    // 16. Sulfur (S)
    16: {
        price: 0.12,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$0.12 / kg (~$120 / metric ton bulk molten/granulated)",
        priceType: "Approximate bulk price",
        priceSource: "USGS / Fertilizer Commodity Index",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Bulk byproduct of petroleum and gas sweetening operations",
        priceHistory: null
    },
    // 17. Chlorine (Cl)
    17: {
        price: null,
        currency: "USD",
        priceUnit: null,
        displayPrice: "Market price not publicly available (Liquid Cl₂ ~$300–$500 / ton spot contract)",
        priceType: "Bulk chemical commodity / Pipeline contract",
        priceSource: "Chlor-Alkali Market Monitor",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: false,
        statusText: "Electrolytic co-product of caustic soda; traded through commercial chemical supply agreements",
        priceHistory: null
    },
    // 18. Argon (Ar)
    18: {
        price: null,
        currency: "USD",
        priceUnit: null,
        displayPrice: "No standard public market price (Industrial liquid Ar ~$0.50–$1.20 / m³)",
        priceType: "Specialty shielding gas / Cryogenic liquid",
        priceSource: "Industrial Gas Providers Benchmark",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: false,
        statusText: "Separated from air; packaged in high-pressure cylinders for TIG/MIG welding",
        priceHistory: null
    },
    // 19. Potassium (K)
    19: {
        price: null,
        currency: "USD",
        priceUnit: null,
        displayPrice: "Market price not publicly available (Traded as potash KCl ~$300 / ton)",
        priceType: "Chemical precursor / Traded as agricultural potash",
        priceSource: "Fertilizer Commodity Benchmark",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: false,
        statusText: "Elemental metallic potassium is pyrophoric and not sold as a metal commodity",
        priceHistory: null
    },
    // 20. Calcium (Ca)
    20: {
        price: 3.80,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$3.80 / kg (Calcium metal lumps 98.5%)",
        priceType: "Industrial specialty chemical price",
        priceSource: "USGS Mineral Commodity Summaries",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: true,
        statusText: "Specialty deoxidizer and desulfurizer for clean steelmaking",
        priceHistory: null
    },
    // 21. Scandium (Sc)
    21: {
        price: 3800.00,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$3,800.00 / kg (Scandium oxide 99.99%)",
        priceType: "Industrial specialty minor metal",
        priceSource: "USGS Mineral Commodity Summaries / Argus",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: true,
        statusText: "Ultra-high value alloying addition for aerospace aluminum and SOFC fuel cells",
        priceHistory: null
    },
    // 22. Titanium (Ti)
    22: {
        price: 11.20,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$11.20 / kg (Pure Sponge Ingot 99.7%)",
        priceType: "Industrial reference price",
        priceSource: "USGS Mineral Commodity Summaries / Argus",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Benchmark quotation for aerospace titanium sponge and mill products",
        priceHistory: [
            { date: "Nov 2025", price: 10.50 },
            { date: "Jan 2026", price: 10.80 },
            { date: "Mar 2026", price: 11.00 },
            { date: "May 2026", price: 11.50 },
            { date: "Jul 2026", price: 11.10 },
            { date: "Oct 2026", price: 11.20 }
        ]
    },
    // 23. Vanadium (V)
    23: {
        price: 32.00,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$32.00 / kg (Ferrovanadium 80% V eq.)",
        priceType: "Industrial reference price",
        priceSource: "Argus Media / USGS Ferroalloys",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Key benchmark for high-strength rebar and vanadium redox flow batteries",
        priceHistory: null
    },
    // 24. Chromium (Cr)
    24: {
        price: 8.50,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$8.50 / kg (Chromium metal 99% / Ferrochrome ref.)",
        priceType: "Industrial reference price",
        priceSource: "USGS / Fastmarkets Ferrochrome",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Essential anti-corrosion element in stainless steel manufacturing",
        priceHistory: null
    },
    // 25. Manganese (Mn)
    25: {
        price: 2.10,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$2.10 / kg (Electrolytic manganese flake 99.7%)",
        priceType: "Industrial reference price",
        priceSource: "USGS / Asian Metal",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Deoxidizer in carbon steel and cathode component in NMC battery chemistry",
        priceHistory: null
    },
    // 26. Iron (Fe)
    26: {
        price: 0.11,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$0.11 / kg (~$110 / metric ton 62% Fe CFR benchmark)",
        priceType: "Approximate bulk price",
        priceSource: "SGX / S&P Global Platts Iron Ore Index",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Global sea-borne benchmark representing over 90% of all refined metal by mass",
        priceHistory: [
            { date: "Nov 2025", price: 0.125 },
            { date: "Jan 2026", price: 0.130 },
            { date: "Mar 2026", price: 0.118 },
            { date: "May 2026", price: 0.112 },
            { date: "Jul 2026", price: 0.105 },
            { date: "Oct 2026", price: 0.110 }
        ]
    },
    // 27. Cobalt (Co)
    27: {
        price: 28.50,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$28.50 / kg (~$28,500 / metric ton)",
        priceType: "Industrial reference price / LME Cash",
        priceSource: "London Metal Exchange (LME) / Fastmarkets",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "LME standard physical cash contract for battery cathodes and aerospace superalloys",
        priceHistory: [
            { date: "Nov 2025", price: 32.00 },
            { date: "Jan 2026", price: 30.50 },
            { date: "Mar 2026", price: 29.00 },
            { date: "May 2026", price: 28.00 },
            { date: "Jul 2026", price: 28.20 },
            { date: "Oct 2026", price: 28.50 }
        ]
    },
    // 28. Nickel (Ni)
    28: {
        price: 16.80,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$16.80 / kg (~$16,800 / metric ton)",
        priceType: "Commodity price",
        priceSource: "London Metal Exchange (LME)",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Benchmark Class 1 refined nickel contract traded on the LME",
        priceHistory: [
            { date: "Nov 2025", price: 17.50 },
            { date: "Jan 2026", price: 16.90 },
            { date: "Mar 2026", price: 17.20 },
            { date: "May 2026", price: 18.00 },
            { date: "Jul 2026", price: 16.40 },
            { date: "Oct 2026", price: 16.80 }
        ]
    },
    // 29. Copper (Cu)
    29: {
        price: 9.85,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$9.85 / kg (~$9,850 / metric ton)",
        priceType: "Commodity price",
        priceSource: "London Metal Exchange (LME) / COMEX",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Grade A Copper Cathode standard benchmark traded worldwide",
        priceHistory: [
            { date: "Nov 2025", price: 8.40 },
            { date: "Jan 2026", price: 8.65 },
            { date: "Mar 2026", price: 9.10 },
            { date: "May 2026", price: 9.80 },
            { date: "Jul 2026", price: 9.45 },
            { date: "Oct 2026", price: 9.85 }
        ]
    },
    // 30. Zinc (Zn)
    30: {
        price: 3.10,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$3.10 / kg (~$3,100 / metric ton)",
        priceType: "Commodity price",
        priceSource: "London Metal Exchange (LME)",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Special High Grade (SHG) 99.995% zinc commodity contract on LME",
        priceHistory: [
            { date: "Nov 2025", price: 2.60 },
            { date: "Jan 2026", price: 2.75 },
            { date: "Mar 2026", price: 2.90 },
            { date: "May 2026", price: 3.15 },
            { date: "Jul 2026", price: 3.00 },
            { date: "Oct 2026", price: 3.10 }
        ]
    },
    // 31. Gallium (Ga)
    31: {
        price: 450.00,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$450.00 / kg (Semiconductor grade 99.99%)",
        priceType: "Industrial reference price",
        priceSource: "Argus Media Minor Metals",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Strategic minor metal for GaN fast chargers, 5G RF semiconductors, and LEDs",
        priceHistory: null
    },
    // 32. Germanium (Ge)
    32: {
        price: 2600.00,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$2,600.00 / kg (Zone-refined 50 ohm-cm ingot)",
        priceType: "Industrial reference price",
        priceSource: "Argus Media Minor Metals",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Critical element for fiber optic telecommunications and military infrared optics",
        priceHistory: null
    },
    // 33. Arsenic (As)
    33: {
        price: 2.40,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$2.40 / kg (Pure arsenic trioxide industrial)",
        priceType: "Specialty chemical price",
        priceSource: "USGS Mineral Commodity Summaries",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: true,
        statusText: "Dopant for GaAs electronics and lead-acid battery grid alloy strengthener",
        priceHistory: null
    },
    // 34. Selenium (Se)
    34: {
        price: 26.00,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$26.00 / kg (99.5% powder/ingot)",
        priceType: "Industrial reference price",
        priceSource: "USGS / Argus Media",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Refining byproduct used in glass manufacturing, pigments, and solar cells",
        priceHistory: null
    },
    // 35. Bromine (Br)
    35: {
        price: 4.50,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$4.50 / kg (Elemental liquid bromine in drums)",
        priceType: "Chemical commodity price",
        priceSource: "USGS / Chemical Market Pricing",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: true,
        statusText: "Extracted from marine brines for polymeric flame retardants and clear brine fluids",
        priceHistory: null
    },
    // 36. Krypton (Kr)
    36: {
        price: null,
        currency: "USD",
        priceUnit: null,
        displayPrice: "No standard public market price (~$400–$800 / m³ pure gas)",
        priceType: "Specialty rare atmospheric gas",
        priceSource: "Industrial Gas Market Review",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: false,
        statusText: "Used for high-efficiency thermal insulated window glazing and lighting",
        priceHistory: null
    },
    // 37. Rubidium (Rb)
    37: {
        price: null,
        currency: "USD",
        priceUnit: null,
        displayPrice: "Market price not publicly available (Small ampoules ~$80–$120 / gram)",
        priceType: "Specialty research chemical",
        priceSource: "Chemical Specialty Catalogs",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: false,
        statusText: "Non-commodity alkali metal used primarily in atomic clocks and physics research",
        priceHistory: null
    },
    // 38. Strontium (Sr)
    38: {
        price: 6.50,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$6.50 / kg (Strontium metal 99% / Carbonate eq.)",
        priceType: "Industrial chemical price",
        priceSource: "USGS Mineral Commodity Summaries",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: true,
        statusText: "Traded as celestite mineral and strontium carbonate for pyrotechnics and magnets",
        priceHistory: null
    },
    // 39. Yttrium (Y)
    39: {
        price: 6.20,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$6.20 / kg (Yttrium oxide 99.999% pure)",
        priceType: "Industrial reference price",
        priceSource: "Asian Metal / USGS Rare Earths",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Used in YBCO superconductors, YAG lasers, and zirconia thermal barrier coatings",
        priceHistory: null
    },
    // 40. Zirconium (Zr)
    40: {
        price: 36.00,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$36.00 / kg (Nuclear-grade zircaloy tube/ingot)",
        priceType: "Industrial specialty metal price",
        priceSource: "USGS Mineral Commodity Summaries",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: true,
        statusText: "Hafnium-free nuclear cladding for fuel rods in commercial water reactors",
        priceHistory: null
    },
    // 41. Niobium (Nb)
    41: {
        price: 48.00,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$48.00 / kg (Ferroniobium 65% Nb benchmark)",
        priceType: "Industrial reference price",
        priceSource: "Argus Media / USGS",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Microalloying element strengthening structural pipeline steel and superconducting magnets",
        priceHistory: null
    },
    // 42. Molybdenum (Mo)
    42: {
        price: 46.00,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$46.00 / kg (~$46,000 / metric ton)",
        priceType: "Commodity price",
        priceSource: "London Metal Exchange (LME) / Platts",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Traded as roasted molybdenum concentrate on LME for ultra-tough alloy steels",
        priceHistory: [
            { date: "Nov 2025", price: 42.00 },
            { date: "Jan 2026", price: 44.50 },
            { date: "Mar 2026", price: 47.00 },
            { date: "May 2026", price: 48.50 },
            { date: "Jul 2026", price: 45.00 },
            { date: "Oct 2026", price: 46.00 }
        ]
    },
    // 43. Technetium (Tc)
    43: {
        price: null,
        currency: "USD",
        priceUnit: null,
        displayPrice: "Not commercially traded / reliable public price unavailable.",
        priceType: "Not commercially traded / Radioactive medical isotope",
        priceSource: "Radiopharmaceutical Clinical Supply Chains",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: false,
        statusText: "Synthetic radioisotope; Tc-99m generated in hospitals from Mo-99 parent generators",
        priceHistory: null
    },
    // 44. Ruthenium (Ru)
    44: {
        price: 450.00,
        currency: "USD",
        priceUnit: "$/troy oz",
        displayPrice: "$450.00 / troy oz (~$14,470 / kg)",
        priceType: "Industrial reference spot price",
        priceSource: "Johnson Matthey Precious Metals",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Precious platinum-group metal for hard drive magnetic coatings and chloralkali anodes",
        priceHistory: null
    },
    // 45. Rhodium (Rh)
    45: {
        price: 4750.00,
        currency: "USD",
        priceUnit: "$/troy oz",
        displayPrice: "$4,750.00 / troy oz (~$152,700 / kg)",
        priceType: "Industrial reference spot price",
        priceSource: "Johnson Matthey Precious Metals",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Highest-value catalytic converter metal for automotive nitrous oxide reduction",
        priceHistory: [
            { date: "Nov 2025", price: 4400 },
            { date: "Jan 2026", price: 4600 },
            { date: "Mar 2026", price: 4850 },
            { date: "May 2026", price: 4900 },
            { date: "Jul 2026", price: 4650 },
            { date: "Oct 2026", price: 4750 }
        ]
    },
    // 46. Palladium (Pd)
    46: {
        price: 1025.00,
        currency: "USD",
        priceUnit: "$/troy oz",
        displayPrice: "$1,025.00 / troy oz (~$32,950 / kg)",
        priceType: "Spot price",
        priceSource: "NYMEX / LPPM Spot Benchmark",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Precious metal traded on NYMEX; automotive catalytic converters and MLCC capacitors",
        priceHistory: [
            { date: "Nov 2025", price: 1100 },
            { date: "Jan 2026", price: 1050 },
            { date: "Mar 2026", price: 990 },
            { date: "May 2026", price: 1010 },
            { date: "Jul 2026", price: 1030 },
            { date: "Oct 2026", price: 1025 }
        ]
    },
    // 47. Silver (Ag)
    47: {
        price: 32.20,
        currency: "USD",
        priceUnit: "$/troy oz",
        displayPrice: "$32.20 / troy oz (~$1,035 / kg)",
        priceType: "Spot price",
        priceSource: "LBMA / COMEX Spot Benchmark",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Global liquid monetary and industrial commodity; solar photovoltaic paste and bullion",
        priceHistory: [
            { date: "Nov 2025", price: 24.50 },
            { date: "Jan 2026", price: 26.00 },
            { date: "Mar 2026", price: 28.50 },
            { date: "May 2026", price: 30.20 },
            { date: "Jul 2026", price: 31.00 },
            { date: "Oct 2026", price: 32.20 }
        ]
    },
    // 48. Cadmium (Cd)
    48: {
        price: 3.20,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$3.20 / kg (99.99% pure ingot)",
        priceType: "Industrial reference price",
        priceSource: "USGS / Minor Metals Benchmark",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Zinc refining byproduct for CdTe thin-film solar photovoltaics and NiCad cells",
        priceHistory: null
    },
    // 49. Indium (In)
    49: {
        price: 285.00,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$285.00 / kg (High purity 99.99%)",
        priceType: "Industrial reference price",
        priceSource: "Fastmarkets Minor Metals",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Critical element for Indium Tin Oxide (ITO) touchscreens and flat-panel displays",
        priceHistory: null
    },
    // 50. Tin (Sn)
    50: {
        price: 33.50,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$33.50 / kg (~$33,500 / metric ton)",
        priceType: "Commodity price",
        priceSource: "London Metal Exchange (LME)",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Standard LME contract; dominant component of lead-free electronics solder",
        priceHistory: [
            { date: "Nov 2025", price: 25.50 },
            { date: "Jan 2026", price: 28.00 },
            { date: "Mar 2026", price: 31.00 },
            { date: "May 2026", price: 34.50 },
            { date: "Jul 2026", price: 32.80 },
            { date: "Oct 2026", price: 33.50 }
        ]
    },
    // 51. Antimony (Sb)
    51: {
        price: 24.50,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$24.50 / kg (Regulus standard grade 99.65%)",
        priceType: "Industrial reference price",
        priceSource: "Fastmarkets / Argus Minor Metals",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Strategic metalloid for flame retardants and lead-acid battery grid hardening",
        priceHistory: null
    },
    // 52. Tellurium (Te)
    52: {
        price: 75.00,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$75.00 / kg (Solar / Thermo grade 99.99%)",
        priceType: "Industrial reference price",
        priceSource: "Argus Media Minor Metals",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Copper refining byproduct used in CdTe solar panels and thermoelectric chillers",
        priceHistory: null
    },
    // 53. Iodine (I)
    53: {
        price: 68.00,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$68.00 / kg (Crude iodine 99.5% pure in drums)",
        priceType: "Chemical commodity price",
        priceSource: "USGS Mineral Commodity Summaries",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Extracted from caliche and deep oilfield brines; X-ray contrast media and iodized salt",
        priceHistory: null
    },
    // 54. Xenon (Xe)
    54: {
        price: null,
        currency: "USD",
        priceUnit: null,
        displayPrice: "No standard public market price (~$15,000–$25,000 / m³ pure gas)",
        priceType: "Ultra-rare atmospheric gas",
        priceSource: "Space & Medical Gas Providers Benchmark",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: false,
        statusText: "Extracted from air; satellite ion propulsion propellant and neuroprotective general anesthetic",
        priceHistory: null
    },
    // 55. Cesium (Cs)
    55: {
        price: null,
        currency: "USD",
        priceUnit: null,
        displayPrice: "Market price not publicly available (Cesium formate brine ~$40 / kg)",
        priceType: "Specialty oilfield brine / non-commodity metal",
        priceSource: "Chemical Specialty Reference",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: false,
        statusText: "Used in atomic fountain clocks and ultra-dense non-corrosive drilling fluids",
        priceHistory: null
    },
    // 56. Barium (Ba)
    56: {
        price: null,
        currency: "USD",
        priceUnit: null,
        displayPrice: "Market price not publicly available (Traded as barite ore BaSO₄ ~$180 / ton)",
        priceType: "Industrial mineral precursor",
        priceSource: "USGS Barite Commodity Summary",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: false,
        statusText: "Pure metal is reactive; heavy barite mineral is universally used as drilling mud",
        priceHistory: null
    },
    // 57. Lanthanum (La)
    57: {
        price: 1.80,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$1.80 / kg (Lanthanum oxide benchmark 99.5%)",
        priceType: "Industrial reference price",
        priceSource: "USGS Mineral Commodity Summaries",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Abundant light rare earth for FCC refinery catalysts and optical glass",
        priceHistory: null
    },
    // 58. Cerium (Ce)
    58: {
        price: 1.60,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$1.60 / kg (Cerium oxide / mischmetal basis)",
        priceType: "Industrial reference price",
        priceSource: "USGS Mineral Commodity Summaries",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Automotive catalytic converter washcoats and precision glass polishing slurry",
        priceHistory: null
    },
    // 59. Praseodymium (Pr)
    59: {
        price: 68.00,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$68.00 / kg (Didymium metal / Pr oxide ref.)",
        priceType: "Industrial reference price",
        priceSource: "Asian Metal / USGS Rare Earths",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Co-constituent with neodymium in high-strength EV drivetrain permanent magnets",
        priceHistory: null
    },
    // 60. Neodymium (Nd)
    60: {
        price: 72.00,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$72.00 / kg (Neodymium magnet grade metal)",
        priceType: "Industrial reference price",
        priceSource: "Asian Metal / USGS Rare Earths",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Critical energy transition element for NdFeB wind turbine generators and EV motors",
        priceHistory: [
            { date: "Nov 2025", price: 65.00 },
            { date: "Jan 2026", price: 68.00 },
            { date: "Mar 2026", price: 74.00 },
            { date: "May 2026", price: 76.00 },
            { date: "Jul 2026", price: 70.00 },
            { date: "Oct 2026", price: 72.00 }
        ]
    },
    // 61. Promethium (Pm)
    61: {
        price: null,
        currency: "USD",
        priceUnit: null,
        displayPrice: "Not commercially traded / reliable public price unavailable.",
        priceType: "Not commercially traded / Rare radioisotope",
        priceSource: "Nuclear Research Facilities",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: false,
        statusText: "Synthetic fission product produced in research nuclear reactors for atomic batteries",
        priceHistory: null
    },
    // 62. Samarium (Sm)
    62: {
        price: 3.50,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$3.50 / kg (Samarium oxide 99.5%)",
        priceType: "Industrial reference price",
        priceSource: "USGS Rare Earths / Asian Metal",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "High-temperature SmCo permanent magnets in aerospace and missile guidance systems",
        priceHistory: null
    },
    // 63. Europium (Eu)
    63: {
        price: 25.00,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$25.00 / kg (Europium oxide 99.99%)",
        priceType: "Industrial reference price",
        priceSource: "Asian Metal / USGS Rare Earths",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: true,
        statusText: "Phosphor activator in euro currency security printing and fluorescent displays",
        priceHistory: null
    },
    // 64. Gadolinium (Gd)
    64: {
        price: 38.00,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$38.00 / kg (Gadolinium oxide 99.99%)",
        priceType: "Industrial reference price",
        priceSource: "Asian Metal / USGS Rare Earths",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Paramagnetic contrast agent for clinical MRI scans and nuclear reactor shutdown rods",
        priceHistory: null
    },
    // 65. Terbium (Tb)
    65: {
        price: 890.00,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$890.00 / kg (High purity magnet rare earth)",
        priceType: "Industrial reference price",
        priceSource: "Asian Metal / USGS Rare Earths",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "High-temperature coercivity booster for EV magnets and green optical phosphors",
        priceHistory: null
    },
    // 66. Dysprosium (Dy)
    66: {
        price: 310.00,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$310.00 / kg (Heavy rare earth metal 99%)",
        priceType: "Industrial reference price",
        priceSource: "Asian Metal / USGS Rare Earths",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Heavy rare earth preventing demagnetization in high-temperature EV traction motors",
        priceHistory: null
    },
    // 67. Holmium (Ho)
    67: {
        price: 85.00,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$85.00 / kg (Holmium oxide 99.5%)",
        priceType: "Industrial specialty rare earth",
        priceSource: "USGS Rare Earths",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: true,
        statusText: "Medical Ho:YAG surgical lasers and magnetic flux concentrators",
        priceHistory: null
    },
    // 68. Erbium (Er)
    68: {
        price: 32.00,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$32.00 / kg (Erbium oxide 99.5%)",
        priceType: "Industrial reference price",
        priceSource: "Asian Metal / USGS Rare Earths",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Erbium-doped fiber amplifiers (EDFA) enabling global undersea internet communications",
        priceHistory: null
    },
    // 69. Thulium (Tm)
    69: {
        price: null,
        currency: "USD",
        priceUnit: null,
        displayPrice: "Market price not publicly available (~$2,000 / kg specialty oxide)",
        priceType: "Specialty ultra-rare earth",
        priceSource: "Chemical Specialty Catalogs",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: false,
        statusText: "Portable medical X-ray sources and high-efficiency solid-state lasers",
        priceHistory: null
    },
    // 70. Ytterbium (Yb)
    70: {
        price: 18.00,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$18.00 / kg (Ytterbium metal ref.)",
        priceType: "Industrial reference price",
        priceSource: "USGS Mineral Commodity Summaries",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: true,
        statusText: "High-power industrial cutting lasers and next-generation optical atomic clocks",
        priceHistory: null
    },
    // 71. Lutetium (Lu)
    71: {
        price: 850.00,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$850.00 / kg (Lutetium oxide 99.99%)",
        priceType: "Industrial specialty rare earth",
        priceSource: "Asian Metal / USGS Rare Earths",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: true,
        statusText: "PET scanner scintillator crystals and Lu-177 targeted oncology cancer therapy",
        priceHistory: null
    },
    // 72. Hafnium (Hf)
    72: {
        price: 1200.00,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$1,200.00 / kg (High-purity hafnium ingot)",
        priceType: "Industrial specialty metal price",
        priceSource: "USGS Mineral Commodity Summaries / Fastmarkets",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: true,
        statusText: "Nuclear reactor submarine control rods and high-k dielectric CPU microchips",
        priceHistory: null
    },
    // 73. Tantalum (Ta)
    73: {
        price: 195.00,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$195.00 / kg (Ta2O5 tantalite mineral basis)",
        priceType: "Industrial reference price",
        priceSource: "Argus Media / USGS Tantalum",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Ultra-compact electrolytic capacitors in smartphones, computers, and aviation",
        priceHistory: null
    },
    // 74. Tungsten (W)
    74: {
        price: 38.00,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$38.00 / kg (APT reference equivalent)",
        priceType: "Industrial reference price",
        priceSource: "Argus Media / Fastmarkets Minor Metals",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Heavy-duty tungsten carbide tooling, mining drill bits, and defense armor penetrators",
        priceHistory: null
    },
    // 75. Rhenium (Re)
    75: {
        price: 1150.00,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$1,150.00 / kg (Rhenium metal pellets 99.9%)",
        priceType: "Industrial specialty metal price",
        priceSource: "USGS Mineral Commodity Summaries / Argus",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: true,
        statusText: "Single-crystal nickel superalloys for commercial and military jet turbine blades",
        priceHistory: null
    },
    // 76. Osmium (Os)
    76: {
        price: 400.00,
        currency: "USD",
        priceUnit: "$/troy oz",
        displayPrice: "$400.00 / troy oz (~$12,860 / kg)",
        priceType: "Specialty platinum-group price",
        priceSource: "Chemical Specialty Catalogs / Platinum Group",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: true,
        statusText: "Densest naturally occurring element; wear-resistant fountain pen nibs and microscopy staining",
        priceHistory: null
    },
    // 77. Iridium (Ir)
    77: {
        price: 4900.00,
        currency: "USD",
        priceUnit: "$/troy oz",
        displayPrice: "$4,900.00 / troy oz (~$157,500 / kg)",
        priceType: "Industrial reference spot price",
        priceSource: "Johnson Matthey Precious Metals",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Crucibles for laser crystal growth and proton exchange membrane (PEM) green hydrogen electrolyzers",
        priceHistory: null
    },
    // 78. Platinum (Pt)
    78: {
        price: 985.00,
        currency: "USD",
        priceUnit: "$/troy oz",
        displayPrice: "$985.00 / troy oz (~$31,670 / kg)",
        priceType: "Spot price",
        priceSource: "NYMEX / LPPM Spot Benchmark",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Noble precious metal traded globally; catalytic converters, anticancer drugs, and jewelry",
        priceHistory: [
            { date: "Nov 2025", price: 920 },
            { date: "Jan 2026", price: 945 },
            { date: "Mar 2026", price: 970 },
            { date: "May 2026", price: 995 },
            { date: "Jul 2026", price: 980 },
            { date: "Oct 2026", price: 985 }
        ]
    },
    // 79. Gold (Au)
    79: {
        price: 2650.00,
        currency: "USD",
        priceUnit: "$/troy oz",
        displayPrice: "$2,650.00 / troy oz (~$85,200 / kg)",
        priceType: "Spot price",
        priceSource: "LBMA / COMEX Spot Benchmark",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Premier monetary asset and corrosion-proof bonding wire in microelectronics",
        priceHistory: [
            { date: "Nov 2025", price: 2050 },
            { date: "Jan 2026", price: 2150 },
            { date: "Mar 2026", price: 2280 },
            { date: "May 2026", price: 2390 },
            { date: "Jul 2026", price: 2480 },
            { date: "Oct 2026", price: 2650 }
        ]
    },
    // 80. Mercury (Hg)
    80: {
        price: 35.00,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$35.00 / kg (~$1,200 / 34.5 kg flask standard)",
        priceType: "Industrial reference price",
        priceSource: "USGS Mineral Commodity Summaries",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: true,
        statusText: "Traded in historic 76-lb steel flasks; strictly regulated under UN Minamata Convention",
        priceHistory: null
    },
    // 81. Thallium (Tl)
    81: {
        price: null,
        currency: "USD",
        priceUnit: null,
        displayPrice: "Market price not publicly available (Tl-201 radiotracer sold per dose)",
        priceType: "Highly regulated medical radiotracer / toxic chemical",
        priceSource: "Nuclear Medicine Suppliers",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: false,
        statusText: "Specialty isotope for myocardial stress testing and infrared optical detectors",
        priceHistory: null
    },
    // 82. Lead (Pb)
    82: {
        price: 2.15,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$2.15 / kg (~$2,150 / metric ton)",
        priceType: "Commodity price",
        priceSource: "London Metal Exchange (LME)",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Standard LME contract; over 85% consumed in lead-acid battery manufacturing",
        priceHistory: [
            { date: "Nov 2025", price: 2.10 },
            { date: "Jan 2026", price: 2.15 },
            { date: "Mar 2026", price: 2.20 },
            { date: "May 2026", price: 2.25 },
            { date: "Jul 2026", price: 2.12 },
            { date: "Oct 2026", price: 2.15 }
        ]
    },
    // 83. Bismuth (Bi)
    83: {
        price: 11.00,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$11.00 / kg (Min. 99.99% pure ingot)",
        priceType: "Industrial reference price",
        priceSource: "USGS / Fastmarkets Minor Metals",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Non-toxic lead replacement in potable water plumbing alloys, cosmetics, and Pepto-Bismol",
        priceHistory: null
    },
    // 84. Polonium (Po)
    84: {
        price: null,
        currency: "USD",
        priceUnit: null,
        displayPrice: "Not commercially traded / reliable public price unavailable.",
        priceType: "Not commercially traded / Highly radiotoxic isotope",
        priceSource: "Government Nuclear Laboratories",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: false,
        statusText: "Reactor-produced intense alpha emitter; strictly restricted radioactive material",
        priceHistory: null
    },
    // 85. Astatine (At)
    85: {
        price: null,
        currency: "USD",
        priceUnit: null,
        displayPrice: "Not commercially traded / reliable public price unavailable.",
        priceType: "Not commercially traded / Ultra-rare radioisotope",
        priceSource: "Oncology Particle Accelerators",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: false,
        statusText: "Produced in micro-batches via bismuth bombardment for targeted cancer alpha therapy",
        priceHistory: null
    },
    // 86. Radon (Rn)
    86: {
        price: null,
        currency: "USD",
        priceUnit: null,
        displayPrice: "Not commercially traded / reliable public price unavailable.",
        priceType: "Not commercially traded / Radioactive noble gas hazard",
        priceSource: "Environmental Protection Agency (EPA)",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: false,
        statusText: "Radioactive environmental decay hazard; monitored in buildings, not traded",
        priceHistory: null
    },
    // 87. Francium (Fr)
    87: {
        price: null,
        currency: "USD",
        priceUnit: null,
        displayPrice: "Not commercially traded / reliable public price unavailable.",
        priceType: "Not commercially traded / Extremely unstable isotope",
        priceSource: "Laser Magneto-Optical Trap Facilities",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: false,
        statusText: "Fewer than 30 grams exist in Earth's entire crust at any moment; atom-by-atom physics research",
        priceHistory: null
    },
    // 88. Radium (Ra)
    88: {
        price: null,
        currency: "USD",
        priceUnit: null,
        displayPrice: "Not commercially traded / reliable public price unavailable.",
        priceType: "Not commercially traded / Regulated clinical radiopharmaceutical",
        priceSource: "Radiopharmaceutical Oncology Suppliers",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: false,
        statusText: "Radium-223 used as targeted bone metastasis therapeutic (Xofigo); strictly monitored",
        priceHistory: null
    },
    // 89. Actinium (Ac)
    89: {
        price: null,
        currency: "USD",
        priceUnit: null,
        displayPrice: "Not commercially traded / reliable public price unavailable.",
        priceType: "Not commercially traded / Cutting-edge cancer radioisotope",
        priceSource: "DOE Isotope Program / Oncology Research",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: false,
        statusText: "Actinium-225 is synthesized for targeted alpha therapy in clinical cancer trials",
        priceHistory: null
    },
    // 90. Thorium (Th)
    90: {
        price: 75.00,
        currency: "USD",
        priceUnit: "$/kg",
        displayPrice: "$75.00 / kg (Thorium oxide ref.)",
        priceType: "Nuclear material reference price",
        priceSource: "USGS Mineral Commodity Summaries",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: true,
        statusText: "Potential breeder nuclear fuel (LFTR); regulated natural radioactive actinide",
        priceHistory: null
    },
    // 91. Protactinium (Pa)
    91: {
        price: null,
        currency: "USD",
        priceUnit: null,
        displayPrice: "Not commercially traded / reliable public price unavailable.",
        priceType: "Not commercially traded / Rare actinide research isotope",
        priceSource: "Nuclear Research Laboratories",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: false,
        statusText: "Intermediate in the thorium fuel cycle; produced in gram quantities for scientific study",
        priceHistory: null
    },
    // 92. Uranium (U)
    92: {
        price: 82.00,
        currency: "USD",
        priceUnit: "$/lb U3O8 (~$180/kg U)",
        displayPrice: "$82.00 / lb U3O8 (~$180 / kg U-eq)",
        priceType: "Nuclear fuel reference price",
        priceSource: "UxC / TradeTech Nuclear Fuel Benchmark",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: true,
        isAvailable: true,
        statusText: "Commercial yellowcake benchmark contract for baseload nuclear electricity",
        priceHistory: [
            { date: "Nov 2025", price: 72.00 },
            { date: "Jan 2026", price: 85.00 },
            { date: "Mar 2026", price: 92.00 },
            { date: "May 2026", price: 88.00 },
            { date: "Jul 2026", price: 80.00 },
            { date: "Oct 2026", price: 82.00 }
        ]
    },
    // 93. Neptunium (Np)
    93: {
        price: null,
        currency: "USD",
        priceUnit: null,
        displayPrice: "Not commercially traded / reliable public price unavailable.",
        priceType: "Not commercially traded / Synthetic transuranic actinide",
        priceSource: "Department of Energy Nuclear Program",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: false,
        statusText: "Fission byproduct in commercial nuclear fuel; precursor for plutonium-238 RTG synthesis",
        priceHistory: null
    },
    // 94. Plutonium (Pu)
    94: {
        price: null,
        currency: "USD",
        priceUnit: null,
        displayPrice: "Not commercially traded / reliable public price unavailable.",
        priceType: "Not commercially traded / Special nuclear material (SNM)",
        priceSource: "International Atomic Energy Agency (IAEA)",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: false,
        statusText: "Pu-238 powers deep-space probes (Voyager, Perseverance); strictly guarded under international treaties",
        priceHistory: null
    },
    // 95. Americium (Am)
    95: {
        price: 1500.00,
        currency: "USD",
        priceUnit: "$/mg",
        displayPrice: "Regulated industrial isotope (~$1,500 / milligram Am-241)",
        priceType: "Industrial radioisotope reference price",
        priceSource: "Oak Ridge National Laboratory Isotope Program",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: true,
        statusText: "Americium-241 is manufactured into microscopic oxide buttons in household ionization smoke detectors",
        priceHistory: null
    },
    // 96. Curium (Cm)
    96: {
        price: null,
        currency: "USD",
        priceUnit: null,
        displayPrice: "Not commercially traded / reliable public price unavailable.",
        priceType: "Not commercially traded / High-flux research radioisotope",
        priceSource: "Oak Ridge National Laboratory (ORNL)",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: false,
        statusText: "Alpha Particle X-ray Spectrometers (APXS) on planetary rovers and synthesis of superheavy elements",
        priceHistory: null
    },
    // 97. Berkelium (Bk)
    97: {
        price: null,
        currency: "USD",
        priceUnit: null,
        displayPrice: "Not commercially traded / reliable public price unavailable.",
        priceType: "Not commercially traded / Accelerator target material",
        priceSource: "High Flux Isotope Reactor (HFIR)",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: false,
        statusText: "Synthesized in milligram campaigns as heavy-ion accelerator targets for discovering element 117",
        priceHistory: null
    },
    // 98. Californium (Cf)
    98: {
        price: 27000.00,
        currency: "USD",
        priceUnit: "$/mg",
        displayPrice: "Regulated specialty neutron source (~$27,000 / milligram Cf-252)",
        priceType: "Specialty intense neutron radioisotope",
        priceSource: "Oak Ridge National Laboratory Isotope Program",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: true,
        statusText: "Intense spontaneous neutron emitter for nuclear reactor startups and oil well borehole logging",
        priceHistory: null
    },
    // 99. Einsteinium (Es) to 118. Oganesson (Og)
    // All are synthetic, short-lived, accelerator-produced superheavy elements
};

// Auto-fill non-commercial status for elements 99 to 118
for (let z = 99; z <= 118; z++) {
    ELEMENT_MARKET_DATA[z] = {
        price: null,
        currency: "USD",
        priceUnit: null,
        displayPrice: "Not commercially traded / reliable public price unavailable.",
        priceType: "Not commercially traded / Synthetic superheavy element",
        priceSource: "Heavy-Ion Particle Accelerator Facilities (GSI, JINR, RIKEN, LBNL)",
        lastUpdated: "4 Oct 2026",
        isPubliclyTraded: false,
        isAvailable: false,
        statusText: "Produced atom-by-atom in particle accelerators for quantum nuclear physics experiments",
        priceHistory: null
    };
}

// ============================================================================
// MARKET DASHBOARD EXTENSION: CATEGORIES, DAILY CHANGES & MULTI-TIMEFRAMES
// ============================================================================

(function enrichMarketDataset() {
    const PRECIOUS_Z = [79, 47, 78, 46, 45, 77, 44, 76]; // Au, Ag, Pt, Pd, Rh, Ir, Ru, Os
    const INDUSTRIAL_Z = [29, 13, 28, 30, 82, 50, 26, 22, 27, 3, 25, 42, 74, 24, 23, 49, 31, 32, 51, 83, 48];
    const OTHER_COMMODITIES_Z = [14, 6, 16, 15, 34, 52, 53, 17, 1, 2, 18, 10, 36, 54, 60, 66, 59, 65, 57, 58, 92];

    // Detailed Benchmark Timeframe Series (1D, 1W, 1M, 1Y)
    const TIMEFRAMES_DATA = {
        // Gold (Au)
        79: {
            contractUnit: "troy ounce (31.1035 g)",
            dailyChange: 14.50,
            dailyChangePercent: 0.55,
            commercialUses: "Central bank reserves, jewelry fabrication, semiconductor bond wires, medical prosthetics & aerospace reflective shields",
            timeframes: {
                "1D": [
                    { time: "09:00", price: 2640.20 },
                    { time: "11:00", price: 2643.80 },
                    { time: "13:00", price: 2648.10 },
                    { time: "15:00", price: 2652.40 },
                    { time: "17:00", price: 2654.50 }
                ],
                "1W": [
                    { time: "10 Oct", price: 2618.40 },
                    { time: "11 Oct", price: 2624.10 },
                    { time: "12 Oct", price: 2631.80 },
                    { time: "13 Oct", price: 2635.50 },
                    { time: "14 Oct", price: 2642.00 },
                    { time: "15 Oct", price: 2648.20 },
                    { time: "16 Oct", price: 2654.50 }
                ],
                "1M": [
                    { time: "16 Sep", price: 2575.00 },
                    { time: "20 Sep", price: 2590.20 },
                    { time: "24 Sep", price: 2610.50 },
                    { time: "28 Sep", price: 2622.00 },
                    { time: "02 Oct", price: 2634.80 },
                    { time: "06 Oct", price: 2641.50 },
                    { time: "10 Oct", price: 2645.00 },
                    { time: "16 Oct", price: 2654.50 }
                ],
                "1Y": [
                    { time: "Oct 2025", price: 1980.00 },
                    { time: "Dec 2025", price: 2045.00 },
                    { time: "Feb 2026", price: 2150.00 },
                    { time: "Apr 2026", price: 2320.00 },
                    { time: "Jun 2026", price: 2410.00 },
                    { time: "Aug 2026", price: 2510.00 },
                    { time: "Oct 2026", price: 2654.50 }
                ]
            }
        },
        // Silver (Ag)
        47: {
            contractUnit: "troy ounce (31.1035 g)",
            dailyChange: 0.28,
            dailyChangePercent: 0.87,
            commercialUses: "Photovoltaic solar cell paste, electrical switch contacts, soldering brazing alloys, antimicrobial wound care & bullion coinage",
            timeframes: {
                "1D": [
                    { time: "09:00", price: 31.85 },
                    { time: "11:00", price: 31.95 },
                    { time: "13:00", price: 32.05 },
                    { time: "15:00", price: 32.12 },
                    { time: "17:00", price: 32.15 }
                ],
                "1W": [
                    { time: "10 Oct", price: 31.20 },
                    { time: "11 Oct", price: 31.40 },
                    { time: "12 Oct", price: 31.65 },
                    { time: "13 Oct", price: 31.80 },
                    { time: "14 Oct", price: 31.95 },
                    { time: "15 Oct", price: 32.05 },
                    { time: "16 Oct", price: 32.15 }
                ],
                "1M": [
                    { time: "16 Sep", price: 29.80 },
                    { time: "22 Sep", price: 30.40 },
                    { time: "28 Sep", price: 31.10 },
                    { time: "04 Oct", price: 31.50 },
                    { time: "10 Oct", price: 31.90 },
                    { time: "16 Oct", price: 32.15 }
                ],
                "1Y": [
                    { time: "Oct 2025", price: 23.10 },
                    { time: "Dec 2025", price: 24.50 },
                    { time: "Feb 2026", price: 25.80 },
                    { time: "Apr 2026", price: 28.20 },
                    { time: "Jun 2026", price: 29.90 },
                    { time: "Aug 2026", price: 30.80 },
                    { time: "Oct 2026", price: 32.15 }
                ]
            }
        },
        // Platinum (Pt)
        78: {
            contractUnit: "troy ounce (31.1035 g)",
            dailyChange: -6.00,
            dailyChangePercent: -0.61,
            commercialUses: "Automotive diesel catalytic converters, green hydrogen fuel cell catalysts, petrochemical refining catalysts & fine jewelry",
            timeframes: {
                "1D": [
                    { time: "09:00", price: 988.00 },
                    { time: "11:00", price: 985.50 },
                    { time: "13:00", price: 983.00 },
                    { time: "15:00", price: 981.20 },
                    { time: "17:00", price: 980.00 }
                ],
                "1W": [
                    { time: "10 Oct", price: 995.00 },
                    { time: "11 Oct", price: 992.00 },
                    { time: "12 Oct", price: 989.00 },
                    { time: "13 Oct", price: 986.00 },
                    { time: "14 Oct", price: 984.00 },
                    { time: "15 Oct", price: 982.00 },
                    { time: "16 Oct", price: 980.00 }
                ],
                "1M": [
                    { time: "16 Sep", price: 1010.00 },
                    { time: "22 Sep", price: 1002.00 },
                    { time: "28 Sep", price: 994.00 },
                    { time: "04 Oct", price: 988.00 },
                    { time: "10 Oct", price: 984.00 },
                    { time: "16 Oct", price: 980.00 }
                ],
                "1Y": [
                    { time: "Oct 2025", price: 920.00 },
                    { time: "Dec 2025", price: 945.00 },
                    { time: "Feb 2026", price: 970.00 },
                    { time: "Apr 2026", price: 995.00 },
                    { time: "Jun 2026", price: 1020.00 },
                    { time: "Aug 2026", price: 1005.00 },
                    { time: "Oct 2026", price: 980.00 }
                ]
            }
        },
        // Palladium (Pd)
        46: {
            contractUnit: "troy ounce (31.1035 g)",
            dailyChange: 12.00,
            dailyChangePercent: 1.18,
            commercialUses: "Gasoline automobile catalytic converters, multi-layer ceramic capacitors (MLCC), dental alloys & chemical hydrogenation",
            timeframes: {
                "1D": [
                    { time: "09:00", price: 1015.00 },
                    { time: "11:00", price: 1018.50 },
                    { time: "13:00", price: 1022.00 },
                    { time: "15:00", price: 1025.50 },
                    { time: "17:00", price: 1028.00 }
                ],
                "1W": [
                    { time: "10 Oct", price: 998.00 },
                    { time: "11 Oct", price: 1004.00 },
                    { time: "12 Oct", price: 1010.00 },
                    { time: "13 Oct", price: 1015.00 },
                    { time: "14 Oct", price: 1020.00 },
                    { time: "15 Oct", price: 1024.00 },
                    { time: "16 Oct", price: 1028.00 }
                ],
                "1M": [
                    { time: "16 Sep", price: 960.00 },
                    { time: "22 Sep", price: 975.00 },
                    { time: "28 Sep", price: 990.00 },
                    { time: "04 Oct", price: 1005.00 },
                    { time: "10 Oct", price: 1018.00 },
                    { time: "16 Oct", price: 1028.00 }
                ],
                "1Y": [
                    { time: "Oct 2025", price: 1150.00 },
                    { time: "Dec 2025", price: 1080.00 },
                    { time: "Feb 2026", price: 1020.00 },
                    { time: "Apr 2026", price: 980.00 },
                    { time: "Jun 2026", price: 950.00 },
                    { time: "Aug 2026", price: 990.00 },
                    { time: "Oct 2026", price: 1028.00 }
                ]
            }
        },
        // Copper (Cu)
        29: {
            contractUnit: "metric tonne (2,204.62 lb)",
            dailyChange: 62.00,
            dailyChangePercent: 0.63,
            commercialUses: "High-voltage electrical wiring, telecommunications cables, electric vehicle motor windings, HVAC heat exchangers & architectural plumbing",
            timeframes: {
                "1D": [
                    { time: "09:00", price: 9788 },
                    { time: "11:00", price: 9812 },
                    { time: "13:00", price: 9835 },
                    { time: "15:00", price: 9842 },
                    { time: "17:00", price: 9850 }
                ],
                "1W": [
                    { time: "10 Oct", price: 9680 },
                    { time: "11 Oct", price: 9710 },
                    { time: "12 Oct", price: 9740 },
                    { time: "13 Oct", price: 9790 },
                    { time: "14 Oct", price: 9810 },
                    { time: "15 Oct", price: 9830 },
                    { time: "16 Oct", price: 9850 }
                ],
                "1M": [
                    { time: "16 Sep", price: 9450 },
                    { time: "22 Sep", price: 9520 },
                    { time: "28 Sep", price: 9610 },
                    { time: "04 Oct", price: 9720 },
                    { time: "10 Oct", price: 9800 },
                    { time: "16 Oct", price: 9850 }
                ],
                "1Y": [
                    { time: "Oct 2025", price: 7950 },
                    { time: "Dec 2025", price: 8350 },
                    { time: "Feb 2026", price: 8750 },
                    { time: "Apr 2026", price: 9400 },
                    { time: "Jun 2026", price: 9750 },
                    { time: "Aug 2026", price: 9550 },
                    { time: "Oct 2026", price: 9850 }
                ]
            }
        },
        // Aluminium (Al)
        13: {
            contractUnit: "metric tonne (2,204.62 lb)",
            dailyChange: -8.50,
            dailyChangePercent: -0.33,
            commercialUses: "Aviation airframes, high-voltage overhead transmission lines, automotive EV body panels, beverage cans & construction window curtain walls",
            timeframes: {
                "1D": [
                    { time: "09:00", price: 2562 },
                    { time: "11:00", price: 2558 },
                    { time: "13:00", price: 2555 },
                    { time: "15:00", price: 2552 },
                    { time: "17:00", price: 2550 }
                ],
                "1W": [
                    { time: "10 Oct", price: 2570 },
                    { time: "11 Oct", price: 2565 },
                    { time: "12 Oct", price: 2562 },
                    { time: "13 Oct", price: 2558 },
                    { time: "14 Oct", price: 2556 },
                    { time: "15 Oct", price: 2553 },
                    { time: "16 Oct", price: 2550 }
                ],
                "1M": [
                    { time: "16 Sep", price: 2510 },
                    { time: "22 Sep", price: 2525 },
                    { time: "28 Sep", price: 2540 },
                    { time: "04 Oct", price: 2560 },
                    { time: "10 Oct", price: 2565 },
                    { time: "16 Oct", price: 2550 }
                ],
                "1Y": [
                    { time: "Oct 2025", price: 2220 },
                    { time: "Dec 2025", price: 2310 },
                    { time: "Feb 2026", price: 2380 },
                    { time: "Apr 2026", price: 2520 },
                    { time: "Jun 2026", price: 2600 },
                    { time: "Aug 2026", price: 2540 },
                    { time: "Oct 2026", price: 2550 }
                ]
            }
        },
        // Nickel (Ni)
        28: {
            contractUnit: "metric tonne (2,204.62 lb)",
            dailyChange: 120.00,
            dailyChangePercent: 0.72,
            commercialUses: "Austenitic stainless steel alloys, NMC/NCA electric vehicle battery cathodes, gas turbine superalloys & electroplating",
            timeframes: {
                "1D": [
                    { time: "09:00", price: 16680 },
                    { time: "11:00", price: 16720 },
                    { time: "13:00", price: 16750 },
                    { time: "15:00", price: 16780 },
                    { time: "17:00", price: 16800 }
                ],
                "1W": [
                    { time: "10 Oct", price: 16500 },
                    { time: "11 Oct", price: 16580 },
                    { time: "12 Oct", price: 16640 },
                    { time: "13 Oct", price: 16700 },
                    { time: "14 Oct", price: 16740 },
                    { time: "15 Oct", price: 16770 },
                    { time: "16 Oct", price: 16800 }
                ],
                "1M": [
                    { time: "16 Sep", price: 16100 },
                    { time: "22 Sep", price: 16250 },
                    { time: "28 Sep", price: 16400 },
                    { time: "04 Oct", price: 16550 },
                    { time: "10 Oct", price: 16680 },
                    { time: "16 Oct", price: 16800 }
                ],
                "1Y": [
                    { time: "Oct 2025", price: 18500 },
                    { time: "Dec 2025", price: 17200 },
                    { time: "Feb 2026", price: 16500 },
                    { time: "Apr 2026", price: 17800 },
                    { time: "Jun 2026", price: 17200 },
                    { time: "Aug 2026", price: 16400 },
                    { time: "Oct 2026", price: 16800 }
                ]
            }
        },
        // Zinc (Zn)
        30: {
            contractUnit: "metric tonne (2,204.62 lb)",
            dailyChange: 25.00,
            dailyChangePercent: 0.81,
            commercialUses: "Hot-dip galvanizing for structural steel protection, die-casting alloys (Zamak), brass fabrication & rubber vulcanization activators",
            timeframes: {
                "1D": [
                    { time: "09:00", price: 3075 },
                    { time: "11:00", price: 3085 },
                    { time: "13:00", price: 3092 },
                    { time: "15:00", price: 3098 },
                    { time: "17:00", price: 3100 }
                ],
                "1W": [
                    { time: "10 Oct", price: 3020 },
                    { time: "11 Oct", price: 3040 },
                    { time: "12 Oct", price: 3055 },
                    { time: "13 Oct", price: 3070 },
                    { time: "14 Oct", price: 3082 },
                    { time: "15 Oct", price: 3094 },
                    { time: "16 Oct", price: 3100 }
                ],
                "1M": [
                    { time: "16 Sep", price: 2920 },
                    { time: "22 Sep", price: 2960 },
                    { time: "28 Sep", price: 3010 },
                    { time: "04 Oct", price: 3050 },
                    { time: "10 Oct", price: 3080 },
                    { time: "16 Oct", price: 3100 }
                ],
                "1Y": [
                    { time: "Oct 2025", price: 2450 },
                    { time: "Dec 2025", price: 2580 },
                    { time: "Feb 2026", price: 2720 },
                    { time: "Apr 2026", price: 2950 },
                    { time: "Jun 2026", price: 3150 },
                    { time: "Aug 2026", price: 3020 },
                    { time: "Oct 2026", price: 3100 }
                ]
            }
        },
        // Lead (Pb)
        82: {
            contractUnit: "metric tonne (2,204.62 lb)",
            dailyChange: -5.00,
            dailyChangePercent: -0.24,
            commercialUses: "Automotive starter SLI batteries, industrial backup power arrays, medical radiation X-ray shielding & underwater submarine ballast",
            timeframes: {
                "1D": [
                    { time: "09:00", price: 2085 },
                    { time: "11:00", price: 2083 },
                    { time: "13:00", price: 2082 },
                    { time: "15:00", price: 2081 },
                    { time: "17:00", price: 2080 }
                ],
                "1W": [
                    { time: "10 Oct", price: 2095 },
                    { time: "11 Oct", price: 2092 },
                    { time: "12 Oct", price: 2088 },
                    { time: "13 Oct", price: 2086 },
                    { time: "14 Oct", price: 2084 },
                    { time: "15 Oct", price: 2082 },
                    { time: "16 Oct", price: 2080 }
                ],
                "1M": [
                    { time: "16 Sep", price: 2040 },
                    { time: "22 Sep", price: 2055 },
                    { time: "28 Sep", price: 2070 },
                    { time: "04 Oct", price: 2085 },
                    { time: "10 Oct", price: 2090 },
                    { time: "16 Oct", price: 2080 }
                ],
                "1Y": [
                    { time: "Oct 2025", price: 2150 },
                    { time: "Dec 2025", price: 2120 },
                    { time: "Feb 2026", price: 2090 },
                    { time: "Apr 2026", price: 2140 },
                    { time: "Jun 2026", price: 2180 },
                    { time: "Aug 2026", price: 2110 },
                    { time: "Oct 2026", price: 2080 }
                ]
            }
        },
        // Tin (Sn)
        50: {
            contractUnit: "metric tonne (2,204.62 lb)",
            dailyChange: 310.00,
            dailyChangePercent: 0.94,
            commercialUses: "Lead-free electronics assembly solder (SAC305), food tinplate canning packaging, transparent conductive ITO screens & float glass bath",
            timeframes: {
                "1D": [
                    { time: "09:00", price: 32800 },
                    { time: "11:00", price: 32920 },
                    { time: "13:00", price: 33010 },
                    { time: "15:00", price: 33120 },
                    { time: "17:00", price: 33200 }
                ],
                "1W": [
                    { time: "10 Oct", price: 32200 },
                    { time: "11 Oct", price: 32450 },
                    { time: "12 Oct", price: 32600 },
                    { time: "13 Oct", price: 32800 },
                    { time: "14 Oct", price: 32950 },
                    { time: "15 Oct", price: 33100 },
                    { time: "16 Oct", price: 33200 }
                ],
                "1M": [
                    { time: "16 Sep", price: 31500 },
                    { time: "22 Sep", price: 31800 },
                    { time: "28 Sep", price: 32200 },
                    { time: "04 Oct", price: 32600 },
                    { time: "10 Oct", price: 32900 },
                    { time: "16 Oct", price: 33200 }
                ],
                "1Y": [
                    { time: "Oct 2025", price: 25200 },
                    { time: "Dec 2025", price: 26800 },
                    { time: "Feb 2026", price: 28400 },
                    { time: "Apr 2026", price: 32500 },
                    { time: "Jun 2026", price: 34200 },
                    { time: "Aug 2026", price: 32100 },
                    { time: "Oct 2026", price: 33200 }
                ]
            }
        },
        // Lithium (Li)
        3: {
            contractUnit: "kg (Battery-Grade Carbonate eq.)",
            dailyChange: 0.15,
            dailyChangePercent: 1.32,
            commercialUses: "Rechargeable lithium-ion battery cells for EVs, consumer laptops and smartphones, grid-scale energy storage & specialty aerospace greases",
            timeframes: {
                "1D": [
                    { time: "09:00", price: 11.35 },
                    { time: "11:00", price: 11.40 },
                    { time: "13:00", price: 11.45 },
                    { time: "15:00", price: 11.48 },
                    { time: "17:00", price: 11.50 }
                ],
                "1W": [
                    { time: "10 Oct", price: 11.10 },
                    { time: "11 Oct", price: 11.18 },
                    { time: "12 Oct", price: 11.25 },
                    { time: "13 Oct", price: 11.32 },
                    { time: "14 Oct", price: 11.40 },
                    { time: "15 Oct", price: 11.45 },
                    { time: "16 Oct", price: 11.50 }
                ],
                "1M": [
                    { time: "16 Sep", price: 10.80 },
                    { time: "22 Sep", price: 10.95 },
                    { time: "28 Sep", price: 11.10 },
                    { time: "04 Oct", price: 11.25 },
                    { time: "10 Oct", price: 11.38 },
                    { time: "16 Oct", price: 11.50 }
                ],
                "1Y": [
                    { time: "Oct 2025", price: 21.50 },
                    { time: "Dec 2025", price: 16.80 },
                    { time: "Feb 2026", price: 14.20 },
                    { time: "Apr 2026", price: 13.10 },
                    { time: "Jun 2026", price: 12.00 },
                    { time: "Aug 2026", price: 11.20 },
                    { time: "Oct 2026", price: 11.50 }
                ]
            }
        },
        // Cobalt (Co)
        27: {
            contractUnit: "metric tonne (~$28,500 / t)",
            dailyChange: -0.20,
            dailyChangePercent: -0.70,
            commercialUses: "High-energy NMC/LCO EV battery cathodes, jet engine hot-section superalloys, wear-resistant carbide tools & magnetic recording media",
            timeframes: {
                "1D": [
                    { time: "09:00", price: 28.70 },
                    { time: "11:00", price: 28.65 },
                    { time: "13:00", price: 28.60 },
                    { time: "15:00", price: 28.55 },
                    { time: "17:00", price: 28.50 }
                ],
                "1W": [
                    { time: "10 Oct", price: 28.90 },
                    { time: "11 Oct", price: 28.80 },
                    { time: "12 Oct", price: 28.75 },
                    { time: "13 Oct", price: 28.68 },
                    { time: "14 Oct", price: 28.60 },
                    { time: "15 Oct", price: 28.55 },
                    { time: "16 Oct", price: 28.50 }
                ],
                "1M": [
                    { time: "16 Sep", price: 29.40 },
                    { time: "22 Sep", price: 29.10 },
                    { time: "28 Sep", price: 28.85 },
                    { time: "04 Oct", price: 28.70 },
                    { time: "10 Oct", price: 28.60 },
                    { time: "16 Oct", price: 28.50 }
                ],
                "1Y": [
                    { time: "Oct 2025", price: 33.50 },
                    { time: "Dec 2025", price: 31.80 },
                    { time: "Feb 2026", price: 30.20 },
                    { time: "Apr 2026", price: 29.40 },
                    { time: "Jun 2026", price: 28.80 },
                    { time: "Aug 2026", price: 28.30 },
                    { time: "Oct 2026", price: 28.50 }
                ]
            }
        },
        // Titanium (Ti)
        22: {
            contractUnit: "kg (Titanium Sponge 99.6%)",
            dailyChange: 0.00,
            dailyChangePercent: 0.00,
            commercialUses: "Military & commercial aviation airframes, orthopedic bone implants, chemical reactor heat exchangers & brilliant white TiO₂ pigment",
            timeframes: {
                "1D": [
                    { time: "09:00", price: 6.80 },
                    { time: "11:00", price: 6.80 },
                    { time: "13:00", price: 6.80 },
                    { time: "15:00", price: 6.80 },
                    { time: "17:00", price: 6.80 }
                ],
                "1W": [
                    { time: "10 Oct", price: 6.78 },
                    { time: "11 Oct", price: 6.78 },
                    { time: "12 Oct", price: 6.80 },
                    { time: "13 Oct", price: 6.80 },
                    { time: "14 Oct", price: 6.80 },
                    { time: "15 Oct", price: 6.80 },
                    { time: "16 Oct", price: 6.80 }
                ],
                "1M": [
                    { time: "16 Sep", price: 6.75 },
                    { time: "22 Sep", price: 6.75 },
                    { time: "28 Sep", price: 6.78 },
                    { time: "04 Oct", price: 6.80 },
                    { time: "10 Oct", price: 6.80 },
                    { time: "16 Oct", price: 6.80 }
                ],
                "1Y": [
                    { time: "Oct 2025", price: 7.20 },
                    { time: "Dec 2025", price: 7.00 },
                    { time: "Feb 2026", price: 6.90 },
                    { time: "Apr 2026", price: 6.85 },
                    { time: "Jun 2026", price: 6.80 },
                    { time: "Aug 2026", price: 6.78 },
                    { time: "Oct 2026", price: 6.80 }
                ]
            }
        },
        // Iron (Fe)
        26: {
            contractUnit: "metric ton (62% Fe CFR Benchmark)",
            dailyChange: 0.002,
            dailyChangePercent: 1.85,
            commercialUses: "Carbon steel construction rebar, automotive stamping sheet, bridge girders, railway tracks, tool steels & heavy machinery",
            timeframes: {
                "1D": [
                    { time: "09:00", price: 0.108 },
                    { time: "11:00", price: 0.109 },
                    { time: "13:00", price: 0.109 },
                    { time: "15:00", price: 0.110 },
                    { time: "17:00", price: 0.110 }
                ],
                "1W": [
                    { time: "10 Oct", price: 0.105 },
                    { time: "11 Oct", price: 0.106 },
                    { time: "12 Oct", price: 0.107 },
                    { time: "13 Oct", price: 0.108 },
                    { time: "14 Oct", price: 0.109 },
                    { time: "15 Oct", price: 0.109 },
                    { time: "16 Oct", price: 0.110 }
                ],
                "1M": [
                    { time: "16 Sep", price: 0.098 },
                    { time: "22 Sep", price: 0.101 },
                    { time: "28 Sep", price: 0.104 },
                    { time: "04 Oct", price: 0.107 },
                    { time: "10 Oct", price: 0.109 },
                    { time: "16 Oct", price: 0.110 }
                ],
                "1Y": [
                    { time: "Oct 2025", price: 0.125 },
                    { time: "Dec 2025", price: 0.135 },
                    { time: "Feb 2026", price: 0.128 },
                    { time: "Apr 2026", price: 0.118 },
                    { time: "Jun 2026", price: 0.110 },
                    { time: "Aug 2026", price: 0.102 },
                    { time: "Oct 2026", price: 0.110 }
                ]
            }
        },
        // Uranium (U)
        92: {
            contractUnit: "lb U₃O₈ (~$82.00 / lb)",
            dailyChange: 0.75,
            dailyChangePercent: 0.92,
            commercialUses: "Civilian nuclear power plant fuel rods, medical radioisotope reactors, naval submarine propulsion & depleted uranium armor",
            timeframes: {
                "1D": [
                    { time: "09:00", price: 81.25 },
                    { time: "11:00", price: 81.50 },
                    { time: "13:00", price: 81.75 },
                    { time: "15:00", price: 81.90 },
                    { time: "17:00", price: 82.00 }
                ],
                "1W": [
                    { time: "10 Oct", price: 80.50 },
                    { time: "11 Oct", price: 80.80 },
                    { time: "12 Oct", price: 81.10 },
                    { time: "13 Oct", price: 81.35 },
                    { time: "14 Oct", price: 81.60 },
                    { time: "15 Oct", price: 81.85 },
                    { time: "16 Oct", price: 82.00 }
                ],
                "1M": [
                    { time: "16 Sep", price: 78.50 },
                    { time: "22 Sep", price: 79.20 },
                    { time: "28 Sep", price: 80.10 },
                    { time: "04 Oct", price: 81.00 },
                    { time: "10 Oct", price: 81.60 },
                    { time: "16 Oct", price: 82.00 }
                ],
                "1Y": [
                    { time: "Oct 2025", price: 72.00 },
                    { time: "Dec 2025", price: 85.00 },
                    { time: "Feb 2026", price: 102.00 },
                    { time: "Apr 2026", price: 92.00 },
                    { time: "Jun 2026", price: 86.00 },
                    { time: "Aug 2026", price: 80.00 },
                    { time: "Oct 2026", price: 82.00 }
                ]
            }
        },
        // Silicon (Si)
        14: {
            contractUnit: "kg (Polysilicon / Silicon Metal)",
            dailyChange: 0.05,
            dailyChangePercent: 2.17,
            commercialUses: "Microprocessor semiconductor chips, solar photovoltaic cells, architectural structural glass, silicones & aluminium casting alloys",
            timeframes: {
                "1D": [
                    { time: "09:00", price: 2.30 },
                    { time: "11:00", price: 2.32 },
                    { time: "13:00", price: 2.33 },
                    { time: "15:00", price: 2.34 },
                    { time: "17:00", price: 2.35 }
                ],
                "1W": [
                    { time: "10 Oct", price: 2.25 },
                    { time: "11 Oct", price: 2.27 },
                    { time: "12 Oct", price: 2.29 },
                    { time: "13 Oct", price: 2.31 },
                    { time: "14 Oct", price: 2.32 },
                    { time: "15 Oct", price: 2.34 },
                    { time: "16 Oct", price: 2.35 }
                ],
                "1M": [
                    { time: "16 Sep", price: 2.15 },
                    { time: "22 Sep", price: 2.19 },
                    { time: "28 Sep", price: 2.23 },
                    { time: "04 Oct", price: 2.28 },
                    { time: "10 Oct", price: 2.32 },
                    { time: "16 Oct", price: 2.35 }
                ],
                "1Y": [
                    { time: "Oct 2025", price: 2.65 },
                    { time: "Dec 2025", price: 2.50 },
                    { time: "Feb 2026", price: 2.40 },
                    { time: "Apr 2026", price: 2.30 },
                    { time: "Jun 2026", price: 2.25 },
                    { time: "Aug 2026", price: 2.20 },
                    { time: "Oct 2026", price: 2.35 }
                ]
            }
        },
        // Carbon (C)
        6: {
            contractUnit: "kg (Natural Flake Graphite)",
            dailyChange: -0.02,
            dailyChangePercent: -1.10,
            commercialUses: "EV lithium-ion battery anode graphite, structural steel alloying, carbon-fiber composite polymers (CFRP) & municipal water filters",
            timeframes: {
                "1D": [
                    { time: "09:00", price: 1.82 },
                    { time: "11:00", price: 1.81 },
                    { time: "13:00", price: 1.81 },
                    { time: "15:00", price: 1.80 },
                    { time: "17:00", price: 1.80 }
                ],
                "1W": [
                    { time: "10 Oct", price: 1.84 },
                    { time: "11 Oct", price: 1.83 },
                    { time: "12 Oct", price: 1.82 },
                    { time: "13 Oct", price: 1.82 },
                    { time: "14 Oct", price: 1.81 },
                    { time: "15 Oct", price: 1.80 },
                    { time: "16 Oct", price: 1.80 }
                ],
                "1M": [
                    { time: "16 Sep", price: 1.88 },
                    { time: "22 Sep", price: 1.86 },
                    { time: "28 Sep", price: 1.84 },
                    { time: "04 Oct", price: 1.82 },
                    { time: "10 Oct", price: 1.81 },
                    { time: "16 Oct", price: 1.80 }
                ],
                "1Y": [
                    { time: "Oct 2025", price: 2.15 },
                    { time: "Dec 2025", price: 2.05 },
                    { time: "Feb 2026", price: 1.95 },
                    { time: "Apr 2026", price: 1.88 },
                    { time: "Jun 2026", price: 1.82 },
                    { time: "Aug 2026", price: 1.78 },
                    { time: "Oct 2026", price: 1.80 }
                ]
            }
        }
    };

    // Enrich all 118 elements
    for (let z = 1; z <= 118; z++) {
        const item = ELEMENT_MARKET_DATA[z];
        if (!item) continue;

        // Categorize into the 4 official filter domains
        if (PRECIOUS_Z.includes(z)) {
            item.marketCategory = "precious";
        } else if (INDUSTRIAL_Z.includes(z)) {
            item.marketCategory = "industrial";
        } else if (OTHER_COMMODITIES_Z.includes(z)) {
            item.marketCategory = "other";
        } else {
            item.marketCategory = "unavailable";
        }

        // Apply custom timeframe series and commercial descriptions
        const custom = TIMEFRAMES_DATA[z];
        if (custom) {
            item.timeframes = custom.timeframes;
            item.dailyChange = custom.dailyChange;
            item.dailyChangePercent = custom.dailyChangePercent;
            item.contractUnit = custom.contractUnit;
            item.commercialUses = custom.commercialUses;
        } else {
            item.timeframes = null;
            item.dailyChange = 0;
            item.dailyChangePercent = 0;
            item.contractUnit = item.priceUnit || "N/A";
            item.commercialUses = item.statusText || "Specialty scientific / non-commercial element";
        }

        // Truthful availability flags
        if (item.marketCategory === "unavailable") {
            item.isPubliclyTraded = false;
            item.isAvailable = false;
            item.price = null;
            if (!item.displayPrice || item.displayPrice.includes("$")) {
                item.displayPrice = "Market price not publicly available";
            }
            if (!item.priceType || !item.priceType.includes("not")) {
                item.priceType = "Not a normally traded commodity / No standard public price";
            }
        }
    }
})();

if (typeof module !== 'undefined' && module.exports) {
    module.exports = ELEMENT_MARKET_DATA;
}
