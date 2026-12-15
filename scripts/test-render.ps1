# Test headless Chrome rendering and capture screenshot
$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$url = "file:///c:/Users/shubh/Documents/Antigaravity/index.html"
$screenshotPath = "c:\Users\shubh\Documents\Antigaravity\assets\preview-home.png"

$proc = Start-Process -FilePath $chrome -ArgumentList "--headless=new", "--disable-gpu", "--window-size=1400,900", "--screenshot=$screenshotPath", "$url" -PassThru -Wait
Write-Output "Chrome exited with code $($proc.ExitCode)"

if (Test-Path $screenshotPath) {
    $item = Get-Item $screenshotPath
    Write-Output "Successfully generated screenshot: $($item.FullName) ($($item.Length) bytes)"
} else {
    Write-Output "Screenshot was not generated."
}
