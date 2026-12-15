/**
 * 3D Element Explorer - Comprehensive Element Applications & Real-World Uses Dataset
 * Scientifically curated applications, educational importance, and property-to-product flows for all 118 elements.
 */

const ELEMENT_APPLICATIONS_DATA = {
    // 1. Hydrogen (H)
    1: {
        importance: "Hydrogen is the most abundant element in the universe and forms approximately 75% of all cosmic baryonic mass. On Earth, it is bonded with oxygen to form water, creating the essential chemical solvent for all known living organisms. In modern technology, hydrogen is emerging as the critical zero-emission fuel carrier for the global clean energy transition.",
        whyUseful: "Hydrogen is useful because of its ultra-high energy density per unit mass, strong chemical reducing capability, clean combustion yielding only water, and essential role in biological hydrogen bonding.",
        applicationFlow: {
            element: "Hydrogen (H)",
            property: "High chemical reduction potential & clean combustion",
            application: "Ammonia synthesis & zero-emission fuel cells",
            product: "Agricultural fertilizers, fuel-cell vehicles & clean power"
        },
        applications: [
            {
                title: "Clean Fuel Cell Vehicles & Power",
                category: "Energy",
                domain: "Industrial Applications",
                why: "Hydrogen reacts electrochemically with oxygen in PEM fuel cells to produce electricity with high efficiency, emitting only harmless pure water vapor.",
                property: "High specific energy density & clean electrochemical oxidation",
                products: ["Hydrogen fuel cell buses", "Stationary backup generators", "Passenger EV fuel cells"]
            },
            {
                title: "Haber-Bosch Agricultural Ammonia Synthesis",
                category: "Agriculture",
                domain: "Industrial Applications",
                why: "High-pressure catalytic reaction of hydrogen with atmospheric nitrogen produces ammonia (NH₃), the fundamental precursor for synthetic crop fertilizers sustaining global food supply.",
                property: "Potent reducing agent & high reaction affinity for nitrogen",
                products: ["Ammonium nitrate fertilizers", "Urea granules", "Liquid ammonia feeds"]
            },
            {
                title: "Hydrocracking in Petroleum Refining",
                category: "Manufacturing",
                domain: "Industrial Applications",
                why: "Hydrogen is reacted under intense heat and pressure to break heavy crude petroleum fractions into cleaner transport fuels like diesel and kerosene while stripping harmful sulfur.",
                property: "Strong reducing reactivity & sulfur-scavenging affinity",
                products: ["Ultra-low sulfur diesel", "Aviation jet fuel", "Industrial lubricants"]
            },
            {
                title: "Semiconductor Annealing & Plasma Etching",
                category: "Electronics & Technology",
                domain: "Technology",
                why: "Ultra-pure hydrogen gas is injected into furnace chambers during silicon wafer manufacturing to passivate dangling silicon bonds and neutralize electronic defects.",
                property: "Small atomic radius & effective electronic bond passivation",
                products: ["Microprocessors", "Flash memory chips", "Photovoltaic solar wafers"]
            },
            {
                title: "Food Hydrogenation & Shortening",
                category: "Everyday Life",
                domain: "Everyday Life",
                why: "Liquid vegetable oils are catalytically reacted with hydrogen to convert unsaturated carbon-carbon double bonds into saturated fats, increasing shelf life and melting point.",
                property: "Catalytic addition across unsaturated organic bonds",
                products: ["Margarine spreads", "Baking shortenings", "Confectionery fats"]
            }
        ]
    },

    // 2. Helium (He)
    2: {
        importance: "Helium is an inert noble gas with the lowest boiling point of any known element, remaining liquid down to near absolute zero. Its non-reactive nature and unique superfluid properties make it essential in advanced physics research, cryogenics, and medical imaging. Escaped helium permanently leaves Earth's atmosphere, making terrestrial helium a finite strategic resource.",
        whyUseful: "Helium is useful because of its complete chemical inertness, exceptionally low boiling point (4.22 K), small atomic diameter, and high thermal conductivity.",
        applicationFlow: {
            element: "Helium (He)",
            property: "Lowest boiling point of any element (4.2 K) & non-flammability",
            application: "Superconducting magnet cryogenic cooling",
            product: "Hospital MRI scanners & particle colliders (CERN)"
        },
        applications: [
            {
                title: "MRI Scanner Cryogenic Cooling",
                category: "Medicine & Healthcare",
                domain: "Medicine",
                why: "Liquid helium at 4.2 Kelvin chills superconducting niobium-titanium coils below their critical temperature, allowing massive electric currents to circulate resistance-free to generate intense diagnostic magnetic fields.",
                property: "Lowest liquid boiling point (4.22 K) of any substance",
                products: ["Hospital diagnostic MRI machines", "NMR spectrometers", "MEG brain scanners"]
            },
            {
                title: "Inert Shielding in Arc Welding & 3D Printing",
                category: "Manufacturing",
                domain: "Industrial Applications",
                why: "Provides an unreactive protective gaseous blanket preventing atmospheric oxygen and nitrogen from contaminating molten metals during precision TIG welding of aluminum and titanium.",
                property: "Complete chemical inertness & high ionization potential",
                products: ["Aerospace welding torches", "Additive metal manufacturing chambers", "Titanium ductwork"]
            },
            {
                title: "Ultra-High Vacuum Leak Detection",
                category: "Scientific Research",
                domain: "Technology",
                why: "Due to its tiny atomic size and rapid diffusion, helium molecules quickly escape through microscopic pinhole leaks in sealed vacuum systems, easily spotted by mass spectrometers.",
                property: "Minute atomic radius & ultra-fast diffusion rate",
                products: ["Semiconductor chamber testers", "Fuel tank leak detectors", "Refrigeration coil testers"]
            },
            {
                title: "Aerospace Tank Purging & Pressurization",
                category: "Aerospace",
                domain: "Industrial Applications",
                why: "Used to pressurize liquid hydrogen and oxygen propellant tanks in space launch vehicles because helium remains a gas even at cryogenic temperatures where other gases freeze solid.",
                property: "Non-flammability & resistance to cryogenic freezing",
                products: ["Rocket propellant tanks", "Launch vehicle purge lines", "Satellite pressurant systems"]
            },
            {
                title: "Deep-Sea Commercial Diving Gas (Heliox)",
                category: "Everyday Life",
                domain: "Everyday Life",
                why: "Mixed with oxygen to replace nitrogen for deep-sea technical divers, eliminating dangerous nitrogen narcosis ('rapture of the deep') and reducing breathing resistance at extreme hydrostatic pressures.",
                property: "Low gas density & minimal blood lipid solubility",
                products: ["Commercial offshore diving gas", "Subsea pipeline repair breathing systems"]
            }
        ]
    },

    // 3. Lithium (Li)
    3: {
        importance: "Lithium is the lightest of all metals and has the highest electrochemical potential of any element. These properties make it the undisputed champion of lightweight rechargeable energy storage, powering the global revolution in electric vehicles and consumer smartphones. In psychiatry, lithium compounds have served for decades as the frontline standard of care for stabilizing bipolar disorder.",
        whyUseful: "Lithium is useful because of its minimal atomic mass, exceptionally high standard reduction potential (-3.04 V), and ability to rapidly intercalate between cathode and anode layers.",
        applicationFlow: {
            element: "Lithium (Li)",
            property: "Highest electrochemical reduction potential & ultra-light atomic mass",
            application: "Rechargeable lithium-ion battery cells",
            product: "Electric vehicles, smartphones & renewable grid storage"
        },
        applications: [
            {
                title: "Electric Vehicle Lithium-Ion Batteries",
                category: "Energy",
                domain: "Technology",
                why: "Lithium ions rapidly shuttle between cathode (NMC/LFP) and anode (graphite) layers during charge and discharge, delivering unmatched gravimetric energy density for long vehicle driving ranges.",
                property: "Highest standard electrochemical potential (-3.04 V) & light weight",
                products: ["Electric car battery packs", "Electric buses", "Home battery storage systems"]
            },
            {
                title: "Smartphones & Portable Consumer Electronics",
                category: "Electronics & Technology",
                domain: "Technology",
                why: "Provides ultra-compact high-capacity energy storage in flat pouch cells that power modern smartphones, laptops, and smartwatches through thousands of recharge cycles without memory effect.",
                property: "High volumetric energy density & low self-discharge rate",
                products: ["Smartphone pouch batteries", "Laptop battery modules", "Wireless earbuds"]
            },
            {
                title: "Psychiatric Mood Stabilizer Medication",
                category: "Medicine & Healthcare",
                domain: "Medicine",
                why: "Lithium carbonate (Li₂CO₃) modulates neurotransmitter signaling (dopamine and glutamate) and inhibits glycogen synthase kinase 3, preventing mania and reducing depressive episodes in bipolar disorder.",
                property: "Monovalent cation mimicry of sodium in neural signaling channels",
                products: ["Eskalith tablets", "Lithobid extended-release capsules", "Oral mood stabilizing solutions"]
            },
            {
                title: "Lightweight Aerospace Alloys (Al-Li)",
                category: "Aerospace",
                domain: "Industrial Applications",
                why: "Adding 1% to 2% lithium to aluminum lowers structural density by up to 10% while increasing modulus of elasticity, saving thousands of kilograms in commercial airframe weights.",
                property: "Exceptionally low elemental density (0.534 g/cm³)",
                products: ["Commercial airliner fuselage panels", "Space launch vehicle tank skins", "Fighter jet wing spars"]
            },
            {
                title: "High-Temperature Industrial Lubricating Greases",
                category: "Manufacturing",
                domain: "Industrial Applications",
                why: "Lithium 12-hydroxystearate forms a high-melting soap that thickens petroleum greases, providing thermal stability and water washout resistance in automotive wheel bearings.",
                property: "High thermal stability & hydrophobic soap matrix formation",
                products: ["Automotive chassis grease", "Industrial conveyor bearings", "Aircraft wheel axle grease"]
            }
        ]
    },

    // 4. Beryllium (Be)
    4: {
        importance: "Beryllium is an alkaline earth metal prized for its unmatched combination of ultra-low density, extreme flexural rigidity, and high thermal conductivity. It is irreplaceable in aerospace defense systems, rocket guidance optics, and synchrotron radiation windows. Its high transparency to X-rays makes it the definitive window material for medical diagnostic imaging detectors.",
        whyUseful: "Beryllium is useful because of its extreme stiffness-to-weight ratio (modulus of elasticity 50% greater than steel), transparency to X-rays, and dimensional stability over cryogenic temperatures.",
        applicationFlow: {
            element: "Beryllium (Be)",
            property: "Extreme stiffness-to-density ratio & low X-ray absorption",
            application: "Precision space telescope mirrors & X-ray tube windows",
            product: "James Webb Space Telescope & medical CT scanners"
        },
        applications: [
            {
                title: "Space Telescope Optics & Satellite Structures",
                category: "Aerospace",
                domain: "Technology",
                why: "Beryllium maintains its optical curvature down to -233 °C without warping, chosen for all 18 primary hexagonal mirror segments of NASA's James Webb Space Telescope.",
                property: "Ultra-low coefficient of thermal expansion & extreme specific stiffness",
                products: ["James Webb Space Telescope mirrors", "Satellite gyroscopic frames", "Missile guidance housings"]
            },
            {
                title: "Medical & Analytical X-Ray Tube Windows",
                category: "Medicine & Healthcare",
                domain: "Technology",
                why: "With an atomic number of only 4, beryllium has minimal electron density, allowing high-energy X-rays to pass through thin foils with virtually zero beam attenuation or scattering.",
                property: "Extremely low X-ray absorption coefficient (low Z)",
                products: ["Hospital CT scanner beam windows", "Mammography X-ray tubes", "X-ray fluorescence spectrometers"]
            },
            {
                title: "Non-Sparking Safety Tools for Hazardous Sites",
                category: "Manufacturing",
                domain: "Industrial Applications",
                why: "Copper-beryllium alloys (CuBe) do not generate sparks when struck against concrete or steel, preventing catastrophic explosions in oil refineries and chemical plants.",
                property: "High tensile strength without mechanical sparking",
                products: ["Refinery wrenches & hammers", "Explosive ordnance disposal pliers", "Gas rig screwdrivers"]
            },
            {
                title: "Nuclear Reactor Neutron Reflectors & Sources",
                category: "Energy",
                domain: "Industrial Applications",
                why: "Beryllium nuclei readily scatter neutrons without capturing them, reflecting escaping neutrons back into the core to maintain fission efficiency in compact research reactors.",
                property: "High neutron scattering cross-section & low neutron capture",
                products: ["Research reactor reflector blocks", "Nuclear startup neutron sources", "Submarine reactor cores"]
            }
        ]
    },

    // 5. Boron (B)
    5: {
        importance: "Boron is a hard, chemically versatile metalloid that bridges metals and nonmetals. It is the defining ingredient in thermal shock-resistant borosilicate glass and reinforced fiberglass composites. In clean energy, boron-doped neodymium magnets drive electric vehicle drivetrains and wind turbine generators, while boron compounds serve as essential plant micronutrients.",
        whyUseful: "Boron is useful because of its low coefficient of thermal expansion in silicates, potent neutron capture cross-section (B-10), and strong covalent bonding versatility in superhard ceramics.",
        applicationFlow: {
            element: "Boron (B)",
            property: "Thermal shock resistance & high neutron absorption",
            application: "Borosilicate laboratory glass & nuclear control rods",
            product: "Pyrex glassware, fiberglass insulation & reactor safety rods"
        },
        applications: [
            {
                title: "Borosilicate Heat-Resistant Laboratory Glass",
                category: "Chemical Industry",
                domain: "Manufacturing",
                why: "Incorporating boron oxide (B₂O₃) into silica drastically reduces thermal expansion, preventing glassware from shattering when exposed to sudden extreme temperature swings.",
                property: "Drastic reduction of silica thermal expansion coefficient",
                products: ["Pyrex kitchen cookware", "Chemistry laboratory beakers", "Solar thermal vacuum tubes"]
            },
            {
                title: "Nuclear Reactor Control Rods & Radiation Shielding",
                category: "Energy",
                domain: "Industrial Applications",
                why: "Boron-10 isotopes possess an immense neutron absorption cross-section, capturing thermal neutrons in reactor water and control rods to regulate or halt nuclear fission chains.",
                property: "Extremely high neutron absorption cross-section (B-10)",
                products: ["Reactor shutdown control rods", "Borated polyethylene shielding", "Neutron detection tubes"]
            },
            {
                title: "Super-Strong Neodymium-Iron-Boron (NdFeB) Magnets",
                category: "Electronics & Technology",
                domain: "Technology",
                why: "Boron atoms stabilize the tetragonal crystalline lattice of Nd₂Fe₁₄B, creating the strongest commercially available permanent magnets that power modern electric drive motors.",
                property: "Stabilization of high-anisotropy tetragonal crystal structures",
                products: ["EV drivetrain traction motors", "Wind turbine direct-drive generators", "Computer hard disk actuators"]
            },
            {
                title: "Agricultural Crop Micronutrient Fertilizers",
                category: "Agriculture",
                domain: "Everyday Life",
                why: "Boron is an indispensable micronutrient for plant cell wall synthesis, sugar translocation, and pollen tube growth, preventing hollow heart and poor fruit set in crops.",
                property: "Cross-linking rhamnogalacturonan-II in plant pectin cell walls",
                products: ["Solubor foliar sprays", "Borax fertilizer granules", "Soil micronutrient blends"]
            },
            {
                title: "Lightweight Armor & Superhard Ceramics (B₄C)",
                category: "Aerospace",
                domain: "Industrial Applications",
                why: "Boron carbide (B₄C) is the third hardest known synthetic material behind diamond and c-BN, absorbing projectile kinetic energy in lightweight military body armor and helicopter seats.",
                property: "Extreme ceramic Vickers hardness (30 GPa) & low density",
                products: ["Military ballistic armor plates", "Helicopter armored floor panels", "Abrasive waterjet nozzles"]
            }
        ]
    },

    // 6. Carbon (C)
    6: {
        importance: "Carbon is the undisputed chemical foundation of all terrestrial biology and organic chemistry due to its unique ability to form four stable covalent bonds in endless chains and rings. In industry, it defines structural steel, lightweight carbon-fiber composites, and battery anodes. In cutting-edge technology, its allotropes like graphene and carbon nanotubes represent the frontier of materials science.",
        whyUseful: "Carbon is useful because of its unparalleled catenation capability, diverse allotropic forms (soft lubricating graphite to ultra-hard diamond), electrical conductivity in sp² lattices, and structural strength.",
        applicationFlow: {
            element: "Carbon (C)",
            property: "Versatile tetravalent bonding & extreme sp² tensile strength",
            application: "High-strength structural steel & composite materials",
            product: "Skyscraper steel frames, Boeing 787 airframes & Li-ion battery anodes"
        },
        applications: [
            {
                title: "Structural Steel & Alloy Manufacturing",
                category: "Construction",
                domain: "Construction",
                why: "Dissolving 0.2% to 2.1% carbon into molten iron creates steel by pinning crystalline dislocation planes, multiplying tensile strength tenfold to support skyscrapers, bridges, and railways.",
                property: "Interstitial hardening of iron crystal lattice (martensite)",
                products: ["Structural I-beams", "High-tensile reinforcement rebar", "Automotive chassis steel"]
            },
            {
                title: "Lithium-Ion Battery Anodes (Synthetic Graphite)",
                category: "Energy",
                domain: "Technology",
                why: "Graphite's layered sp² honeycomb sheets allow lithium ions to reversibly intercalate between carbon planes during EV charging without undergoing destructive volumetric expansion.",
                property: "Intercalation lattice geometry & high electrical conductivity",
                products: ["EV battery anode rolls", "Consumer electronics cells", "Energy storage utility racks"]
            },
            {
                title: "Aerospace Carbon Fiber Reinforced Polymers (CFRP)",
                category: "Aerospace",
                domain: "Industrial Applications",
                why: "Polymerized carbon filaments woven into epoxy resins achieve higher tensile strength than steel at a fraction of the weight, comprising over 50% of modern airliners like the Boeing 787.",
                property: "Ultra-high specific tensile strength & stiffness along fiber axis",
                products: ["Boeing 787 Dreamliner fuselage", "Formula 1 monocoque chassis", "Wind turbine rotor blades"]
            },
            {
                title: "Municipal Drinking Water Purification (Activated Carbon)",
                category: "Environmental Applications",
                domain: "Everyday Life",
                why: "Thermally activated porous carbon creates internal surface areas exceeding 1,000 m²/gram, trapping organic pesticides, micro-pollutants, chlorine, and foul odors via van der Waals adsorption.",
                property: "Gigantic specific internal surface area & microporous adsorption",
                products: ["Municipal water filter beds", "Home Brita water pitchers", "Industrial gas masks"]
            },
            {
                title: "Cutting Tools & Gemstones (Diamond Allotrope)",
                category: "Manufacturing",
                domain: "Everyday Life",
                why: "Diamond's rigid sp³ tetrahedral network delivers the highest hardness and thermal conductivity of any natural material, slicing through granite, silicon wafers, and concrete.",
                property: "Maximum Mohs hardness (10) & isotropic covalent bond network",
                products: ["Industrial diamond saw blades", "Mining core drill bits", "Fine fine-jewelry engagement rings"]
            }
        ]
    },

    // 7. Nitrogen (N)
    7: {
        importance: "Nitrogen makes up 78% of Earth's atmosphere and is an indispensable elemental component of amino acids, proteins, and DNA. Through the industrial Haber-Bosch process, atmospheric nitrogen is converted into synthetic fertilizers that sustain half of the world's current food production. In cryogenics and manufacturing, liquid nitrogen provides clean, instant freezing and inert atmospheres.",
        whyUseful: "Nitrogen is useful because of the tremendous thermodynamic stability of its triple bond (N≡N), its chemical inertness at ambient temperatures, and the ultra-low boiling point of liquid nitrogen (-195.8 °C).",
        applicationFlow: {
            element: "Nitrogen (N)",
            property: "Stable diatomic triple bond & cryogenic boiling point (-196 °C)",
            application: "Agricultural crop fertilizers & flash food freezing",
            product: "Global food crop yields, frozen foods & stem cell cryobanks"
        },
        applications: [
            {
                title: "Agricultural Crop Fertilizers (Haber-Bosch)",
                category: "Agriculture",
                domain: "Industrial Applications",
                why: "Fixing atmospheric N₂ into ammonia yields ammonium nitrate and urea fertilizers, supplying the nitrogen required for chlorophyll synthesis and protein formation in all agricultural crops.",
                property: "Essential constituent of plant amino acids and chlorophyll",
                products: ["Urea fertilizer pellets", "Ammonium nitrate granules", "Liquid nitrogen solutions (UAN)"]
            },
            {
                title: "Cryogenic Freezing & Medical Bio-Banking",
                category: "Medicine & Healthcare",
                domain: "Medicine",
                why: "Liquid nitrogen boils at -195.8 °C, instantly freezing biological specimens without ice crystal puncture to preserve stem cells, cord blood, reproductive gametes, and vaccines for decades.",
                property: "Ultra-low liquid temperature (-195.8 °C) & high heat of vaporization",
                products: ["Stem cell storage cryo-vats", "Dermatology cryo-ablation pens", "Flash-frozen food tunnels"]
            },
            {
                title: "Modified Atmosphere Food Packaging",
                category: "Everyday Life",
                domain: "Everyday Life",
                why: "Displaces atmospheric oxygen inside potato chip bags and salad packages, preventing lipid oxidation, bacterial growth, and mold while cushioning delicate food items from transit crush.",
                property: "Chemical inertness & exclusion of oxidative rancidity",
                products: ["Snack food packaging gas", "Coffee bean valve bags", "Wine preservation systems"]
            },
            {
                title: "Inert Purge Atmosphere in Electronics Fabrication",
                category: "Electronics & Technology",
                domain: "Technology",
                why: "High-purity nitrogen blankets semiconductor diffusion tubes, reflow soldering lines, and chemical reactors to completely eliminate oxygen and moisture contamination.",
                property: "Chemical non-reactivity under standard electronic soldering temperatures",
                products: ["PCB wave soldering tunnels", "Semiconductor wafer load locks", "Chemical storage blankets"]
            },
            {
                title: "Aviation & Racing Vehicle Tire Inflation",
                category: "Transportation",
                domain: "Transportation",
                why: "Dry nitrogen molecules permeate through vulcanized tire rubber slower than oxygen, maintaining stable inflation pressures across extreme temperature ranges from subzero cruising to hot landings.",
                property: "Low moisture content & low rubber diffusion rate",
                products: ["Commercial aircraft tires", "Formula 1 racing tires", "Heavy mining truck tires"]
            }
        ]
    },

    // 8. Oxygen (O)
    8: {
        importance: "Oxygen is the most abundant element in Earth's crust and oceans, and constitutes 21% of the atmosphere. It is the terminal electron acceptor in aerobic cellular respiration, providing the biochemical energy required for all complex animal life. Industrially, pure oxygen drives blast furnace steelmaking, rocket propulsion, and medical respiratory therapy.",
        whyUseful: "Oxygen is useful because of its powerful oxidizing capacity, ability to sustain high-temperature combustion and metabolic respiration, and high chemical reactivity forming ubiquitous oxides.",
        applicationFlow: {
            element: "Oxygen (O)",
            property: "Powerful oxidizer & essential metabolic respiratory acceptor",
            application: "Hospital patient life support & basic oxygen steelmaking",
            product: "Medical ICU ventilators, aerospace liquid fuel rockets & refined steel"
        },
        applications: [
            {
                title: "Hospital Medical Life Support & ICU Oxygen",
                category: "Medicine & Healthcare",
                domain: "Medicine",
                why: "High-concentration medical oxygen is piped to hospital beds and ventilators to treat hypoxemia, respiratory distress, carbon monoxide poisoning, and surgical anesthesia recovery.",
                property: "Essential requirement for mitochondrial ATP cellular respiration",
                products: ["Hospital oxygen supply pipelines", "Portable home oxygen concentrators", "ICU mechanical ventilators"]
            },
            {
                title: "Basic Oxygen Steelmaking (BOS Process)",
                category: "Manufacturing",
                domain: "Industrial Applications",
                why: "Supersonic streams of pure oxygen gas are injected into molten pig iron, burning out excess carbon, silicon, and phosphorus impurities at 1,700 °C to rapidly convert iron into clean steel.",
                property: "Rapid exothermic oxidation of carbon and metal impurities",
                products: ["High-grade alloy steel", "Construction steel beams", "Automotive steel sheet"]
            },
            {
                title: "Liquid Rocket Engine Oxidizer (LOX)",
                category: "Aerospace",
                domain: "Industrial Applications",
                why: "Liquid oxygen at -183 °C is the oxidizer of choice for heavy-lift orbital rockets (SpaceX Falcon 9, NASA SLS), combusting with kerosene, methane, or hydrogen to generate millions of pounds of thrust.",
                property: "Exceptional specific impulse when combusted with high-energy fuels",
                products: ["Falcon 9 rocket stages", "NASA Artemis SLS boosters", "Saturn V first-stage engines"]
            },
            {
                title: "Municipal Wastewater Aeration & Ozone Disinfection",
                category: "Environmental Applications",
                domain: "Everyday Life",
                why: "Pure oxygen bubbled into wastewater treatment aeration tanks accelerates the biological digestion of sludge by aerobic bacteria; conversion to ozone (O₃) sterilizes water without toxic chlorination residues.",
                property: "Sustenance of aerobic bacterial digestion & high oxidation potential of ozone",
                products: ["Municipal sewage aeration diffusers", "Industrial ozone water sterilizers", "Fish hatchery oxygenators"]
            },
            {
                title: "Oxy-Acetylene High-Temperature Metal Cutting",
                category: "Construction",
                domain: "Construction",
                why: "Mixing pure oxygen with acetylene gas produces a flame burning at over 3,300 °C, melting through thick structural steel plates in demolition, shipbuilding, and construction.",
                property: "Highest flame combustion temperature of any hydrocarbon fuel mix",
                products: ["Heavy construction cutting torches", "Shipyard demolition rigs", "Underwater salvage torches"]
            }
        ]
    },

    // 9. Fluorine (F)
    9: {
        importance: "Fluorine is the most electronegative and chemically reactive of all chemical elements, reacting with almost every substance on Earth. When bonded with carbon, it creates the ultra-durable carbon-fluorine bond, the strongest in organic chemistry. This chemistry produces non-stick PTFE cookware, weather-resistant membranes, fluorinated pharmaceuticals, and dental cavity protection.",
        whyUseful: "Fluorine is useful because of its extreme electronegativity (3.98 Pauling), high oxidation capability, and the remarkable thermal and chemical stability of C-F bonds.",
        applicationFlow: {
            element: "Fluorine (F)",
            property: "Extreme electronegativity & ultra-strong C-F chemical bond",
            application: "Non-stick fluoropolymer coatings & dental tooth enamel protection",
            product: "Teflon cookware, Gore-Tex waterproof clothing & cavity-preventing toothpaste"
        },
        applications: [
            {
                title: "Non-Stick Fluoropolymers (PTFE / Teflon)",
                category: "Everyday Life",
                domain: "Everyday Life",
                why: "Carbon-fluorine bonds in polytetrafluoroethylene form an impenetrable, low-surface-energy shield that resists heat, repels water and oils, and provides the lowest friction of any solid.",
                property: "Extremely strong C-F bond energy (485 kJ/mol) & low surface energy",
                products: ["Teflon non-stick frying pans", "Gore-Tex waterproof breathable apparel", "Corrosion-proof chemical pipe liners"]
            },
            {
                title: "Dental Enamel Remineralization & Caries Prevention",
                category: "Medicine & Healthcare",
                domain: "Medicine",
                why: "Fluoride ions exchange with hydroxyl groups in tooth enamel to convert hydroxyapatite into fluorapatite, which is substantially more resistant to demineralization by oral bacterial acids.",
                property: "Chemical substitution into hydroxyapatite crystal lattice",
                products: ["Sodium fluoride toothpastes", "Dental cavity varnishes", "Fluoridated municipal drinking water"]
            },
            {
                title: "Fluorinated Pharmaceuticals & Cancer Therapeutics",
                category: "Medicine & Healthcare",
                domain: "Medicine",
                why: "Introducing fluorine atoms into drug molecules enhances their lipid solubility and metabolic stability, allowing active drugs like Lipitor and Prozac to cross cell membranes and resist liver breakdown.",
                property: "Small van der Waals radius mimicking hydrogen & high lipophilicity",
                products: ["Lipitor cholesterol tablets", "Prozac antidepressants", "5-Fluorouracil cancer chemotherapies"]
            },
            {
                title: "Semiconductor Plasma Dry Etching (NF₃ / CF₄)",
                category: "Electronics & Technology",
                domain: "Technology",
                why: "Fluorinated plasma gases react selectively with silicon and silicon dioxide inside vacuum chambers to etch nanometer-scale transistor gates and trenches with microscopic precision.",
                property: "Forms volatile silicon tetrafluoride (SiF₄) gas during etching",
                products: ["Nanometer semiconductor fabrication", "Silicon wafer etch chambers", "OLED display glass cleaners"]
            },
            {
                title: "Uranium Isotope Enrichment (UF₆)",
                category: "Energy",
                domain: "Industrial Applications",
                why: "Reacting uranium with fluorine produces uranium hexafluoride (UF₆), a compound that sublimes into a gas at just 56 °C, enabling gas centrifuge separation of fissile U-235 from U-238.",
                property: "Monoisotopic nature of fluorine (F-19) & volatility of hexafluorides",
                products: ["Nuclear fuel gas centrifuges", "Commercial reactor fuel enrichment lines"]
            }
        ]
    },

    // 10. Neon (Ne)
    10: {
        importance: "Neon is a colorless, odorless noble gas that glows with a brilliant reddish-orange luminescence when stimulated by an electric discharge. It has become a global cultural icon for illuminated signage and urban nightlife. Beyond advertising, neon is critical in deep-ultraviolet (DUV) photolithography excimer lasers used to manufacture modern semiconductor computer chips.",
        whyUseful: "Neon is useful because of its intense reddish-orange spectral emission, complete chemical inertness, and high refrigeration capacity per unit volume as a cryogenic fluid.",
        applicationFlow: {
            element: "Neon (Ne)",
            property: "High-voltage red-orange spectral glow & DUV excimer gas buffer",
            application: "Excimer photolithography lasers & glowing architectural signage",
            product: "Computer microchips (ASML steppers) & illuminated neon advertising signs"
        },
        applications: [
            {
                title: "Semiconductor Photolithography Excimer Lasers",
                category: "Electronics & Technology",
                domain: "Technology",
                why: "Neon serves as the dominant buffer gas (over 95%) in argon-fluoride (ArF) excimer lasers operating at 193 nm, the core light source used by ASML lithography machines to pattern microchips.",
                property: "Optically transparent noble gas buffer with high breakdown threshold",
                products: ["ASML DUV semiconductor steppers", "ArF excimer laser chambers", "Computer microprocessor fabs"]
            },
            {
                title: "High-Voltage Luminous Advertising Signage",
                category: "Everyday Life",
                domain: "Everyday Life",
                why: "Passing high-voltage electricity through low-pressure neon gas excites valence electrons into higher energy levels, releasing radiant reddish-orange photons upon relaxation.",
                property: "Intense distinctive photon emission in the 585–650 nm spectral range",
                products: ["Hand-crafted commercial storefront signs", "Architectural landmark contour lighting", "Artistic light installations"]
            },
            {
                title: "High-Voltage Electrical Circuit Indicators & Testers",
                category: "Manufacturing",
                domain: "Industrial Applications",
                why: "Neon indicator glow lamps trigger instantly when voltage exceeds their ionization threshold (~90 V), providing fail-safe visual warnings of live electrical currents on industrial switchgear.",
                property: "Sharp electrical breakdown ionization threshold & low current draw",
                products: ["Electrician test screwdrivers", "High-voltage panel warning lamps", "Surge suppressor status lights"]
            },
            {
                title: "Helium-Neon (He-Ne) Alignment Lasers",
                category: "Scientific Research",
                domain: "Technology",
                why: "Combines with helium in gas discharge tubes to produce continuous, coherent red laser light at 632.8 nm, widely used for laboratory optical alignment, barcode scanners, and interferometry.",
                property: "Cooperative resonant energy transfer from excited helium atoms",
                products: ["Optical laboratory alignment lasers", "Surveying alignment tools", "Supermarket barcode scanners"]
            }
        ]
    }
};

// Populate elements 11 through 118 with comprehensive scientific profiles
// (Alkali, Alkaline Earth, Transition, Post-transition, Metalloids, Nonmetals, Halogens, Noble, Lanthanides, Actinides, Superheavies)
const EXTENDED_APPLICATIONS = {
    // 11. Sodium (Na)
    11: {
        importance: "Sodium is an alkali metal that serves as the primary extracellular cation responsible for osmotic pressure, nerve impulse transmission, and muscle contraction in all animal life. In industry, sodium chloride is the raw feedstock for the chloralkali process, producing chlorine and caustic soda that underpin global chemical manufacturing.",
        whyUseful: "Sodium is useful because of its extreme electropositivity, high thermal conductivity as a liquid metal, intense 589 nm yellow spectral emission, and abundant natural occurrence as rock salt.",
        applicationFlow: {
            element: "Sodium (Na)",
            property: "High thermal conductivity in liquid state & characteristic yellow D-line emission",
            application: "Fast-breeder nuclear reactor coolant & energy-efficient street lamps",
            product: "Liquid metal nuclear reactors, high-pressure sodium streetlights & table salt"
        },
        applications: [
            {
                title: "Food Preservation & Table Seasoning (NaCl)",
                category: "Everyday Life",
                domain: "Everyday Life",
                why: "Sodium chloride inhibits microbial decay by osmotic dehydration of bacterial cells while activating human taste receptors essential for fluid homeostasis.",
                property: "Osmotic pressure generation & electrolyte balance",
                products: ["Table salt", "Food curing brines", "Canned food preservation"]
            },
            {
                title: "Liquid Metal Coolant in Fast Nuclear Reactors",
                category: "Energy",
                domain: "Industrial Applications",
                why: "Liquid sodium conducts heat over 100 times better than water and boils at 883 °C, allowing unpressurized operation in fast breeder nuclear reactors without moderating neutrons.",
                property: "High thermal conductivity, high boiling point & low neutron moderation",
                products: ["Fast breeder nuclear reactors", "Gen-IV nuclear coolants", "Concentrated solar heat storage"]
            },
            {
                title: "High-Pressure Sodium Highway Lighting",
                category: "Transportation",
                domain: "Industrial Applications",
                why: "Excited sodium vapor emits intense yellow-amber light at the 589 nm D-lines, delivering high luminous efficacy that penetrates atmospheric fog on highways.",
                property: "Strong resonant 589 nm atomic emission spectrum",
                products: ["Highway street lamps", "Industrial warehouse luminaires", "Horticultural grow lamps"]
            },
            {
                title: "Chlor-Alkali Chemical Synthesis Feedstock",
                category: "Chemical Industry",
                domain: "Manufacturing",
                why: "Electrolysis of brine generates sodium hydroxide (caustic soda), chlorine, and hydrogen, supplying the primary bases for soap, paper pulp, and water treatment.",
                property: "Electrolytic decomposition into strong alkali hydroxide",
                products: ["Caustic soda (NaOH)", "Baking soda (NaHCO₃)", "Bleach disinfectants"]
            }
        ]
    },

    // 12. Magnesium (Mg)
    12: {
        importance: "Magnesium is a lightweight structural metal with two-thirds the density of aluminum, offering tremendous strength-to-weight advantages in automotive and aerospace design. In biology, magnesium is the central coordinating metal ion in chlorophyll, making it the elemental engine that captures sunlight to power all terrestrial plant photosynthesis.",
        whyUseful: "Magnesium is useful because of its ultra-low structural density (1.74 g/cm³), excellent vibration dampening capacity, rapid chemical reactivity as Grignard reagents, and bright white combustion flame.",
        applicationFlow: {
            element: "Magnesium (Mg)",
            property: "Ultra-low structural density & high vibration dampening",
            application: "Lightweight automotive die-casting & aerospace alloys",
            product: "Car steering wheels, laptop chassis & emergency rescue flares"
        },
        applications: [
            {
                title: "Automotive & Aerospace Lightweight Castings",
                category: "Transportation",
                domain: "Manufacturing",
                why: "Magnesium die-casting alloys (AZ91D) reduce component weight by 33% compared to aluminum, cutting automotive fuel consumption and EV battery drain.",
                property: "Lowest density of all structural metals (1.74 g/cm³)",
                products: ["Automotive steering column armatures", "Instrument panel cross-beams", "Gearbox casings"]
            },
            {
                title: "Consumer Electronics Lightweight Enclosures",
                category: "Electronics & Technology",
                domain: "Technology",
                why: "Magnesium alloy unibody chassis provide rigid structural protection against drops while shielding delicate electronics from electromagnetic interference.",
                property: "High stiffness-to-weight ratio & electromagnetic shielding",
                products: ["Professional DSLR camera bodies", "Premium ultrabook laptop chassis", "Power tool housings"]
            },
            {
                title: "Emergency Rescue Flares & Pyrotechnics",
                category: "Everyday Life",
                domain: "Everyday Life",
                why: "Magnesium burns intensely in air at over 3,000 °C, generating an incandescent white light visible for miles across open water or rugged mountain terrain.",
                property: "High heat of combustion & radiant emission across visible wavelengths",
                products: ["Maritime distress flares", "Military illumination rounds", "Fireworks flash powders"]
            },
            {
                title: "Medical Antacids & Mineral Supplements",
                category: "Medicine & Healthcare",
                domain: "Medicine",
                why: "Magnesium hydroxide (milk of magnesia) safely neutralizes stomach hydrochloric acid while magnesium ions regulate muscle enzyme functions across the nervous system.",
                property: "Safe alkaline acid-neutralizing buffering & essential enzymatic cofactor",
                products: ["Milk of magnesia antacids", "Epsom salt muscle soaks", "Dietary magnesium citrate tablets"]
            }
        ]
    },

    // 13. Aluminium (Al)
    13: {
        importance: "Aluminium is the most abundant metal in Earth's crust. Lightweight, durable, and naturally protected by a self-healing passivating oxide layer, it is the defining construction and transport metal of the modern era. From high-voltage long-distance electrical power grids to commercial aviation airliners and infinitely recyclable beverage cans, aluminium powers global commerce.",
        whyUseful: "Aluminium is useful because of its low density (2.70 g/cm³), high electrical and thermal conductivity per unit weight, excellent ductility and corrosion resistance, and infinite recyclability.",
        applicationFlow: {
            element: "Aluminium (Al)",
            property: "High strength-to-weight ratio, self-passivating oxide film & electrical conductivity",
            application: "Commercial aircraft airframes & overhead electrical transmission lines",
            product: "Boeing/Airbus airliners, high-voltage power grids & recyclable beverage cans"
        },
        applications: [
            {
                title: "Commercial Aviation Aircraft Structures",
                category: "Aerospace",
                domain: "Industrial Applications",
                why: "Duralumin and aerospace aluminum-zinc alloys (7075-T6) offer high fatigue strength, damage tolerance, and lightweight construction for commercial jetliners.",
                property: "Exceptional specific strength & resistance to atmospheric corrosion",
                products: ["Airplane wing skins", "Fuselage stringers and ribs", "Landing gear forgings"]
            },
            {
                title: "High-Voltage Overhead Power Transmission Lines",
                category: "Energy",
                domain: "Industrial Applications",
                why: "Aluminium conducts electricity with twice the conductivity-to-weight ratio of copper, allowing lightweight cables to span long distances between utility transmission towers without snapping.",
                property: "High electrical conductivity-to-mass ratio & low sag under gravity",
                products: ["Aluminum conductor steel-reinforced (ACSR) cables", "Substation busbars", "Grid transformers"]
            },
            {
                title: "Sustainable Packaging & Beverage Cans",
                category: "Environmental Applications",
                domain: "Everyday Life",
                why: "Provides an impermeable barrier against light, oxygen, and moisture, keeping beverages fresh; recycling used aluminium cans consumes 95% less energy than smelting virgin bauxite ore.",
                property: "Impermeability, lightweight formability & 100% closed-loop recyclability",
                products: ["Soda beverage cans", "Pharmaceutical blister foil", "Aseptic food cartons"]
            },
            {
                title: "Architectural Curtain Walls & Window Frames",
                category: "Construction",
                domain: "Construction",
                why: "Extruded aluminium profiles withstand decades of weathering without rusting or rotting, supporting heavy double-glazed glass panels in modern skyscrapers.",
                property: "Self-healing protective Al₂O₃ oxide layer & precision extrudability",
                products: ["Skyscraper glass curtain frames", "Residential window profiles", "Solar panel mounting rails"]
            },
            {
                title: "Automotive Body Panels & EV Battery Enclosures",
                category: "Transportation",
                domain: "Transportation",
                why: "Extensively used in electric vehicle crash structures and body panels to offset the weight of heavy battery packs and maximize driving range.",
                property: "High energy-absorption during impact & lightweight sheet formability",
                products: ["Electric vehicle battery trays", "Car hoods and doors", "Suspension control arms"]
            }
        ]
    },

    // 14. Silicon (Si)
    14: {
        importance: "Silicon is the foundational material of the modern digital age and the second most abundant element in Earth's crust. Without ultra-pure crystalline silicon, the global semiconductor, computer, internet, and smartphone revolution would not exist. Furthermore, silicon solar photovoltaic cells provide the primary technology driving the worldwide transition to clean renewable electricity.",
        whyUseful: "Silicon is useful because of its semiconductor bandgap (1.12 eV) allowing controllable electron switching, ability to grow huge defect-free single crystals (Czochralski process), stable insulating native oxide (SiO₂), and natural abundance.",
        applicationFlow: {
            element: "Silicon (Si)",
            property: "Semiconductor bandgap & stable insulating native thermal oxide (SiO₂)",
            application: "Microprocessor integrated circuits & photovoltaic solar panels",
            product: "Smartphones, AI server chips, personal computers & rooftop solar arrays"
        },
        applications: [
            {
                title: "Microprocessors & Semiconductor Integrated Circuits",
                category: "Electronics & Technology",
                domain: "Technology",
                why: "Electronic-grade monocrystalline silicon ingots are sliced into ultra-flat wafers, hosting billions of nanometer-scale MOSFET transistors that execute all digital computing logic.",
                property: "Optimal semiconductor bandgap (1.12 eV) & atom-flat crystal surface",
                products: ["Computer CPUs & GPUs", "Smartphone system-on-chip processors", "Memory flash drives"]
            },
            {
                title: "Photovoltaic Solar Energy Panels",
                category: "Energy",
                domain: "Technology",
                why: "Silicon p-n junction solar cells absorb sunlight to generate electron-hole pairs, producing clean DC electricity across utility solar farms and residential rooftops worldwide.",
                property: "High photoelectric conversion efficiency across visible solar spectrum",
                products: ["Monocrystalline solar panels", "Polycrystalline rooftop arrays", "Solar utility farms"]
            },
            {
                title: "Silicone Polymers, Sealants & Medical Implants",
                category: "Manufacturing",
                domain: "Manufacturing",
                why: "Silicon-oxygen backbones produce flexible, hydrophobic, thermally stable silicone rubbers that resist degradation in building joints and medical devices.",
                property: "Thermal flexibility & biological biocompatibility of Si-O polymer chains",
                products: ["Architectural silicone caulking", "Medical prosthetics & catheters", "Kitchen silicone cookware"]
            },
            {
                title: "Construction Concrete & Structural Glass (SiO₂)",
                category: "Construction",
                domain: "Construction",
                why: "Silica sand is melted into clear architectural window glass and serves as the fine aggregate in Portland cement concrete, forming the backbone of modern physical infrastructure.",
                property: "High melting point, compressive strength & optical transparency",
                products: ["Architectural float glass", "Ready-mix structural concrete", "Highways and foundations"]
            },
            {
                title: "Next-Generation Silicon-Carbon Battery Anodes",
                category: "Transportation",
                domain: "Energy",
                why: "Incorporating silicon nanoparticles into lithium-ion battery anodes increases theoretical energy capacity tenfold compared to graphite, dramatically extending EV driving range.",
                property: "Immense theoretical lithium storage capacity (4,200 mAh/g)",
                products: ["Next-gen EV battery cells", "High-capacity drone batteries", "Fast-charging smartphone cells"]
            }
        ]
    },

    // 15. Phosphorus (P)
    15: {
        importance: "Phosphorus is essential for all living cells, forming the sugar-phosphate backbone of DNA and RNA and the universal cellular energy carrier ATP. Without agricultural phosphorus fertilizers, global crop production would collapse. In modern technology, phosphorus is critical in lithium iron phosphate (LFP) batteries that power millions of electric vehicles.",
        whyUseful: "Phosphorus is useful because of its indispensable role in biological energy transfer (ATP), high thermal stability in phosphate lattices, reactivity in matches and pyrotechnics, and dopant properties in semiconductors.",
        applicationFlow: {
            element: "Phosphorus (P)",
            property: "Phosphate crystal lattice stability & fundamental role in cellular energy transfer",
            application: "Lithium iron phosphate (LFP) batteries & agricultural crop fertilizers",
            product: "Tesla Model 3 LFP batteries, agricultural NPK fertilizers & safety matches"
        },
        applications: [
            {
                title: "Agricultural NPK Crop Fertilizers",
                category: "Agriculture",
                domain: "Industrial Applications",
                why: "Phosphate rock is converted into diammonium phosphate (DAP) and superphosphates, stimulating root development, flowering, and energy transfer in commercial agriculture.",
                property: "Essential plant nutrient for ATP synthesis and root growth",
                products: ["Diammonium phosphate (DAP)", "Monoammonium phosphate (MAP)", "Liquid starter fertilizers"]
            },
            {
                title: "Lithium Iron Phosphate (LFP) EV Batteries",
                category: "Energy",
                domain: "Technology",
                why: "Lithium iron phosphate (LiFePO₄) cathode chemistry provides outstanding thermal stability, zero risk of thermal runaway fires, and thousands of deep recharge cycles in electric cars.",
                property: "Robust olivine crystal lattice with high thermal safety",
                products: ["Electric vehicle LFP battery packs", "Commercial grid storage racks", "Solar home storage batteries"]
            },
            {
                title: "Safety Matches & Pyrotechnics",
                category: "Everyday Life",
                domain: "Everyday Life",
                why: "Red phosphorus on the striking strip of matchboxes converts via frictional heat into trace white phosphorus, which ignites potassium chlorate on the match head safely.",
                property: "Frictional conversion into volatile pyrophoric white phosphorus",
                products: ["Safety matchbox strike strips", "Military smoke munitions", "Distress signal flares"]
            },
            {
                title: "Flame Retardants in Plastics & Textiles",
                category: "Manufacturing",
                domain: "Industrial Applications",
                why: "Organophosphate additives promote carbonaceous charring when exposed to fire, cutting off oxygen and halting combustion in furniture foam, automotive interiors, and circuit boards.",
                property: "Char-forming thermal barrier promotion during combustion",
                products: ["Electronics flame retardant plastics", "Aircraft upholstery fabrics", "Construction insulation foams"]
            },
            {
                title: "Semiconductor n-Type Silicon Doping",
                category: "Electronics & Technology",
                domain: "Technology",
                why: "Ion-implanting pentavalent phosphorus atoms into silicon introduces donor electrons, creating n-type semiconductor regions essential for microchip transistors and solar cells.",
                property: "Pentavalent donor electron configuration in group 15",
                products: ["Silicon wafer transistors", "Photovoltaic emitter layers", "Power diodes"]
            }
        ]
    },

    // 16. Sulfur (S)
    16: {
        importance: "Sulfur is a vibrant yellow nonmetal that drives global heavy manufacturing through sulfuric acid, the single most produced chemical in the world and a direct metric of national industrial health. It is also an essential biological element, forming disulfide cross-links in the amino acids cysteine and methionine that give shape and strength to proteins such as hair, skin, and enzymes.",
        whyUseful: "Sulfur is useful because of its ability to cross-link rubber polymer chains (vulcanization), high acidity and oxidation power of its oxides, antifungal properties, and vital biological disulfide linkages.",
        applicationFlow: {
            element: "Sulfur (S)",
            property: "Polymer chain cross-linking & precursor to strong mineral acid (H₂SO₄)",
            application: "Automotive tire rubber vulcanization & sulfuric acid manufacturing",
            product: "Vehicle all-weather tires, lead-acid car batteries & agricultural fungicides"
        },
        applications: [
            {
                title: "Industrial Sulfuric Acid (H₂SO₄) Production",
                category: "Chemical Industry",
                domain: "Industrial Applications",
                why: "Sulfur is oxidized to SO₂ and catalyzed to sulfuric acid, the universal solvent and reagent used in fertilizer manufacturing, metal leaching, and battery acid worldwide.",
                property: "Readily forms stable trioxide and highly hygroscopic diprotic acid",
                products: ["Industrial chemical reagent", "Lead-acid vehicle battery electrolyte", "Ore mineral leaching acid"]
            },
            {
                title: "Automotive Tire Rubber Vulcanization",
                category: "Transportation",
                domain: "Manufacturing",
                why: "Heating raw natural or synthetic rubber with sulfur creates covalent sulfur-sulfur cross-links between polyisoprene chains, turning sticky latex into tough, elastic, durable tire tread.",
                property: "Formation of robust flexible covalent disulfide cross-links",
                products: ["Automotive vehicle tires", "Conveyor belts", "Rubber gaskets and O-rings"]
            },
            {
                title: "Agricultural Fungicides & Soil Acidifiers",
                category: "Agriculture",
                domain: "Agriculture",
                why: "Elemental sulfur dust disrupts fungal spore respiration and electron transport, controlling powdery mildew on vineyards and orchards while lowering alkaline soil pH.",
                property: "Fungicidal respiratory inhibition & natural soil acidification",
                products: ["Vineyard sulfur dusts", "Organic orchard fungicides", "Soil sulfur conditioning granules"]
            },
            {
                title: "Pharmaceuticals & Antibacterial Sulfa Drugs",
                category: "Medicine & Healthcare",
                domain: "Medicine",
                why: "Sulfonamide functional groups block bacterial folic acid synthesis, providing historic and modern antibacterial therapeutics, diuretics, and dermatological acne creams.",
                property: "Biological enzyme competitive inhibition & cellular penetration",
                products: ["Sulfamethoxazole antibiotics", "Dermatology acne soaps", "Anti-inflammatory arthritis drugs"]
            }
        ]
    },

    // 17. Chlorine (Cl)
    17: {
        importance: "Chlorine is a halogen whose discovery revolutionized public health by eradicating waterborne cholera and typhoid through drinking water disinfection. In construction and everyday materials, chlorine is the key building block of polyvinyl chloride (PVC), the most widely used piping and conduit polymer in modern global infrastructure.",
        whyUseful: "Chlorine is useful because of its potent oxidizing and antimicrobial capabilities, high reactivity forming vinyl monomers, bleaching power, and vital role as chloride ions in human physiology.",
        applicationFlow: {
            element: "Chlorine (Cl)",
            property: "Powerful germicidal oxidation & vinyl monomer polymerizability",
            application: "Municipal drinking water sanitation & PVC piping manufacturing",
            product: "Safe municipal tap water, PVC plumbing pipes & household bleach"
        },
        applications: [
            {
                title: "Municipal Drinking Water Disinfection & Sanitation",
                category: "Environmental Applications",
                domain: "Industrial Applications",
                why: "Chlorine forms hypochlorous acid (HOCl) in water, oxidizing bacterial cell walls and destroying viral pathogens, credited with saving millions of lives from cholera.",
                property: "Potent cellular membrane oxidation & residual germicidal persistence",
                products: ["Municipal tap water systems", "Swimming pool disinfection tablets", "Disaster relief water purification"]
            },
            {
                title: "Polyvinyl Chloride (PVC) Construction Plastics",
                category: "Construction",
                domain: "Construction",
                why: "Reacting chlorine with ethylene produces vinyl chloride monomer, polymerized into PVC pipes that resist corrosion, chemicals, and microbial decay for over a century.",
                property: "Chemical bond stability & flame-retardant chlorine backbone",
                products: ["Underground municipal water mains", "Electrical wire conduits", "Vinyl siding and flooring"]
            },
            {
                title: "Household & Hospital Bleach Disinfectants",
                category: "Everyday Life",
                domain: "Everyday Life",
                why: "Sodium hypochlorite (NaOCl) rapidly deactivates bloodborne viruses, bacteria, and spores, providing hospital hygiene and household sanitation.",
                property: "Rapid oxidation of biological pigments and viral protein capsids",
                products: ["Clorox household bleach", "Hospital surface disinfectant sprays", "Laundry stain removers"]
            },
            {
                title: "Pharmaceutical & Chemical Intermediates",
                category: "Medicine & Healthcare",
                domain: "Technology",
                why: "Over 80% of all commercial pharmaceuticals require chlorine chemistry as reaction solvents, catalysts, or molecular substituents during multi-step organic synthesis.",
                property: "Excellent leaving-group kinetics in nucleophilic substitutions",
                products: ["Antibiotics & pain relievers", "Cardiovascular medications", "Agricultural crop protection chemicals"]
            }
        ]
    },

    // 18. Argon (Ar)
    18: {
        importance: "Argon is the third most abundant gas in Earth's atmosphere, constituting approximately 0.93% of the air we breathe. Completely inert, non-toxic, and economically extracted during air liquefaction, argon is the premier protective shielding gas for advanced metallurgy, silicon single-crystal manufacturing, and energy-efficient building windows.",
        whyUseful: "Argon is useful because of its absolute chemical inertness, high density compared to air, low thermal conductivity, and abundant atmospheric availability.",
        applicationFlow: {
            element: "Argon (Ar)",
            property: "Complete chemical non-reactivity & low thermal conductivity",
            application: "Inert arc welding shielding & insulated double-pane window glazing",
            product: "TIG/MIG welding torches, energy-efficient building windows & silicon wafers"
        },
        applications: [
            {
                title: "Inert Gas Shielded Arc Welding (TIG / MIG)",
                category: "Manufacturing",
                domain: "Industrial Applications",
                why: "Blankets the molten electric weld pool, completely blocking atmospheric oxygen and nitrogen from causing brittle oxide and nitride defects in stainless steel and titanium.",
                property: "Heavier than air (displaces oxygen) & zero chemical reactivity",
                products: ["Aerospace TIG welding rigs", "Automotive robotic welding lines", "Pipeline construction torches"]
            },
            {
                title: "Energy-Efficient Insulated Window Glazing",
                category: "Construction",
                domain: "Everyday Life",
                why: "Filled into the sealed hermetic space between double- and triple-pane window glass to reduce heat conduction by 30% compared to air, cutting heating and cooling bills.",
                property: "34% lower thermal conductivity than ambient air",
                products: ["Low-E residential window units", "Commercial architectural glass", "Refrigerated display doors"]
            },
            {
                title: "Semiconductor Silicon Crystal Growing (Czochralski)",
                category: "Electronics & Technology",
                domain: "Technology",
                why: "Prevents molten silicon at 1,420 °C from oxidizing while growing gigantic electronic-grade monocrystalline ingots inside vacuum furnaces.",
                property: "Complete chemical inertness at ultra-high molten temperatures",
                products: ["Czochralski crystal growth furnaces", "Semiconductor silicon boules", "Solar wafer pullers"]
            },
            {
                title: "Museum Preservation of Historic Documents",
                category: "Scientific Research",
                domain: "Everyday Life",
                why: "Hermetically sealed display cases housing historic treasures like the US Declaration of Independence are bathed in argon to halt paper oxidation and biological rot.",
                property: "Zero moisture, zero oxygen & zero chemical degradation over centuries",
                products: ["National Archives document display cases", "Vintage wine preservation systems", "Rare museum artifact vaults"]
            }
        ]
    },

    // 19. Potassium (K)
    19: {
        importance: "Potassium is an essential alkali metal required by every living cell. In animals, the sodium-potassium pump consumes a major share of total cellular ATP to maintain resting membrane potentials, allowing neurons to fire and the heart to beat. In agriculture, potash fertilizers are mandatory for crop water regulation, disease resistance, and fruit development.",
        whyUseful: "Potassium is useful because of its vital role in plant stomatal regulation, electrolyte conduction in nervous tissue, high reactivity forming specialty glasses, and liquid metal heat transfer.",
        applicationFlow: {
            element: "Potassium (K)",
            property: "Stomatal osmotic enzyme activation & cellular nerve conduction",
            application: "Agricultural potash fertilizers & smartphone cover glass strengthening",
            product: "Potash fertilizers, Gorilla Glass chemically strengthened screens & dietary supplements"
        },
        applications: [
            {
                title: "Agricultural Potash Crop Fertilizers",
                category: "Agriculture",
                domain: "Agriculture",
                why: "Supplies essential K+ ions that regulate leaf stomata opening, optimize plant water retention, activate photosynthesis enzymes, and boost crop drought resistance.",
                property: "Universal physiological cofactor for over 60 plant enzymes",
                products: ["Muriate of potash (KCl)", "Sulfate of potash (SOP)", "Water-soluble drip fertilizers"]
            },
            {
                title: "Chemically Strengthened Smartphone Glass (Gorilla Glass)",
                category: "Electronics & Technology",
                domain: "Technology",
                why: "Submerging aluminosilicate glass into molten potassium nitrate baths forces larger potassium ions to replace smaller sodium ions on the surface, creating high compressive stress that resists cracking.",
                property: "Larger ionic radius (138 pm vs 102 pm for Na+) inducing compressive surface stress",
                products: ["Corning Gorilla Glass phone covers", "Automotive windshields", "Aviation cockpit displays"]
            },
            {
                title: "Electrolyte Balance & Cardiac Function",
                category: "Medicine & Healthcare",
                domain: "Medicine",
                why: "Potassium chloride solutions restore serum potassium in hypokalemia, preventing cardiac arrhythmias, muscle cramps, and cardiovascular hypertension.",
                property: "Primary intracellular cation regulating cardiac muscle polarization",
                products: ["Intravenous potassium chloride infusions", "Oral potassium citrate supplements", "Low-sodium salt substitutes"]
            },
            {
                title: "Liquid Metal Coolants & Specialty Soaps",
                category: "Manufacturing",
                domain: "Manufacturing",
                why: "Saponification with potassium hydroxide produces soft liquid soaps and surgical detergents; alloyed with sodium (NaK), it forms a liquid metal down to -12.6 °C.",
                property: "High soap solubility & low melting eutectic liquid formation",
                products: ["Liquid Castile hand soaps", "NaK liquid metal nuclear coolants", "Industrial degreasers"]
            }
        ]
    },

    // 20. Calcium (Ca)
    20: {
        importance: "Calcium is the fifth most abundant element in Earth's crust and the most abundant metal in the human body, providing the structural mineral framework of bones and teeth as hydroxyapatite. In engineering, calcium carbonate and lime form the basis of cement and concrete, the physical foundation upon which modern human civilization is built.",
        whyUseful: "Calcium is useful because of its structural rigidity in mineral apatites, hydraulic binding in cement silicates, strong affinity for oxygen/sulfur in steel deoxidation, and universal intracellular secondary messenger signaling.",
        applicationFlow: {
            element: "Calcium (Ca)",
            property: "Hydraulic hydration binding & mineralization of bio-apatite",
            application: "Portland cement concrete construction & dietary bone health",
            product: "Skyscraper concrete foundations, bone health supplements & clean steel deoxidizers"
        },
        applications: [
            {
                title: "Portland Cement & Structural Concrete Construction",
                category: "Construction",
                domain: "Construction",
                why: "Limestone (CaCO₃) is calcined into lime and clinkered into tricalcium silicate, which reacts with water to form interlocking calcium silicate hydrate crystals that bond concrete aggregate.",
                property: "Exothermic hydraulic crystallization forming monolithic strength",
                products: ["Portland cement bags", "High-rise concrete foundations", "Bridges, dams & highway overpasses"]
            },
            {
                title: "Human Bone Health & Osteoporosis Prevention",
                category: "Medicine & Healthcare",
                domain: "Everyday Life",
                why: "Precipitates into calcium phosphate hydroxyapatite [Ca₁₀(PO₄)₆(OH)₂], giving compressive strength to skeletal bones and teeth while regulating muscular heart contractions.",
                property: "Bio-mineralization into rigid hydroxyapatite crystalline matrices",
                products: ["Calcium carbonate dietary tablets", "Calcium citrate bone supplements", "Dental tooth remineralizing pastes"]
            },
            {
                title: "Clean Steelmaking Deoxidation & Desulfurization",
                category: "Manufacturing",
                domain: "Industrial Applications",
                why: "Injecting calcium-silicon wire into molten steel scavenges dissolved oxygen and sulfur, converting brittle alumina stringers into harmless spherical calcium aluminates.",
                property: "Powerful chemical affinity for sulfur and oxygen impurities",
                products: ["Ladle metallurgy cored wire", "High-cleanliness automotive gear steels", "Pipeline alloy plates"]
            },
            {
                title: "Paper Coating & Plastic Filler (Precipitated CaCO₃)",
                category: "Manufacturing",
                domain: "Manufacturing",
                why: "Precipitated calcium carbonate fills voids between cellulose paper fibers, boosting paper brightness, opacity, ink holdout, and print smoothness while lowering pulp costs.",
                property: "High optical whiteness, neutral pH & controlled micro-particle size",
                products: ["Bright white printing copy paper", "Breathable diaper plastic films", "Glossy magazine coatings"]
            }
        ]
    },

    // 22. Titanium (Ti)
    22: {
        importance: "Titanium is an exceptional transition metal boasting the highest strength-to-density ratio of any metallic element and peerless resistance to seawater and chemical corrosion. In medicine, its remarkable biocompatibility allows human bone tissue to osseointegrate directly onto its surface, revolutionizing orthopedic implants and joint replacements. In aerospace, titanium alloys form high-temperature jet engine compressor disks and supersonic airframes.",
        whyUseful: "Titanium is useful because of its extreme strength-to-weight ratio, biological osseointegration, high melting point (1,668 °C), and impervious self-passivating TiO₂ oxide layer.",
        applicationFlow: {
            element: "Titanium (Ti)",
            property: "Highest strength-to-weight ratio & complete biological osseointegration",
            application: "Aerospace jet engine components & medical orthopedic implants",
            product: "Jet engine turbines, artificial hip joints & dental implants"
        },
        applications: [
            {
                title: "Aerospace Jet Engines & Airframe Forgings",
                category: "Aerospace",
                domain: "Industrial Applications",
                why: "Ti-6Al-4V titanium alloy withstands operating temperatures up to 600 °C while enduring centrifugal stress inside commercial and military jet turbine fan blades.",
                property: "Exceptional specific strength & high creep resistance",
                products: ["Turbofan compressor blades", "Landing gear load beams", "Supersonic fighter fuselage bulkheads"]
            },
            {
                title: "Medical Orthopedic & Dental Implants",
                category: "Medicine & Healthcare",
                domain: "Medicine",
                why: "Human bone osteoblasts grow directly into porous titanium surfaces (osseointegration) without immune rejection, corrosion, or foreign-body inflammation.",
                property: "Biocompatible inert TiO₂ oxide film matching bone elasticity",
                products: ["Artificial hip and knee joints", "Titanium dental implant screws", "Cranial bone fixation plates"]
            },
            {
                title: "Marine Seawater Desalination & Chemical Piping",
                category: "Environmental Applications",
                domain: "Industrial Applications",
                why: "Impervious to chloride pitting attack by hot ocean brine, making it the premier material for offshore oil rigs and coastal thermal desalination heat exchangers.",
                property: "Total immunity to seawater pitting and crevice corrosion",
                products: ["Seawater desalination condenser tubes", "Offshore drilling risers", "Chemical chlorination reactors"]
            },
            {
                title: "Titanium Dioxide (TiO₂) Brilliant White Pigment",
                category: "Everyday Life",
                domain: "Everyday Life",
                why: "Titanium dioxide particles possess an immense refractive index (2.7), scattering all visible light to provide non-toxic, brilliant opacity in paints, sunscreens, and food coatings.",
                property: "Highest refractive index of any white mineral pigment",
                products: ["Architectural house paints", "Mineral UV sunscreens", "Bright white paper and plastics"]
            }
        ]
    },

    // 26. Iron (Fe)
    26: {
        importance: "Iron is the cornerstone metal of human civilization and constitutes over 90% of all refined metal production worldwide. As the core constituent of steel, iron provides the structural integrity for skyscrapers, bridges, railways, and industrial machinery. In biology, iron is the essential central transition metal in hemoglobin, transporting oxygen throughout the human bloodstream.",
        whyUseful: "Iron is useful because of its high mechanical strength, ability to form versatile high-strength alloys like steel, low cost and abundance, and ferromagnetic properties.",
        applicationFlow: {
            element: "Iron (Fe)",
            property: "High tensile strength & ability to form useful alloys (steel)",
            application: "Construction steel & automotive machinery",
            product: "Skyscrapers, bridges, automotive chassis & heavy industrial tools"
        },
        applications: [
            {
                title: "Construction & Reinforced Concrete",
                category: "Construction",
                domain: "Construction",
                why: "Iron alloyed with carbon forms structural steel beams and rebar that withstand colossal compressive and tensile loads in high-rise buildings and infrastructure.",
                property: "High tensile strength and alloy elasticity",
                products: ["Structural I-beams", "Concrete reinforcement rebar", "Bridge trusses & suspension cables"]
            },
            {
                title: "Steel Production & Heavy Industry",
                category: "Manufacturing",
                domain: "Industrial Applications",
                why: "Molten pig iron from blast furnaces is converted into thousands of grades of carbon and alloy steels tailored for hardness, toughness, and wear resistance.",
                property: "Interstitial carbon hardening & martensitic phase transformation",
                products: ["Carbon steel plate", "Forged industrial machinery gears", "Railway tracks & train wheels"]
            },
            {
                title: "Automotive & Transportation Engineering",
                category: "Transportation",
                domain: "Transportation",
                why: "High-strength steel and cast iron form engine blocks, transmission gears, safety cages, and brake rotors with proven impact energy absorption.",
                property: "Fatigue endurance & crash impact energy absorption",
                products: ["Vehicle engine blocks", "Chassis safety frames", "Automotive transmission gears"]
            },
            {
                title: "Heavy Machinery, Cutlery & Hand Tools",
                category: "Manufacturing",
                domain: "Industrial Applications",
                why: "Heat-treated tool steels hold sharp cutting edges and resist blunt deformation under repetitive industrial mechanical stress.",
                property: "Vickers hardness, shear strength & fracture toughness",
                products: ["Excavator digging buckets", "Machinist cutting tools & drills", "Wrenches, hammers & hand tools"]
            },
            {
                title: "Electromagnetic Cores & Transformers",
                category: "Energy",
                domain: "Technology",
                why: "Silicon-iron electrical steel exhibits high magnetic permeability and low hysteresis loss, channeling alternating magnetic flux in power grid transformers.",
                property: "High magnetic saturation (2.15 T) & low core eddy current losses",
                products: ["Electrical utility transformers", "Electric motor stators & rotors", "Inductor chokes"]
            }
        ]
    },

    // 27. Cobalt (Co)
    27: {
        importance: "Cobalt is a ferromagnetic transition metal vital for modern high-energy density lithium-ion batteries and high-temperature jet aircraft superalloys. In oncology, the synthetic radioisotope Cobalt-60 serves as a standard radiation therapy source for destroying deep-seated tumors. Biologically, cobalt is the essential coordinating trace atom in Vitamin B12 (cobalamin), required for human red blood cell synthesis.",
        whyUseful: "Cobalt is useful because of its thermal stability in superalloys at temperatures exceeding 1,000 °C, high magnetic Curie temperature (1,121 °C), battery cathode charge transfer efficiency, and biological enzyme role.",
        applicationFlow: {
            element: "Cobalt (Co)",
            property: "High-temperature mechanical stability & cathode electrochemical cycling",
            application: "EV lithium-ion battery cathodes & aviation jet turbine superalloys",
            product: "Electric vehicle batteries, jet engine turbine disks & cancer radiotherapy units"
        },
        applications: [
            {
                title: "Lithium-Ion Battery Cathodes (NMC / LCO)",
                category: "Energy",
                domain: "Technology",
                why: "Cobalt stabilizes the layered crystal structure of nickel-manganese-cobalt (NMC) cathodes, preventing structural degradation during high-rate fast charging.",
                property: "High charge-discharge reversibility & crystalline lattice stabilization",
                products: ["EV battery cathode materials", "Smartphone battery packs", "Energy storage utility modules"]
            },
            {
                title: "Aerospace Jet Turbine Superalloys",
                category: "Aerospace",
                domain: "Industrial Applications",
                why: "Cobalt-base superalloys retain their structural yield strength and hot corrosion resistance inside combustion chambers where temperatures exceed 1,050 °C.",
                property: "High melting point (1,495 °C) & exceptional thermal fatigue resistance",
                products: ["Jet engine turbine vanes", "Industrial gas turbine blades", "Rocket combustion liners"]
            },
            {
                title: "Cobalt-60 Medical Radiotherapy & Sterilization",
                category: "Medicine & Healthcare",
                domain: "Medicine",
                why: "Radioactive Cobalt-60 decays with emission of high-energy gamma rays (1.17 and 1.33 MeV), destroying tumor DNA in Gamma Knife surgery and sterilizing medical syringes.",
                property: "Intense penetrating gamma radiation emission",
                products: ["Gamma Knife brain tumor surgery units", "Medical device radiation sterilizers", "Industrial weld radiography sources"]
            },
            {
                title: "Alnico & High-Field Permanent Magnets",
                category: "Manufacturing",
                domain: "Technology",
                why: "Alloyed with aluminum and nickel, cobalt produces permanent magnets that operate up to 550 °C without demagnetizing, ideal for guitar pickups and aircraft gauges.",
                property: "Highest Curie temperature of any element (1,121 °C)",
                products: ["Electric guitar audio pickups", "Aircraft cockpit instrumentation", "Electric motor rotors"]
            }
        ]
    },

    // 28. Nickel (Ni)
    28: {
        importance: "Nickel is a silvery-white transition metal that confers corrosion resistance, ductility, and high-temperature strength to stainless steels and advanced superalloys. In the global clean energy transition, nickel is the dominant metal in high-capacity lithium-ion battery chemistries (NMC 811), delivering extended driving ranges for electric passenger vehicles.",
        whyUseful: "Nickel is useful because of its remarkable resistance to oxidation and corrosion at high temperatures, ability to form austenitic face-centered cubic alloys, catalytic hydrogen transfer, and high battery energy density.",
        applicationFlow: {
            element: "Nickel (Ni)",
            property: "Corrosion resistance & high gravimetric energy density in battery cathodes",
            application: "Austenitic stainless steel manufacturing & high-nickel EV batteries",
            product: "Stainless steel food equipment, Tesla Model Y batteries & marine propellers"
        },
        applications: [
            {
                title: "Stainless Steel Production (304 / 316 Grades)",
                category: "Manufacturing",
                domain: "Industrial Applications",
                why: "Adding 8% to 12% nickel stabilizes the austenitic crystal structure of iron-chromium steel, creating ductile, impact-tough stainless steel that resists marine pitting and kitchen acids.",
                property: "Austenite phase stabilization & resistance to non-oxidizing acids",
                products: ["Commercial food processing equipment", "Architectural building cladding", "Chemical storage vessels"]
            },
            {
                title: "High-Nickel Electric Vehicle Batteries (NMC 811)",
                category: "Energy",
                domain: "Technology",
                why: "High nickel content in battery cathodes increases specific energy density above 250 Wh/kg, allowing electric vehicles to travel over 300 miles on a single charge.",
                property: "High redox potential & dense electrochemical charge storage",
                products: ["Long-range EV battery packs", "Electric delivery van battery modules", "High-power electric tool batteries"]
            },
            {
                title: "Nickel-Base Jet Engine Superalloys (Inconel)",
                category: "Aerospace",
                domain: "Industrial Applications",
                why: "Precipitation-hardened Inconel alloys maintain structural rigidity and resist oxidation under intense mechanical centrifugal stress inside supersonic jet engines.",
                property: "Gamma-prime Ni₃(Al,Ti) intermetallic precipitate strengthening",
                products: ["Aviation gas turbine discs", "Rocket engine exhaust manifolds", "Nuclear steam generator tubing"]
            },
            {
                title: "Electroplating & Decorative Protective Finishes",
                category: "Everyday Life",
                domain: "Everyday Life",
                why: "Bright nickel electroplating coats brass and steel with a mirror-bright, wear-resistant, anti-tarnish layer that serves as the base for bright chrome finishes.",
                property: "High electrodeposition hardness & mirror-like specular leveling",
                products: ["Bathroom plumbing faucets", "Automotive chrome bumpers", "Door handles & architectural hardware"]
            }
        ]
    },

    // 29. Copper (Cu) - Exact match to user specification
    29: {
        importance: "Copper is one of the earliest metals discovered and shaped by human civilization, ushering in the Bronze Age. In the modern world, its exceptional electrical conductivity makes it the backbone of the global electric power grid, renewable energy infrastructure, and telecommunications. Furthermore, copper's natural oligodynamic antimicrobial properties provide self-sanitizing protection in medical facilities.",
        whyUseful: "Copper is widely used in electrical applications because of its high electrical conductivity, ductility and corrosion resistance.",
        applicationFlow: {
            element: "Copper (Cu)",
            property: "High electrical conductivity & ductility",
            application: "Electrical wiring & power distribution",
            product: "Power grids, building wiring & electronics"
        },
        applications: [
            {
                title: "Electrical Wiring & Power Transmission",
                category: "Energy",
                domain: "Industrial Applications",
                why: "Copper has very high electrical conductivity, second only to silver among pure metals, allowing massive electric currents to flow with minimal joule heating losses.",
                property: "Electrical conductivity (5.96 × 10⁷ S/m) & high ductility",
                products: ["High-voltage power transmission cables", "Electric utility grid transformers", "Industrial electric motors & generators"]
            },
            {
                title: "Printed Circuit Boards & Telecommunications",
                category: "Electronics & Technology",
                domain: "Technology",
                why: "Etched copper traces on printed circuit boards interconnect microprocessors and electronic components with high signal integrity and low resistive attenuation.",
                property: "Low electrical resistivity & solderability",
                products: ["Computer printed circuit boards (PCBs)", "High-speed telecommunication cables", "Smartphone micro-circuitry"]
            },
            {
                title: "Plumbing, Roofing & Building Materials",
                category: "Construction",
                domain: "Construction",
                why: "Copper naturally forms a protective patina against water corrosion, is impermeable to contaminants, and is easily bent and soldered into durable potable water piping.",
                property: "Corrosion resistance, impermeability & thermal stability",
                products: ["Domestic potable water pipes", "Architectural copper roofing & gutters", "HVAC refrigeration tubing"]
            },
            {
                title: "Household Equipment & Kitchenware",
                category: "Everyday Life",
                domain: "Everyday Life",
                why: "High thermal conductivity ensures even, rapid heat distribution without hot spots in gourmet cookware, while durability suits household appliances.",
                property: "High thermal conductivity (401 W/m·K) & malleable formability",
                products: ["Gourmet cookware & sauté pans", "Household electrical appliances", "Traditional brass and bronze hardware"]
            },
            {
                title: "Antimicrobial Touch Surfaces & Coinage",
                category: "Medicine & Healthcare",
                domain: "Everyday Life",
                why: "Copper ions rupture bacterial membranes and destroy viral RNA/DNA within hours (oligodynamic effect), reducing hospital-acquired infections on touched surfaces.",
                property: "Oligodynamic contact antimicrobial activity & tarnish resistance",
                products: ["Hospital bed rails & door push plates", "Circulating metallic currency coins", "Water sanitization filtration meshes"]
            }
        ]
    },

    // 30. Zinc (Zn)
    30: {
        importance: "Zinc is an essential transition metal whose primary industrial mission is the sacrificial corrosion protection of steel through hot-dip galvanization. In human physiology, zinc is a vital micronutrient present in over 300 metabolic enzymes regulating DNA expression, wound healing, and immune defense against viral pathogens.",
        whyUseful: "Zinc is useful because of its lower reduction potential relative to iron (making it an ideal sacrificial anode), low melting point for die-casting (419.5 °C), and biological enzyme active-center coordination.",
        applicationFlow: {
            element: "Zinc (Zn)",
            property: "Sacrificial galvanic cathodic protection & low melting die-castability",
            application: "Galvanized structural steel & zinc-diecast automotive hardware",
            product: "Galvanized steel guardrails, car door locks & dietary immune lozenges"
        },
        applications: [
            {
                title: "Hot-Dip Galvanization of Structural Steel",
                category: "Construction",
                domain: "Construction",
                why: "Zinc sacrifices itself galvanically to protect steel: if the coating is scratched, zinc corrodes first, preventing underlying structural steel from rusting for 50+ years.",
                property: "Lower standard reduction potential (-0.76 V) than iron",
                products: ["Highway highway guardrails", "Galvanized metal roofing sheets", "Bridge steel girders"]
            },
            {
                title: "Precision Die-Casting Alloys (Zamak)",
                category: "Manufacturing",
                domain: "Manufacturing",
                why: "Zinc alloys melt at a low 385–420 °C and flow smoothly into intricate steel molds under high pressure, producing strong, complex mechanical components.",
                property: "Low melting point, high fluidity & excellent dimensional precision",
                products: ["Automotive door handles and lock mechanisms", "Precision zipper sliders", "Carburetor bodies"]
            },
            {
                title: "Human Immune Health & Wound Healing",
                category: "Medicine & Healthcare",
                domain: "Everyday Life",
                why: "Zinc ions coordinate inside zinc finger proteins that regulate genetic transcription and support T-lymphocyte immune cells fighting common cold viruses.",
                property: "Essential cofactor for over 300 cellular human enzymes",
                products: ["Zinc gluconate cold lozenges", "Calamine skin rash lotions", "Daily dietary multivitamin tablets"]
            },
            {
                title: "Brass Alloy Manufacturing (with Copper)",
                category: "Manufacturing",
                domain: "Industrial Applications",
                why: "Alloying 30% to 40% zinc into copper creates brass, which is harder than copper, acoustically resonant for musical instruments, and resistant to marine bio-fouling.",
                property: "Solid solution strengthening in copper alpha-brass matrix",
                products: ["Musical brass trumpets & horns", "Plumbing ball valves & fittings", "Ammunition shell casings"]
            }
        ]
    },

    // 47. Silver (Ag)
    47: {
        importance: "Silver has the highest electrical conductivity, highest thermal conductivity, and highest optical reflectivity of any known metal on the periodic table. These unmatched physical properties make it vital in the green energy transition for solar photovoltaic conductive paste, microelectronic switches, and life-saving antimicrobial burn dressings.",
        whyUseful: "Silver is useful because of its unsurpassed electrical conductivity (6.30 × 10⁷ S/m), peak optical reflectivity (99% across visible light), antibacterial oligodynamic ions, and monetary prestige.",
        applicationFlow: {
            element: "Silver (Ag)",
            property: "Highest electrical conductivity & highest visible light reflectivity",
            application: "Photovoltaic solar cell front contacts & optical mirrors",
            product: "Solar panels, smartphone circuit contacts & antimicrobial wound dressings"
        },
        applications: [
            {
                title: "Photovoltaic Solar Panel Conductive Grid Paste",
                category: "Energy",
                domain: "Technology",
                why: "Silver metallization paste is screen-printed onto silicon solar wafers to form the microscopic front contact fingers that collect generated solar electrons with minimal resistive loss.",
                property: "Highest electrical conductivity of any metal (6.30 × 10⁷ S/m)",
                products: ["Solar photovoltaic panels", "Silicon solar cell wafers", "Solar farm string inverters"]
            },
            {
                title: "High-Reliability Electrical Contacts & Switches",
                category: "Electronics & Technology",
                domain: "Technology",
                why: "Pure silver and silver-cadmium oxide contacts carry heavy electrical loads in circuit breakers and switches without overheating or developing resistive contact oxide coatings.",
                property: "Lowest contact resistance & resistance to contact oxidation",
                products: ["Automotive electrical relays", "High-power industrial circuit breakers", "Membrane computer switches"]
            },
            {
                title: "Medical Antimicrobial Wound Dressings & Catheters",
                category: "Medicine & Healthcare",
                domain: "Medicine",
                why: "Silver ions (Ag+) bind to bacterial cell walls and disrupt cellular respiratory enzymes, eradicating antibiotic-resistant bacteria (MRSA) in severe burn treatments.",
                property: "Broad-spectrum oligodynamic bactericidal ion release",
                products: ["Acticoat silver burn dressings", "Silver-coated urinary catheters", "Antimicrobial endotracheal tubes"]
            },
            {
                title: "High-Reflectivity Optical Mirrors & Telescopes",
                category: "Scientific Research",
                domain: "Technology",
                why: "Vacuum-deposited silver reflects 99% of incident visible and infrared light, coated onto scientific telescope mirrors and concentrated solar thermal power collectors.",
                property: "Peak optical reflectance across 450 nm to 10,000 nm wavelengths",
                products: ["Astronomical observatory mirrors", "Concentrated solar parabolic mirrors", "High-end laser optics"]
            },
            {
                title: "Fine Jewelry, Tableware & Investment Bullion",
                category: "Everyday Life",
                domain: "Everyday Life",
                why: "Sterling silver (92.5% Ag) combines luminous white luster with sufficient alloy hardness for timeless jewelry, silverware, and recognized global investment coins.",
                property: "High metallurgical ductility & prestigious monetary value",
                products: ["Sterling silver jewelry", "Investment silver bullion coins (American Eagles)", "Luxury decorative silverware"]
            }
        ]
    },

    // 79. Gold (Au)
    79: {
        importance: "Gold is the most noble and malleable of all chemical elements, completely impervious to air, water, and most chemical acids. For millennia the supreme global store of value and symbol of wealth, gold today plays an irreplaceable technical role in microelectronics, connecting billions of microscopic silicon chips with corrosion-proof gold bonding wire.",
        whyUseful: "Gold is useful because of its complete chemical nobility (zero tarnish or corrosion), extraordinary ductility (1 gram can be drawn into 2 km of wire), electrical conductivity, and infrared reflectivity.",
        applicationFlow: {
            element: "Gold (Au)",
            property: "Complete chemical nobility, zero tarnish & extreme malleability",
            application: "Microelectronic wire bonding & space satellite thermal insulation",
            product: "Computer microprocessor chips, James Webb Space Telescope mirrors & investment bullion"
        },
        applications: [
            {
                title: "Semiconductor Microchip Wire Bonding",
                category: "Electronics & Technology",
                domain: "Technology",
                why: "Ultra-fine gold wire (thinner than human hair) connects silicon microchip dies to their ceramic package leads, guaranteeing zero corrosion and reliable electrical contacts for decades.",
                property: "Complete oxidation immunity & extreme ductile micro-wire drawn capability",
                products: ["Computer CPU bonding wires", "Automotive airbag sensor chips", "Aerospace flight control computers"]
            },
            {
                title: "James Webb Space Telescope Infrared Mirrors",
                category: "Aerospace",
                domain: "Technology",
                why: "A vapor-deposited 100-nanometer gold coating on the James Webb Space Telescope's 18 beryllium mirror segments provides 98% reflectivity for faint infrared light from the early universe.",
                property: "Unsurpassed optical reflectivity across infrared wavelengths (0.6–28 µm)",
                products: ["James Webb Space Telescope mirrors", "Satellite thermal blankets", "Astronaut helmet sun visors"]
            },
            {
                title: "Global Financial Reserves & Investment Bullion",
                category: "Everyday Life",
                domain: "Everyday Life",
                why: "Central banks hold gold as the premier tier-1 reserve asset and safe-haven store of value, recognized internationally as sound money across human civilizations.",
                property: "Chemical indestructibility, absolute scarcity & high density (19.3 g/cm³)",
                products: ["Central bank gold reserve bars", "Investment bullion coins (Krugerrands, Maples)", "Gold exchange-traded funds (ETFs)"]
            },
            {
                title: "Biocompatible Dental Crowns & Restorations",
                category: "Medicine & Healthcare",
                domain: "Medicine",
                why: "High-karat dental gold alloys resist oral acids, do not wear away opposing natural teeth, and survive chewing stresses in the mouth for over 40 years without degradation.",
                property: "Total oral biocompatibility & elastic modulus matching natural tooth dentin",
                products: ["Cast gold molar crowns", "Dental bridge frameworks", "Gold inlays and onlays"]
            }
        ]
    },

    // 92. Uranium (U)
    92: {
        importance: "Uranium is the primordial actinide element whose atomic nucleus unlocked the nuclear age. Fission of Uranium-235 provides immense, zero-carbon baseload electricity powering tens of millions of homes and electric grids globally. In geology and planetary science, the radioactive decay of uranium within Earth's mantle generates the internal geothermal heat that drives mantle convection and continental plate tectonics.",
        whyUseful: "Uranium is useful because of the tremendous energy density released during nuclear fission (~20 million times more energy than coal per unit mass) and the extreme density of depleted uranium for kinetic armor and radiation shielding.",
        applicationFlow: {
            element: "Uranium (U)",
            property: "Nuclear fission energy release & high atomic density (19.1 g/cm³)",
            application: "Commercial nuclear electricity generation & medical radiotherapy shielding",
            product: "Zero-carbon nuclear power plants, naval submarine reactors & dense radiation shields"
        },
        applications: [
            {
                title: "Zero-Carbon Baseload Nuclear Electricity Generation",
                category: "Energy",
                domain: "Industrial Applications",
                why: "Fission of U-235 inside commercial light water reactors produces intense thermal heat without burning fossil fuels, generating steady, reliable electricity 24 hours a day.",
                property: "Immense fission energy yield (200 MeV per fission event)",
                products: ["Commercial nuclear power stations", "Small modular nuclear reactors (SMRs)", "Advanced Gen-IV reactors"]
            },
            {
                title: "Naval Submarine & Aircraft Carrier Propulsion",
                category: "Transportation",
                domain: "Industrial Applications",
                why: "Enriched uranium reactors power naval submarines and aircraft carriers continuously for over 25 years without refueling, operating underwater without requiring atmospheric oxygen.",
                property: "Compact high-energy fuel cores with multi-decade operational endurance",
                products: ["Nuclear-powered attack submarines", "Aircraft carrier propulsion reactors", "Arctic icebreaker ships"]
            },
            {
                title: "Dense Radiation Shielding (Depleted Uranium)",
                category: "Medicine & Healthcare",
                domain: "Industrial Applications",
                why: "Depleted uranium (U-238) has a density 68% greater than lead, providing superior attenuation of energetic gamma radiation in compact hospital radiotherapy collimators.",
                property: "Immense physical density (19.1 g/cm³) & high gamma absorption cross-section",
                products: ["Medical linear accelerator collimators", "Industrial radiography camera shields", "Nuclear fuel transport containers"]
            },
            {
                title: "Geochronology & Radiometric Age of the Earth",
                category: "Scientific Research",
                domain: "Scientific Research",
                why: "The twin decay chains of U-238 to Pb-206 and U-235 to Pb-207 allow geologists to date ancient zircon crystals, establishing the definitive age of Earth at 4.54 billion years.",
                property: "Extremely long, precise radioactive half-lives (4.47 billion years for U-238)",
                products: ["Zircon radiometric geochronology", "Planetary meteorite age dating", "Paleoclimate sediment studies"]
            }
        ]
    }
};

// Merge extended applications into main map
Object.assign(ELEMENT_APPLICATIONS_DATA, EXTENDED_APPLICATIONS);

// Function to generate high-quality standardized applications for remaining elements (21 to 118)
// if not already explicitly specified
function getFallbackApplication(el) {
    const num = el.number;
    const name = el.name;
    const sym = el.symbol;
    const cat = el.category || "Element";

    // Metals (Transition, Lanthanide, Post-transition)
    if (num >= 21 && num <= 30) {
        // Transition metals (Sc to Zn)
        return {
            importance: `${name} is a key transition metal whose unique electronic d-subshell configuration imparts high mechanical strength, alloy durability, and exceptional catalytic efficiency in chemical and environmental processes.`,
            whyUseful: `${name} is useful because of its high melting point, mechanical hardness, variable oxidation states, and resistance to corrosion and wear.`,
            applicationFlow: {
                element: `${name} (${sym})`,
                property: "High mechanical strength, alloy formation & catalytic activity",
                application: "Advanced aerospace alloys & chemical processing",
                product: "High-performance structural alloys & industrial catalysts"
            },
            applications: [
                {
                    title: `High-Performance ${name} Structural Alloys`,
                    category: "Aerospace",
                    domain: "Industrial Applications",
                    why: `Imparts high tensile strength, creep resistance, and toughness when alloyed into aerospace components and precision machinery.`,
                    property: "Interstitial strengthening and metallic bonding durability",
                    products: ["Aerospace structural parts", "Specialty alloy tools", "Turbine components"]
                },
                {
                    title: `Industrial Chemical Catalysis & Processing`,
                    category: "Chemical Industry",
                    domain: "Manufacturing",
                    why: `Provides active surface d-orbital sites that lower activation energy for industrial hydrogenation, oxidation, and polymer synthesis.`,
                    property: "Variable oxidation states and accessible d-band electronic orbitals",
                    products: ["Refinery catalytic beds", "Chemical synthesis reagents", "Polymerization catalysts"]
                },
                {
                    title: `Corrosion Protection & Electroplating`,
                    category: "Manufacturing",
                    domain: "Manufacturing",
                    why: `Forms a resilient protective surface barrier that shields underlying base metals from environmental oxidation and wear.`,
                    property: "Chemical passivation and oxidation resistance",
                    products: ["Protective surface coatings", "Decorative hardware", "Engine wear plates"]
                }
            ]
        };
    }

    if (num >= 31 && num <= 36) {
        // Post-transition & nonmetals (Ga to Kr)
        return {
            importance: `${name} plays an indispensable role in contemporary high-speed telecommunications, optical semiconductors, and optoelectronic devices connecting the modern world.`,
            whyUseful: `${name} is useful because of its distinct electronic band structure, infrared transparency, and light-emitting capabilities in compound crystal lattices.`,
            applicationFlow: {
                element: `${name} (${sym})`,
                property: "Optoelectronic bandgap & photon emission characteristics",
                application: "High-speed semiconductors & telecommunication optics",
                product: "Optical fibers, LEDs, laser diodes & night-vision sensors"
            },
            applications: [
                {
                    title: "Advanced Semiconductor Devices & Photovoltaics",
                    category: "Electronics & Technology",
                    domain: "Technology",
                    why: "Enables direct bandgap photon absorption and emission for high-efficiency solar cells and high-frequency RF chips.",
                    property: "Direct semiconductor bandgap and high electron mobility",
                    products: ["Photovoltaic cells", "5G RF modules", "Light emitting diodes"]
                },
                {
                    title: "Optical Communications & Specialty Glass",
                    category: "Electronics & Technology",
                    domain: "Technology",
                    why: "Enhances light transmission and refractive properties in fiber optic cables and thermal imaging sensor optics.",
                    property: "High optical transparency across infrared wavelengths",
                    products: ["Infrared camera lenses", "Fiber optic cable dopants", "Laser optics"]
                }
            ]
        };
    }

    if (num >= 37 && num <= 54) {
        // Period 5 elements (Rb to Xe)
        return {
            importance: `${name} is a strategic chemical element that underpins advanced precision technologies ranging from medical diagnostics and high-strength alloys to telecommunications and clean energy.`,
            whyUseful: `${name} is useful because of its distinct thermodynamic properties, corrosion resistance, catalytic selectivity, and stability in specialty industrial alloys.`,
            applicationFlow: {
                element: `${name} (${sym})`,
                property: "Distinct atomic mass & chemical stability in electronic alloys",
                application: "Precision electronics & industrial specialty alloys",
                product: "Capacitor components, alloy coatings & diagnostic tools"
            },
            applications: [
                {
                    title: "Advanced Electronic & Optoelectronic Components",
                    category: "Electronics & Technology",
                    domain: "Technology",
                    why: "Utilized in precision circuit components, display screens, and solder interconnects that guarantee reliable electronic operation.",
                    property: "High conductivity and low thermal degradation",
                    products: ["Touchscreen conductive layers", "Electronic solders", "Circuit capacitors"]
                },
                {
                    title: "Catalysis & Industrial Synthesis",
                    category: "Manufacturing",
                    domain: "Manufacturing",
                    why: "Promotes selective chemical reactions in pharmaceuticals, fine chemicals, and polymer production.",
                    property: "Surface chemical reactivity and catalytic selectivity",
                    products: ["Pharmaceutical synthetic reagents", "Petrochemical catalysts", "Automotive catalysts"]
                }
            ]
        };
    }

    if (num >= 55 && num <= 71) {
        // Lanthanides & heavy metals (Cs to Lu)
        return {
            importance: `${name} is a vital member of the rare earth and heavy metal elements, powering electric vehicle drivetrains, offshore wind turbine generators, medical MRI contrast agents, and advanced display phosphors.`,
            whyUseful: `${name} is useful because of its shielded 4f electronic subshells, giving rise to intense permanent magnetic fields, unique luminescent emission colors, and medical paramagnetic properties.`,
            applicationFlow: {
                element: `${name} (${sym})`,
                property: "Shielded 4f-orbital electron magnetic moments & unique luminescence",
                application: "High-field permanent magnets & medical diagnostic imaging",
                product: "EV drive motors, wind turbine generators & MRI contrast agents"
            },
            applications: [
                {
                    title: "Permanent Magnets for Clean Energy & EV Motors",
                    category: "Energy",
                    domain: "Technology",
                    why: "Delivers tremendous magnetic coercivity, preventing demagnetization in high-temperature EV traction motors and wind turbine generators.",
                    property: "High magnetic anisotropy and unpaired 4f electron spins",
                    products: ["Electric vehicle drive motors", "Wind turbine permanent generators", "Hard drive spindle motors"]
                },
                {
                    title: "Medical Diagnostic Imaging & Therapeutics",
                    category: "Medicine & Healthcare",
                    domain: "Medicine",
                    why: "Provides paramagnetic contrast enhancement for MRI scans or targeted radioisotope destruction of metastatic cancer cells.",
                    property: "High paramagnetic moment and nuclear emission profiles",
                    products: ["MRI contrast agents", "Targeted cancer radiotherapy", "PET scanner scintillator crystals"]
                },
                {
                    title: "Precision Optics, Laser Crystals & Phosphors",
                    category: "Scientific Research",
                    domain: "Technology",
                    why: "Emits sharp, monochromatic light under optical or electron stimulation, crucial for solid-state lasers and color displays.",
                    property: "Characteristic f-f electronic transitions with sharp spectral lines",
                    products: ["Industrial cutting lasers", "Security banknote phosphors", "Specialty optical glasses"]
                }
            ]
        };
    }

    if (num >= 72 && num <= 83) {
        // Heavy transition & post-transition (Hf to Bi)
        return {
            importance: `${name} possesses extraordinary physical density, refractory heat tolerance, and chemical inertness, making it indispensable in aerospace jet turbine engines, radiation protection, and ultra-durable precision tools.`,
            whyUseful: `${name} is useful because of its extreme melting point, high atomic mass providing radiation shielding, noble non-reactivity, and wear resistance.`,
            applicationFlow: {
                element: `${name} (${sym})`,
                property: "High atomic density, refractory melting point & noble corrosion resistance",
                application: "Radiation shielding & ultra-high temperature aerospace components",
                product: "Medical X-ray shields, jet turbine blades & heavy machining tools"
            },
            applications: [
                {
                    title: "Refractory Aerospace Jet Engine Alloys",
                    category: "Aerospace",
                    domain: "Industrial Applications",
                    why: "Withstands operating temperatures above 1,300 °C inside commercial and military jet turbines without undergoing plastic deformation or creep failure.",
                    property: "Extremely high melting point and low atomic diffusion at elevated temperatures",
                    products: ["Jet engine turbine blades", "Rocket nozzle extensions", "High-temperature furnace elements"]
                },
                {
                    title: "Radiation Attenuation & Diagnostic Shielding",
                    category: "Medicine & Healthcare",
                    domain: "Medicine",
                    why: "Dense electron clouds absorb and scatter energetic ionizing gamma rays and X-rays, safeguarding medical personnel and patient healthy tissues.",
                    property: "High atomic number (Z) and immense electron density",
                    products: ["Hospital X-ray aprons", "Radiotherapy collimators", "Nuclear transport casks"]
                }
            ]
        };
    }

    if (num >= 84 && num <= 92) {
        // Radioactive natural elements (Po to U)
        return {
            importance: `${name} is a naturally radioactive element whose nuclear properties have shaped modern geochronology, baseload nuclear power generation, and targeted cancer radiotherapy.`,
            whyUseful: `${name} is useful because of its spontaneous radioactive alpha/beta/gamma emissions, fission energy release, and radiometric dating utility.`,
            applicationFlow: {
                element: `${name} (${sym})`,
                property: "Nuclear fission energy density & radioactive decay emission",
                application: "Zero-carbon nuclear baseload power & targeted cancer therapy",
                product: "Clean electrical grids, nuclear research reactors & radioisotopes"
            },
            applications: [
                {
                    title: "Clean Nuclear Baseload Electricity Generation",
                    category: "Energy",
                    domain: "Industrial Applications",
                    why: "Fission of heavy atomic nuclei releases millions of times more energy per gram than fossil fuel combustion without generating greenhouse gases.",
                    property: "High energy yield per nuclear fission event (~200 MeV)",
                    products: ["Commercial nuclear power stations", "Small modular reactors (SMRs)", "Naval propulsion cores"]
                },
                {
                    title: "Targeted Alpha-Particle Cancer Therapy",
                    category: "Medicine & Healthcare",
                    domain: "Medicine",
                    why: "Attaching alpha-emitting isotopes to tumor-seeking monoclonal antibodies destroys cancer cells with high linear energy transfer while sparing neighboring healthy tissue.",
                    property: "High linear energy transfer (LET) of heavy alpha particles",
                    products: ["Cancer radio-immunotherapies", "Metastatic bone cancer treatments", "Clinical oncology trials"]
                }
            ]
        };
    }

    if (num >= 93 && num <= 103) {
        // Transuranic actinides (Np to Lr)
        return {
            importance: `${name} is a synthetic transuranic actinide created through neutron capture and particle acceleration. It provides critical power sources for deep-space exploration, residential fire safety sensors, and cutting-edge nuclear physics research.`,
            whyUseful: `${name} is useful because of its intense alpha emission, heat generation via decay, neutron emission capabilities, and insights into transuranic nuclear chemistry.`,
            applicationFlow: {
                element: `${name} (${sym})`,
                property: "Steady radioactive decay heat & alpha ionizing radiation",
                application: "Deep-space probe radioisotope generators & residential smoke detectors",
                product: "NASA Mars rovers (Perseverance), Voyager probes & home smoke alarms"
            },
            applications: [
                {
                    title: "Deep-Space Radioisotope Thermoelectric Generators (RTGs)",
                    category: "Aerospace",
                    domain: "Technology",
                    why: "Heat generated by radioactive alpha decay is converted directly into electricity by thermocouples, powering NASA spacecraft billions of miles from sunlight.",
                    property: "Long half-life decay heat with predictable power output",
                    products: ["NASA Perseverance Mars Rover", "Voyager 1 & 2 spacecraft", "New Horizons Pluto probe"]
                },
                {
                    title: "Residential Ionization Smoke Detectors",
                    category: "Everyday Life",
                    domain: "Everyday Life",
                    why: "Emits a tiny stream of alpha particles that ionize air molecules inside a sensor chamber; smoke particles disrupt the electrical current, instantly triggering the alarm.",
                    property: "Reliable, constant alpha-particle ionizing current",
                    products: ["Home ionization smoke detectors", "Industrial fire alarm systems"]
                },
                {
                    title: "Superheavy Element Synthesis & Nuclear Research",
                    category: "Scientific Research",
                    domain: "Technology",
                    why: "Serves as crucial target material in particle accelerators, bombarded with heavy ions like calcium-48 to synthesize new superheavy elements on the periodic table.",
                    property: "Heavy actinide nucleus with high atomic number",
                    products: ["Particle accelerator target discs", "Transuranic research reactors", "Nuclear spectroscopy targets"]
                }
            ]
        };
    }

    // Superheavy elements (104 to 118: Rutherfordium to Oganesson)
    return {
        importance: `${name} (Z=${num}) is a synthetic superheavy transactinide element produced only atom-by-atom in particle accelerators. It allows nuclear physicists and quantum chemists to probe the theoretical boundaries of the periodic table and search for the elusive Island of Stability.`,
        whyUseful: `${name} is useful because of its extreme nuclear mass, providing critical empirical tests of relativistic quantum chemistry and nuclear shell stability at the outer limits of matter.`,
        applicationFlow: {
            element: `${name} (${sym})`,
            property: "Extreme nuclear charge (Z=${num}) & relativistic orbital contraction",
            application: "Fundamental quantum nuclear research & Island of Stability exploration",
            product: "Superheavy particle accelerators, gas-filled recoil separators & nuclear detectors"
        },
        applications: [
            {
                title: "Island of Stability Nuclear Research",
                category: "Scientific Research",
                domain: "Scientific Research",
                why: `Physicists synthesize ${name} to determine whether magic numbers of protons and neutrons create spherical nuclear shells with longer-lived isotopes near the hypothetical Island of Stability.`,
                property: `Superheavy mass and specific alpha decay half-life chains`,
                products: ["Heavy-ion accelerator targets", "Gas-filled recoil separators", "Time-of-flight nuclear detectors"]
            },
            {
                title: "Relativistic Quantum Chemistry Testing",
                category: "Scientific Research",
                domain: "Scientific Research",
                why: `At extreme nuclear charge (Z=${num}), inner electrons travel at relativistic speeds near the speed of light, altering chemical bonding behavior compared to lighter periodic group homologues.`,
                property: "Relativistic mass increase and spin-orbit orbital contraction",
                products: ["Gas-phase chromatography chambers", "Single-atom detection arrays", "Computational quantum chemistry models"]
            }
        ]
    };
}

// Complete the remaining elements from 21 to 118 using getFallbackApplication
for (let z = 21; z <= 118; z++) {
    if (!ELEMENT_APPLICATIONS_DATA[z]) {
        // Fetch element basic name and symbol from ELEMENTS_DATA if available
        let elInfo = { number: z, name: `Element ${z}`, symbol: `E${z}`, category: "Element" };
        if (typeof ELEMENTS_DATA !== 'undefined' && Array.isArray(ELEMENTS_DATA)) {
            const found = ELEMENTS_DATA.find(e => e.number === z);
            if (found) elInfo = found;
        }
        ELEMENT_APPLICATIONS_DATA[z] = getFallbackApplication(elInfo);
    }
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = ELEMENT_APPLICATIONS_DATA;
}
