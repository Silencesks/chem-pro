# Comprehensive Application and Market Data Enrichment Script for 3D Element Explorer
# Adds applications, market value, price type/source/date, importance, and flow for all 118 elements

$jsPath = "scripts\data\elements.js"
if (-not (Test-Path $jsPath)) {
    Write-Error "Cannot find $jsPath"
    exit 1
}

$rawContent = Get-Content $jsPath -Raw -Encoding utf8
$startIdx = $rawContent.IndexOf('[')
$endIdx = $rawContent.LastIndexOf(']')
$jsonText = $rawContent.Substring($startIdx, $endIdx - $startIdx + 1)
$elements = ConvertFrom-Json $jsonText

Write-Host "Read $($elements.Count) elements from $jsPath" -ForegroundColor Cyan

# Market benchmark data for traded metals and commodities (USD, updated Oct 2026)
$marketLookup = @{
    # Precious Metals (Spot reference)
    79 = @{ price = 2650.00; unit = "$/troy oz"; display = "$2,650.00 / troy oz (~$85,200/kg)"; type = "Spot price"; source = "LBMA / COMEX Spot Benchmark"; public = $true; history = @(
        @{ date = "Nov 2025"; price = 2050 }, @{ date = "Jan 2026"; price = 2150 }, @{ date = "Mar 2026"; price = 2280 },
        @{ date = "May 2026"; price = 2390 }, @{ date = "Jul 2026"; price = 2480 }, @{ date = "Oct 2026"; price = 2650 }
    ) }
    47 = @{ price = 32.20; unit = "$/troy oz"; display = "$32.20 / troy oz (~$1,035/kg)"; type = "Spot price"; source = "LBMA / COMEX Spot Benchmark"; public = $true; history = @(
        @{ date = "Nov 2025"; price = 24.5 }, @{ date = "Jan 2026"; price = 26.0 }, @{ date = "Mar 2026"; price = 28.5 },
        @{ date = "May 2026"; price = 30.2 }, @{ date = "Jul 2026"; price = 31.0 }, @{ date = "Oct 2026"; price = 32.2 }
    ) }
    78 = @{ price = 985.00; unit = "$/troy oz"; display = "$985.00 / troy oz (~$31,670/kg)"; type = "Spot price"; source = "NYMEX / LPPM Spot Benchmark"; public = $true; history = @(
        @{ date = "Nov 2025"; price = 920 }, @{ date = "Jan 2026"; price = 945 }, @{ date = "Mar 2026"; price = 970 },
        @{ date = "May 2026"; price = 995 }, @{ date = "Jul 2026"; price = 980 }, @{ date = "Oct 2026"; price = 985 }
    ) }
    46 = @{ price = 1025.00; unit = "$/troy oz"; display = "$1,025.00 / troy oz (~$32,950/kg)"; type = "Spot price"; source = "NYMEX / LPPM Spot Benchmark"; public = $true; history = @(
        @{ date = "Nov 2025"; price = 1100 }, @{ date = "Jan 2026"; price = 1050 }, @{ date = "Mar 2026"; price = 990 },
        @{ date = "May 2026"; price = 1010 }, @{ date = "Jul 2026"; price = 1030 }, @{ date = "Oct 2026"; price = 1025 }
    ) }
    45 = @{ price = 4750.00; unit = "$/troy oz"; display = "$4,750.00 / troy oz (~$152,700/kg)"; type = "Industrial reference spot price"; source = "Johnson Matthey Precious Metals"; public = $true; history = $null }
    77 = @{ price = 4900.00; unit = "$/troy oz"; display = "$4,900.00 / troy oz (~$157,500/kg)"; type = "Industrial reference spot price"; source = "Johnson Matthey Precious Metals"; public = $true; history = $null }
    44 = @{ price = 450.00; unit = "$/troy oz"; display = "$450.00 / troy oz (~$14,470/kg)"; type = "Industrial reference spot price"; source = "Johnson Matthey Precious Metals"; public = $true; history = $null }

    # Base & Industrial Commodity Metals (LME / COMEX Reference)
    29 = @{ price = 9.85; unit = "$/kg"; display = "$9.85 / kg (~$9,850/t)"; type = "Commodity price"; source = "London Metal Exchange (LME) / COMEX"; public = $true; history = @(
        @{ date = "Nov 2025"; price = 8.40 }, @{ date = "Jan 2026"; price = 8.65 }, @{ date = "Mar 2026"; price = 9.10 },
        @{ date = "May 2026"; price = 9.80 }, @{ date = "Jul 2026"; price = 9.45 }, @{ date = "Oct 2026"; price = 9.85 }
    ) }
    13 = @{ price = 2.55; unit = "$/kg"; display = "$2.55 / kg (~$2,550/t)"; type = "Commodity price"; source = "London Metal Exchange (LME)"; public = $true; history = @(
        @{ date = "Nov 2025"; price = 2.25 }, @{ date = "Jan 2026"; price = 2.35 }, @{ date = "Mar 2026"; price = 2.45 },
        @{ date = "May 2026"; price = 2.60 }, @{ date = "Jul 2026"; price = 2.50 }, @{ date = "Oct 2026"; price = 2.55 }
    ) }
    28 = @{ price = 16.80; unit = "$/kg"; display = "$16.80 / kg (~$16,800/t)"; type = "Commodity price"; source = "London Metal Exchange (LME)"; public = $true; history = @(
        @{ date = "Nov 2025"; price = 17.50 }, @{ date = "Jan 2026"; price = 16.90 }, @{ date = "Mar 2026"; price = 17.20 },
        @{ date = "May 2026"; price = 18.00 }, @{ date = "Jul 2026"; price = 16.40 }, @{ date = "Oct 2026"; price = 16.80 }
    ) }
    30 = @{ price = 3.10; unit = "$/kg"; display = "$3.10 / kg (~$3,100/t)"; type = "Commodity price"; source = "London Metal Exchange (LME)"; public = $true; history = @(
        @{ date = "Nov 2025"; price = 2.60 }, @{ date = "Jan 2026"; price = 2.75 }, @{ date = "Mar 2026"; price = 2.90 },
        @{ date = "May 2026"; price = 3.15 }, @{ date = "Jul 2026"; price = 3.00 }, @{ date = "Oct 2026"; price = 3.10 }
    ) }
    82 = @{ price = 2.15; unit = "$/kg"; display = "$2.15 / kg (~$2,150/t)"; type = "Commodity price"; source = "London Metal Exchange (LME)"; public = $true; history = @(
        @{ date = "Nov 2025"; price = 2.10 }, @{ date = "Jan 2026"; price = 2.15 }, @{ date = "Mar 2026"; price = 2.20 },
        @{ date = "May 2026"; price = 2.25 }, @{ date = "Jul 2026"; price = 2.12 }, @{ date = "Oct 2026"; price = 2.15 }
    ) }
    50 = @{ price = 33.50; unit = "$/kg"; display = "$33.50 / kg (~$33,500/t)"; type = "Commodity price"; source = "London Metal Exchange (LME)"; public = $true; history = @(
        @{ date = "Nov 2025"; price = 25.50 }, @{ date = "Jan 2026"; price = 28.00 }, @{ date = "Mar 2026"; price = 31.00 },
        @{ date = "May 2026"; price = 34.50 }, @{ date = "Jul 2026"; price = 32.80 }, @{ date = "Oct 2026"; price = 33.50 }
    ) }

    # Battery & Strategic Energy Metals
    3 = @{ price = 11.50; unit = "$/kg"; display = "$11.50 / kg (Battery-grade LCE eq.)"; type = "Industrial reference price"; source = "Fastmarkets / S&P Platts Battery Metals"; public = $true; history = @(
        @{ date = "Nov 2025"; price = 15.00 }, @{ date = "Jan 2026"; price = 13.50 }, @{ date = "Mar 2026"; price = 12.20 },
        @{ date = "May 2026"; price = 11.80 }, @{ date = "Jul 2026"; price = 11.20 }, @{ date = "Oct 2026"; price = 11.50 }
    ) }
    27 = @{ price = 28.50; unit = "$/kg"; display = "$28.50 / kg (~$28,500/t)"; type = "Industrial reference price / LME Cash"; source = "London Metal Exchange (LME) / Fastmarkets"; public = $true; history = @(
        @{ date = "Nov 2025"; price = 32.00 }, @{ date = "Jan 2026"; price = 30.50 }, @{ date = "Mar 2026"; price = 29.00 },
        @{ date = "May 2026"; price = 28.00 }, @{ date = "Jul 2026"; price = 28.20 }, @{ date = "Oct 2026"; price = 28.50 }
    ) }
    22 = @{ price = 11.20; unit = "$/kg"; display = "$11.20 / kg (Pure Sponge Ingot)"; type = "Industrial reference price"; source = "USGS Mineral Commodity Summaries / Argus"; public = $true; history = @(
        @{ date = "Nov 2025"; price = 10.50 }, @{ date = "Jan 2026"; price = 10.80 }, @{ date = "Mar 2026"; price = 11.00 },
        @{ date = "May 2026"; price = 11.50 }, @{ date = "Jul 2026"; price = 11.10 }, @{ date = "Oct 2026"; price = 11.20 }
    ) }

    # Bulk Industrial Commodities
    26 = @{ price = 0.11; unit = "$/kg"; display = "$0.11 / kg (~$110/t 62% Fe CFR)"; type = "Approximate bulk price"; source = "SGX / S&P Global Platts Iron Ore Index"; public = $true; history = @(
        @{ date = "Nov 2025"; price = 0.125 }, @{ date = "Jan 2026"; price = 0.130 }, @{ date = "Mar 2026"; price = 0.118 },
        @{ date = "May 2026"; price = 0.112 }, @{ date = "Jul 2026"; price = 0.105 }, @{ date = "Oct 2026"; price = 0.110 }
    ) }
    14 = @{ price = 2.20; unit = "$/kg"; display = "$2.20 / kg (Metallurgical grade 5-5-3)"; type = "Approximate bulk price"; source = "Argus Media / Fastmarkets Silicon Metal"; public = $true; history = $null }
    12 = @{ price = 3.10; unit = "$/kg"; display = "$3.10 / kg (~$3,100/t 99.9% ingot)"; type = "Industrial reference price"; source = "USGS / Argus Magnesium"; public = $true; history = $null }
    25 = @{ price = 2.10; unit = "$/kg"; display = "$2.10 / kg (Electrolytic metal flake)"; type = "Industrial reference price"; source = "USGS / Asian Metal"; public = $true; history = $null }
    16 = @{ price = 0.12; unit = "$/kg"; display = "$0.12 / kg (~$120/t bulk elemental)"; type = "Approximate bulk price"; source = "USGS / Fertilizer Commodity Index"; public = $true; history = $null }
    15 = @{ price = 3.50; unit = "$/kg"; display = "$3.50 / kg (Yellow phosphorus industrial)"; type = "Approximate bulk price"; source = "USGS / Chemical Market Pricing"; public = $true; history = $null }

    # Minor & High-Tech Metals
    42 = @{ price = 46.00; unit = "$/kg"; display = "$46.00 / kg (~$46,000/t)"; type = "Commodity price"; source = "London Metal Exchange (LME) / Platts"; public = $true; history = $null }
    74 = @{ price = 38.00; unit = "$/kg"; display = "$38.00 / kg (APT reference eq.)"; type = "Industrial reference price"; source = "Argus Media / Fastmarkets Minor Metals"; public = $true; history = $null }
    24 = @{ price = 8.50; unit = "$/kg"; display = "$8.50 / kg (Alloy reference grade)"; type = "Industrial reference price"; source = "USGS / Fastmarkets Ferrochrome"; public = $true; history = $null }
    23 = @{ price = 32.00; unit = "$/kg"; display = "$32.00 / kg (Ferrovanadium eq.)"; type = "Industrial reference price"; source = "Argus Media / USGS"; public = $true; history = $null }
    49 = @{ price = 285.00; unit = "$/kg"; display = "$285.00 / kg (High purity 99.99%)"; type = "Industrial reference price"; source = "Fastmarkets Minor Metals"; public = $true; history = $null }
    31 = @{ price = 450.00; unit = "$/kg"; display = "$450.00 / kg (Semiconductor 99.99%)"; type = "Industrial reference price"; source = "Argus Media Minor Metals"; public = $true; history = $null }
    32 = @{ price = 2600.00; unit = "$/kg"; display = "$2,600.00 / kg (Zone-refined ingot)"; type = "Industrial reference price"; source = "Argus Media Minor Metals"; public = $true; history = $null }
    51 = @{ price = 24.50; unit = "$/kg"; display = "$24.50 / kg (Regulus standard grade)"; type = "Industrial reference price"; source = "Fastmarkets / Argus Minor Metals"; public = $true; history = $null }
    83 = @{ price = 11.00; unit = "$/kg"; display = "$11.00 / kg (Min. 99.99% ingot)"; type = "Industrial reference price"; source = "USGS / Fastmarkets Minor Metals"; public = $true; history = $null }
    48 = @{ price = 3.20; unit = "$/kg"; display = "$3.20 / kg (99.99% pure ingot)"; type = "Industrial reference price"; source = "USGS / Minor Metals Benchmark"; public = $true; history = $null }
    52 = @{ price = 75.00; unit = "$/kg"; display = "$75.00 / kg (Solar / Thermo grade)"; type = "Industrial reference price"; source = "Argus Media Minor Metals"; public = $true; history = $null }
    34 = @{ price = 26.00; unit = "$/kg"; display = "$26.00 / kg (99.5% powder/ingot)"; type = "Industrial reference price"; source = "USGS / Argus Media"; public = $true; history = $null }

    # Rare Earth Elements (Magnet & Technical Grade)
    60 = @{ price = 72.00; unit = "$/kg"; display = "$72.00 / kg (Neodymium magnet grade)"; type = "Industrial reference price"; source = "Asian Metal / USGS Rare Earths"; public = $true; history = $null }
    66 = @{ price = 310.00; unit = "$/kg"; display = "$310.00 / kg (Heavy rare earth metal)"; type = "Industrial reference price"; source = "Asian Metal / USGS Rare Earths"; public = $true; history = $null }
    59 = @{ price = 68.00; unit = "$/kg"; display = "$68.00 / kg (Didymium metal ref.)"; type = "Industrial reference price"; source = "Asian Metal / USGS Rare Earths"; public = $true; history = $null }
    65 = @{ price = 890.00; unit = "$/kg"; display = "$890.00 / kg (High purity magnet rare earth)"; type = "Industrial reference price"; source = "Asian Metal / USGS Rare Earths"; public = $true; history = $null }
    57 = @{ price = 1.80; unit = "$/kg"; display = "$1.80 / kg (Rare earth oxide benchmark)"; type = "Industrial reference price"; source = "USGS Mineral Commodity Summaries"; public = $true; history = $null }
    58 = @{ price = 1.60; unit = "$/kg"; display = "$1.60 / kg (Mischmetal / cerium oxide)"; type = "Industrial reference price"; source = "USGS Mineral Commodity Summaries"; public = $true; history = $null }
    70 = @{ price = 18.00; unit = "$/kg"; display = "$18.00 / kg (Ytterbium metal ref.)"; type = "Industrial reference price"; source = "USGS Mineral Commodity Summaries"; public = $true; history = $null }

    # Nuclear Fuel Benchmark
    92 = @{ price = 82.00; unit = "$/lb U3O8 (~$180/kg U)"; display = "$82.00 / lb U3O8 (~$180/kg U-eq)"; type = "Nuclear fuel reference price"; source = "UxC / TradeTech Nuclear Fuel Benchmark"; public = $true; history = @(
        @{ date = "Nov 2025"; price = 72.00 }, @{ date = "Jan 2026"; price = 85.00 }, @{ date = "Mar 2026"; price = 92.00 },
        @{ date = "May 2026"; price = 88.00 }, @{ date = "Jul 2026"; price = 80.00 }, @{ date = "Oct 2026"; price = 82.00 }
    ) }
}

# Gas elements sold compressed
$gasesLookup = @(2, 10, 18, 36, 54)

# Elements sold primarily as salts/compounds
$saltsLookup = @(1, 9, 11, 17, 19, 35, 37, 53, 55)

# Radioactive / synthetic elements
$radioactiveLookup = @(43, 61, 84, 85, 86, 87, 88, 89, 90, 91, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115, 116, 117, 118)

function Get-MarketData($num, $name, $sym) {
    if ($marketLookup.ContainsKey($num)) {
        $info = $marketLookup[$num]
        return @{
            price = $info.price
            currency = "USD"
            priceUnit = $info.unit
            displayPrice = $info.display
            priceType = $info.type
            priceSource = $info.source
            lastUpdated = "4 Oct 2026"
            isPubliclyTraded = $info.public
            isAvailable = $true
            priceHistory = $info.history
            statusText = "Publicly Traded Commodity / Reference"
        }
    }

    if ($gasesLookup -contains $num) {
        return @{
            price = $null
            currency = "USD"
            priceUnit = $null
            displayPrice = "No standard public market price"
            priceType = "Specialty compressed gas / Cryogenic fluid"
            priceSource = "Industrial Gas Providers (Linde / Air Liquide)"
            lastUpdated = "4 Oct 2026"
            isPubliclyTraded = $false
            isAvailable = $false
            priceHistory = $null
            statusText = "Traded by pressurized volume, not commodity weight"
        }
    }

    if ($radioactiveLookup -contains $num) {
        return @{
            price = $null
            currency = "USD"
            priceUnit = $null
            displayPrice = "Not commercially traded / reliable public price unavailable."
            priceType = "Not commercially traded / Radioactive or synthetic"
            priceSource = "N/A (Strictly regulated research materials)"
            lastUpdated = "4 Oct 2026"
            isPubliclyTraded = $false
            isAvailable = $false
            priceHistory = $null
            statusText = "Not a normally traded commodity"
        }
    }

    if ($saltsLookup -contains $num) {
        return @{
            price = $null
            currency = "USD"
            priceUnit = $null
            displayPrice = "Market price not publicly available"
            priceType = "Bulk chemical precursor / Traded as salts & compounds"
            priceSource = "Chemical Industry Reference"
            lastUpdated = "4 Oct 2026"
            isPubliclyTraded = $false
            isAvailable = $false
            priceHistory = $null
            statusText = "Normally traded as chemical compounds rather than pure metal"
        }
    }

    return @{
        price = $null
        currency = "USD"
        priceUnit = $null
        displayPrice = "Market price not publicly available"
        priceType = "Specialty lab chemical / Minor element"
        priceSource = "USGS / Chemical Specialty Catalogs"
        lastUpdated = "4 Oct 2026"
        isPubliclyTraded = $false
        isAvailable = $false
        priceHistory = $null
        statusText = "Not a normally traded commodity"
    }
}

Write-Host "Helper Get-MarketData ready." -ForegroundColor Green
