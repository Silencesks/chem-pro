# Test headless Chrome rendering for upgraded features
$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$base = "file:///c:/Users/shubh/Documents/Antigaravity/index.html"

# 1. Applications Page
$screenshotApps = "c:\Users\shubh\Documents\Antigaravity\assets\preview-applications.png"
$proc1 = Start-Process -FilePath $chrome -ArgumentList "--headless=new", "--disable-gpu", "--window-size=1400,1050", "--screenshot=$screenshotApps", "$base#applications" -PassThru -Wait
Write-Output "Applications test exited with code $($proc1.ExitCode)"

# 2. Explorer Page (Copper)
$screenshotExplorer = "c:\Users\shubh\Documents\Antigaravity\assets\preview-explorer-copper.png"
$proc2 = Start-Process -FilePath $chrome -ArgumentList "--headless=new", "--disable-gpu", "--window-size=1400,1050", "--screenshot=$screenshotExplorer", "$base#explorer" -PassThru -Wait
Write-Output "Explorer test exited with code $($proc2.ExitCode)"

# 3. Periodic Table Page
$screenshotTable = "c:\Users\shubh\Documents\Antigaravity\assets\preview-table-updated.png"
$proc3 = Start-Process -FilePath $chrome -ArgumentList "--headless=new", "--disable-gpu", "--window-size=1400,1050", "--screenshot=$screenshotTable", "$base#table" -PassThru -Wait
Write-Output "Periodic Table test exited with code $($proc3.ExitCode)"

Get-ChildItem -Path "c:\Users\shubh\Documents\Antigaravity\assets" -Filter "preview-*.png" | Select-Object Name, Length, LastWriteTime
