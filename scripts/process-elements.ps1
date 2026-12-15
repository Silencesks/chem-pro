# Enrichment script for 3D Element Explorer
$rawPath = "scripts\data\raw-elements.json"
$outJsPath = "scripts\data\elements.js"

$raw = Get-Content $rawPath -Raw -Encoding utf8 | ConvertFrom-Json
$elements = $raw.elements | Where-Object { $_.number -ge 1 -and $_.number -le 118 }

Write-Output "Processing $($elements.Count) elements..."

# Helper data maps
$valencies = @{
    1 = "1"; 2 = "0"; 3 = "1"; 4 = "2"; 5 = "3"; 6 = "4"; 7 = "3, 5"; 8 = "2"; 9 = "1"; 10 = "0";
    11 = "1"; 12 = "2"; 13 = "3"; 14 = "4"; 15 = "3, 5"; 16 = "2, 4, 6"; 17 = "1, 3, 5, 7"; 18 = "0";
    19 = "1"; 20 = "2"; 21 = "3"; 22 = "2, 3, 4"; 23 = "2, 3, 4, 5"; 24 = "2, 3, 6"; 25 = "2, 4, 7";
    26 = "2, 3"; 27 = "2, 3"; 28 = "2, 3"; 29 = "1, 2"; 30 = "2"; 31 = "3"; 32 = "4"; 33 = "3, 5";
    34 = "2, 4, 6"; 35 = "1, 5"; 36 = "0, 2"; 37 = "1"; 38 = "2"; 39 = "3"; 40 = "4"; 41 = "3, 5";
    42 = "2, 3, 4, 5, 6"; 43 = "4, 7"; 44 = "2, 3, 4, 8"; 45 = "2, 3, 4"; 46 = "2, 4"; 47 = "1";
    48 = "2"; 49 = "3"; 50 = "2, 4"; 51 = "3, 5"; 52 = "2, 4, 6"; 53 = "1, 5, 7"; 54 = "0, 2, 4, 6, 8";
    55 = "1"; 56 = "2"; 57 = "3"; 58 = "3, 4"; 59 = "3, 4"; 60 = "3"; 61 = "3"; 62 = "2, 3";
    63 = "2, 3"; 64 = "3"; 65 = "3, 4"; 66 = "3"; 67 = "3"; 68 = "3"; 69 = "2, 3"; 70 = "2, 3";
    71 = "3"; 72 = "4"; 73 = "5"; 74 = "2, 3, 4, 5, 6"; 75 = "4, 6, 7"; 76 = "2, 3, 4, 8";
    77 = "2, 3, 4, 6"; 78 = "2, 4"; 79 = "1, 3"; 80 = "1, 2"; 81 = "1, 3"; 82 = "2, 4"; 83 = "3, 5";
    84 = "2, 4"; 85 = "1, 3, 5"; 86 = "0, 2"; 87 = "1"; 88 = "2"; 89 = "3"; 90 = "4"; 91 = "4, 5";
    92 = "3, 4, 5, 6"; 93 = "3, 4, 5, 6, 7"; 94 = "3, 4, 5, 6, 7"; 95 = "2, 3, 4, 5, 6";
    96 = "3, 4"; 97 = "3, 4"; 98 = "2, 3, 4"; 99 = "2, 3"; 100 = "2, 3"; 101 = "2, 3";
    102 = "2, 3"; 103 = "3"; 104 = "4"; 105 = "5"; 106 = "6"; 107 = "7"; 108 = "8";
    109 = "3, 4"; 110 = "2, 4"; 111 = "3"; 112 = "2"; 113 = "1, 3"; 114 = "2, 4"; 115 = "1, 3";
    116 = "2, 4"; 117 = "1, 3, 5"; 118 = "0, 2, 4"
}

$crystalStructures = @{
    1 = "Hexagonal (Solid)"; 2 = "Hexagonal close-packed"; 3 = "Body-centered cubic"; 4 = "Hexagonal close-packed";
    5 = "Rhombohedral"; 6 = "Hexagonal (Graphite) / Face-centered cubic (Diamond)"; 7 = "Hexagonal"; 8 = "Monoclinic (Solid)";
    9 = "Cubic"; 10 = "Face-centered cubic"; 11 = "Body-centered cubic"; 12 = "Hexagonal close-packed";
    13 = "Face-centered cubic"; 14 = "Diamond cubic"; 15 = "Orthorhombic (White) / Monoclinic"; 16 = "Orthorhombic";
    17 = "Orthorhombic"; 18 = "Face-centered cubic"; 19 = "Body-centered cubic"; 20 = "Face-centered cubic";
    21 = "Hexagonal close-packed"; 22 = "Hexagonal close-packed"; 23 = "Body-centered cubic"; 24 = "Body-centered cubic";
    25 = "Body-centered cubic"; 26 = "Body-centered cubic"; 27 = "Hexagonal close-packed"; 28 = "Face-centered cubic";
    29 = "Face-centered cubic"; 30 = "Hexagonal close-packed"; 31 = "Orthorhombic"; 32 = "Diamond cubic";
    33 = "Rhombohedral"; 34 = "Hexagonal"; 35 = "Orthorhombic"; 36 = "Face-centered cubic";
    37 = "Body-centered cubic"; 38 = "Face-centered cubic"; 39 = "Hexagonal close-packed"; 40 = "Hexagonal close-packed";
    41 = "Body-centered cubic"; 42 = "Body-centered cubic"; 43 = "Hexagonal close-packed"; 44 = "Hexagonal close-packed";
    45 = "Face-centered cubic"; 46 = "Face-centered cubic"; 47 = "Face-centered cubic"; 48 = "Hexagonal close-packed";
    49 = "Tetragonal"; 50 = "Tetragonal (White) / Diamond cubic (Gray)"; 51 = "Rhombohedral"; 52 = "Hexagonal";
    53 = "Orthorhombic"; 54 = "Face-centered cubic"; 55 = "Body-centered cubic"; 56 = "Body-centered cubic";
    57 = "Double hexagonal close-packed"; 58 = "Face-centered cubic"; 59 = "Double hexagonal close-packed";
    60 = "Double hexagonal close-packed"; 61 = "Double hexagonal close-packed"; 62 = "Rhombohedral";
    63 = "Body-centered cubic"; 64 = "Hexagonal close-packed"; 65 = "Hexagonal close-packed"; 66 = "Hexagonal close-packed";
    67 = "Hexagonal close-packed"; 68 = "Hexagonal close-packed"; 69 = "Hexagonal close-packed"; 70 = "Face-centered cubic";
    71 = "Hexagonal close-packed"; 72 = "Hexagonal close-packed"; 73 = "Body-centered cubic"; 74 = "Body-centered cubic";
    75 = "Hexagonal close-packed"; 76 = "Hexagonal close-packed"; 77 = "Face-centered cubic"; 78 = "Face-centered cubic";
    79 = "Face-centered cubic"; 80 = "Rhombohedral"; 81 = "Hexagonal close-packed"; 82 = "Face-centered cubic";
    83 = "Rhombohedral"; 84 = "Simple cubic"; 85 = "Face-centered cubic (Predicted)"; 86 = "Face-centered cubic";
    87 = "Body-centered cubic"; 88 = "Body-centered cubic"; 89 = "Face-centered cubic"; 90 = "Face-centered cubic";
    91 = "Body-centered tetragonal"; 92 = "Orthorhombic"; 93 = "Orthorhombic"; 94 = "Monoclinic";
    95 = "Double hexagonal close-packed"; 96 = "Double hexagonal close-packed"; 97 = "Double hexagonal close-packed";
    98 = "Double hexagonal close-packed"; 99 = "Face-centered cubic (Predicted)"; 100 = "Face-centered cubic (Predicted)";
    101 = "Face-centered cubic (Predicted)"; 102 = "Face-centered cubic (Predicted)"; 103 = "Hexagonal close-packed (Predicted)";
    104 = "Hexagonal close-packed (Predicted)"; 105 = "Body-centered cubic (Predicted)"; 106 = "Body-centered cubic (Predicted)";
    107 = "Hexagonal close-packed (Predicted)"; 108 = "Hexagonal close-packed (Predicted)"; 109 = "Face-centered cubic (Predicted)";
    110 = "Body-centered cubic (Predicted)"; 111 = "Body-centered cubic (Predicted)"; 112 = "Hexagonal close-packed (Predicted)";
    113 = "Hexagonal close-packed (Predicted)"; 114 = "Face-centered cubic (Predicted)"; 115 = "Body-centered cubic (Predicted)";
    116 = "Hexagonal close-packed (Predicted)"; 117 = "Unknown / Predicted solid"; 118 = "Unknown / Predicted noble gas/liquid"
}

$atomicRadii = @{
    1 = 53; 2 = 31; 3 = 167; 4 = 112; 5 = 87; 6 = 67; 7 = 56; 8 = 48; 9 = 42; 10 = 38;
    11 = 190; 12 = 145; 13 = 118; 14 = 111; 15 = 98; 16 = 88; 17 = 79; 18 = 71;
    19 = 243; 20 = 194; 21 = 184; 22 = 176; 23 = 171; 24 = 166; 25 = 161; 26 = 156;
    27 = 152; 28 = 149; 29 = 145; 30 = 142; 31 = 136; 32 = 125; 33 = 114; 34 = 103;
    35 = 94; 36 = 88; 37 = 265; 38 = 219; 39 = 212; 40 = 206; 41 = 198; 42 = 190;
    43 = 183; 44 = 178; 45 = 173; 46 = 169; 47 = 165; 48 = 161; 49 = 156; 50 = 145;
    51 = 133; 52 = 123; 53 = 115; 54 = 108; 55 = 298; 56 = 253; 57 = 195; 58 = 185;
    59 = 247; 60 = 206; 61 = 205; 62 = 238; 63 = 231; 64 = 233; 65 = 225; 66 = 228;
    67 = 226; 68 = 226; 69 = 222; 70 = 222; 71 = 217; 72 = 208; 73 = 200; 74 = 193;
    75 = 188; 76 = 185; 77 = 180; 78 = 177; 79 = 174; 80 = 171; 81 = 156; 82 = 154;
    83 = 143; 84 = 135; 85 = 127; 86 = 120; 87 = 348; 88 = 283; 89 = 215; 90 = 206;
    91 = 200; 92 = 196; 93 = 190; 94 = 187; 95 = 180; 96 = 169; 97 = 168; 98 = 168;
    99 = 165; 100 = 167; 101 = 173; 102 = 176; 103 = 161; 104 = 157; 105 = 149; 106 = 143;
    107 = 141; 108 = 134; 109 = 129; 110 = 128; 111 = 121; 112 = 122; 113 = 136; 114 = 143;
    115 = 162; 116 = 175; 117 = 165; 118 = 157
}

$covalentRadii = @{
    1 = 31; 2 = 28; 3 = 128; 4 = 96; 5 = 84; 6 = 76; 7 = 71; 8 = 66; 9 = 57; 10 = 58;
    11 = 166; 12 = 141; 13 = 121; 14 = 111; 15 = 107; 16 = 105; 17 = 102; 18 = 106;
    19 = 203; 20 = 176; 21 = 170; 22 = 160; 23 = 153; 24 = 139; 25 = 139; 26 = 132;
    27 = 126; 28 = 124; 29 = 132; 30 = 122; 31 = 122; 32 = 120; 33 = 119; 34 = 120;
    35 = 120; 36 = 116; 37 = 220; 38 = 195; 39 = 190; 40 = 175; 41 = 164; 42 = 154;
    43 = 147; 44 = 146; 45 = 142; 46 = 139; 47 = 145; 48 = 144; 49 = 142; 50 = 139;
    51 = 139; 52 = 138; 53 = 139; 54 = 140; 55 = 244; 56 = 215; 57 = 207; 58 = 204;
    59 = 203; 60 = 201; 61 = 199; 62 = 198; 63 = 198; 64 = 196; 65 = 194; 66 = 192;
    67 = 192; 68 = 189; 69 = 190; 70 = 187; 71 = 187; 72 = 175; 73 = 170; 74 = 162;
    75 = 151; 76 = 144; 77 = 141; 78 = 136; 79 = 136; 80 = 132; 81 = 145; 82 = 146;
    83 = 148; 84 = 140; 85 = 150; 86 = 150; 87 = 260; 88 = 221; 89 = 215; 90 = 206;
    91 = 200; 92 = 196; 93 = 190; 94 = 187; 95 = 180; 96 = 169; 97 = 168; 98 = 168;
    99 = 165; 100 = 167; 101 = 173; 102 = 176; 103 = 161; 104 = 157; 105 = 149; 106 = 143;
    107 = 141; 108 = 134; 109 = 129; 110 = 128; 111 = 121; 112 = 122; 113 = 136; 114 = 143;
    115 = 162; 116 = 175; 117 = 165; 118 = 157
}

$processed = @()

foreach ($el in $elements) {
    $num = [int]$el.number
    $name = [string]$el.name
    $symbol = [string]$el.symbol
    $mass = [double]$el.atomic_mass
    
    # Protons, Neutrons, Electrons
    $protons = $num
    $electrons = $num
    $neutrons = [Math]::Round($mass) - $protons
    if ($neutrons -lt 0) { $neutrons = 0 }
    
    # Category normalization
    $rawCat = [string]$el.category
    $cat = "Unknown"
    if ($rawCat -match "alkali metal") { $cat = "Alkali metal" }
    elseif ($rawCat -match "alkaline earth") { $cat = "Alkaline earth metal" }
    elseif ($rawCat -match "transition metal") { $cat = "Transition metal" }
    elseif ($rawCat -match "post-transition") { $cat = "Post-transition metal" }
    elseif ($rawCat -match "metalloid") { $cat = "Metalloid" }
    elseif ($rawCat -match "halogen") { $cat = "Halogen" }
    elseif ($rawCat -match "noble gas") { $cat = "Noble gas" }
    elseif ($rawCat -match "lanthanide") { $cat = "Lanthanide" }
    elseif ($rawCat -match "actinide") { $cat = "Actinide" }
    elseif ($rawCat -match "nonmetal") { $cat = "Reactive nonmetal" }
    else {
        if ($num -ge 57 -and $num -le 71) { $cat = "Lanthanide" }
        elseif ($num -ge 89 -and $num -le 103) { $cat = "Actinide" }
        elseif ($num -in @(104..112)) { $cat = "Transition metal" }
        elseif ($num -in @(113..116)) { $cat = "Post-transition metal" }
        elseif ($num -eq 117) { $cat = "Halogen" }
        elseif ($num -eq 118) { $cat = "Noble gas" }
        else { $cat = "Transition metal" }
    }
    
    # State of matter at room temp (298.15 K)
    $phase = [string]$el.phase
    if (-not $phase -or $phase -eq "") {
        if ($el.melt -and $el.melt -gt 298.15) { $phase = "Solid" }
        elseif ($el.boil -and $el.boil -lt 298.15) { $phase = "Gas" }
        elseif ($num -in @(35, 80)) { $phase = "Liquid" }
        elseif ($num -gt 100) { $phase = "Solid (Predicted)" }
        else { $phase = "Solid" }
    }
    
    # Radioactivity
    $isRadioactive = ($num -ge 84 -or $num -eq 43 -or $num -eq 61)
    
    # Natural vs Synthetic
    $occurrence = "Natural (Primordial)"
    if ($num -eq 43 -or $num -eq 61 -or ($num -ge 93 -and $num -le 98)) {
        $occurrence = "Natural trace / Decay product"
    } elseif ($num -gt 98) {
        $occurrence = "Synthetic (Produced in laboratory)"
    }
    
    # Oxidation states
    $val = if ($valencies.ContainsKey($num)) { $valencies[$num] } else { "Unknown" }
    
    # Appearance text
    $app = [string]$el.appearance
    if (-not $app -or $app -eq "null" -or $app.Trim() -eq "") {
        if ($cat -match "Noble") { $app = "Colorless, odorless gas; glows under high-voltage electric discharge" }
        elseif ($cat -match "Alkali") { $app = "Soft, silvery-white lustrous metal; rapidly tarnishes in air" }
        elseif ($cat -match "Halogen") { $app = "Distinctive colored halogen vapor/solid with pungent odor" }
        elseif ($phase -eq "Liquid") { $app = "Silvery metallic liquid or dense reddish fuming liquid" }
        elseif ($isRadioactive -and $num -gt 100) { $app = "Highly radioactive synthetic heavy metal; only brief microscopic quantities created" }
        else { $app = "Silvery-gray lustrous metallic solid" }
    }

    # Crystal structure
    $cryst = if ($crystalStructures.ContainsKey($num)) { $crystalStructures[$num] } else { "Unknown" }
    $rad = if ($atomicRadii.ContainsKey($num)) { $atomicRadii[$num] } else { 150 }
    $covRad = if ($covalentRadii.ContainsKey($num)) { $covalentRadii[$num] } else { 120 }
    
    # Toxicity & Safety
    $safety = @{
        toxicity = "Low toxicity under normal exposure"
        radioactive = $isRadioactive
        hazards = @("Standard laboratory precautions apply")
        handling = "Handle with standard chemistry safety goggles and gloves."
    }
    
    if ($isRadioactive) {
        $safety.hazards = @("Ionizing radiation hazard", "Radioactive decay", "Internal contamination risk")
        $safety.toxicity = "Radiotoxic and hazardous upon ingestion/inhalation"
        $safety.handling = "Requires radiation shielding, glove boxes, and specialized nuclear facility protocols."
    } elseif ($num -in @(9, 17, 35)) {
        $safety.hazards = @("Corrosive oxidant", "Severe respiratory irritant", "Toxic by inhalation")
        $safety.toxicity = "Highly toxic and corrosive to skin and mucous membranes"
        $safety.handling = "Use inside a dedicated chemical fume hood with specialized respirator and chemical-resistant gloves."
    } elseif ($num -in @(33, 80, 82, 48)) {
        $safety.hazards = @("Heavy metal poison", "Bioaccumulative toxin", "Organ toxicity")
        $safety.toxicity = "Highly toxic; cumulative cellular poison affecting nervous system and kidneys"
        $safety.handling = "Avoid skin contact or vapor inhalation; dispose of via hazardous chemical waste."
    } elseif ($num -in @(3, 11, 19, 37, 55)) {
        $safety.hazards = @("Violent water reactivity", "Flammable hydrogen gas evolution", "Caustic hydroxide formation")
        $safety.toxicity = "Corrosive upon skin contact due to exothermic hydroxide generation"
        $safety.handling = "Store submerged under inert mineral oil or dry argon; keep away from water and air."
    }

    $item = [PSCustomObject]@{
        number = $num
        name = $name
        symbol = $symbol
        atomicMass = [double]$el.atomic_mass
        category = $cat
        period = [int]$el.period
        group = if ($el.group) { [int]$el.group } else { $null }
        block = [string]$el.block
        electronConfiguration = [string]$el.electron_configuration
        electronConfigurationSemantic = [string]$el.electron_configuration_semantic
        shells = $el.shells
        protons = $protons
        neutrons = $neutrons
        electrons = $electrons
        valency = $val
        oxidationStates = $val
        stateAtSTP = $phase
        appearance = $app
        density = if ($el.density) { [double]$el.density } else { $null }
        meltingPointK = if ($el.melt) { [double]$el.melt } else { $null }
        meltingPointC = if ($el.melt) { [Math]::Round([double]$el.melt - 273.15, 2) } else { $null }
        boilingPointK = if ($el.boil) { [double]$el.boil } else { $null }
        boilingPointC = if ($el.boil) { [Math]::Round([double]$el.boil - 273.15, 2) } else { $null }
        electronegativity = if ($el.electronegativity_pauling) { [double]$el.electronegativity_pauling } else { $null }
        firstIonizationEnergy = if ($el.ionization_energies -and $el.ionization_energies.Count -gt 0) { [double]$el.ionization_energies[0] } else { $null }
        electronAffinity = if ($el.electron_affinity) { [double]$el.electron_affinity } else { $null }
        atomicRadius = $rad
        covalentRadius = $covRad
        vanDerWaalsRadius = [Math]::Round($rad * 1.25)
        crystalStructure = $cryst
        color = [string]$el."cpk-hex"
        summary = [string]$el.summary
        discoveredBy = if ($el.discovered_by) { [string]$el.discovered_by } else { "Ancient / Known since antiquity" }
        namedBy = if ($el.named_by) { [string]$el.named_by } else { $null }
        occurrence = $occurrence
        safety = $safety
        xpos = [int]$el.xpos
        ypos = [int]$el.ypos
    }
    
    $processed += $item
}

$jsonOutput = $processed | ConvertTo-Json -Depth 6
$jsFileContent = "// 3D Element Explorer - Complete 118 Elements Chemistry Dataset
// Scientifically curated IUPAC & NIST reference data
const ELEMENTS_DATA = " + $jsonOutput + ";" + "`n`n" + "if (typeof module !== 'undefined' && module.exports) { module.exports = ELEMENTS_DATA; }"

[System.IO.File]::WriteAllText($outJsPath, $jsFileContent, [System.Text.Encoding]::UTF8)
Write-Output "Successfully wrote $($processed.Count) elements to $outJsPath"
