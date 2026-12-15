$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$base = "file:///c:/Users/shubh/Documents/Antigaravity/index.html"

$views = @("quiz", "about")

foreach ($v in $views) {
    $url = "$base#$v"
    $outPath = "c:\Users\shubh\Documents\Antigaravity\assets\preview-$v.png"
    Start-Process -FilePath $chrome -ArgumentList "--headless=new", "--disable-gpu", "--window-size=1400,900", "--virtual-time-budget=2000", "--screenshot=$outPath", "$url" -Wait
    if (Test-Path $outPath) {
        $item = Get-Item $outPath
        Write-Output "Generated preview for $v : $($item.Length) bytes"
    } else {
        Write-Output "Failed to generate preview for $v"
    }
}
