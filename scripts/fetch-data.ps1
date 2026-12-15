try {
    $url = "https://raw.githubusercontent.com/Bowserinator/Periodic-Table-JSON/master/PeriodicTableJSON.json"
    $rawPath = "scripts\data\raw-elements.json"
    Invoke-WebRequest -Uri $url -OutFile $rawPath -UseBasicParsing
    $json = Get-Content $rawPath -Raw -Encoding utf8 | ConvertFrom-Json
    Write-Output "Successfully downloaded elements: $($json.elements.Count)"
    Write-Output "First: $($json.elements[0].name), 6th: $($json.elements[5].name), 118th: $($json.elements[117].name)"
} catch {
    Write-Output "Error: $_"
}
