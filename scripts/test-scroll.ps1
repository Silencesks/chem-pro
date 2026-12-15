$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$url = "file:///c:/Users/shubh/Documents/Antigaravity/index.html#explorer"
$out = "c:\Users\shubh\Documents\Antigaravity\assets\preview-explorer-lower.png"
Start-Process -FilePath $chrome -ArgumentList "--headless=new", "--disable-gpu", "--window-size=1400,2400", "--virtual-time-budget=2000", "--screenshot=$out", "$url" -Wait
if (Test-Path $out) {
    Write-Output "Lower explorer preview: $((Get-Item $out).Length) bytes"
}
