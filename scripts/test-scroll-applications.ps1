# Test headless Chrome rendering with taller window for full scroll of applications page
$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$base = "file:///c:/Users/shubh/Documents/Antigaravity/index.html"

# 1. Full height Applications page
$screenshotAppsFull = "c:\Users\shubh\Documents\Antigaravity\assets\preview-applications-full.png"
$proc1 = Start-Process -FilePath $chrome -ArgumentList "--headless=new", "--disable-gpu", "--window-size=1400,2800", "--screenshot=$screenshotAppsFull", "$base#applications" -PassThru -Wait
Write-Output "Applications full height test exited with code $($proc1.ExitCode)"

# 2. Explorer with Market Card and Applications
$screenshotExplorerFull = "c:\Users\shubh\Documents\Antigaravity\assets\preview-explorer-full.png"
$proc2 = Start-Process -FilePath $chrome -ArgumentList "--headless=new", "--disable-gpu", "--window-size=1400,2800", "--screenshot=$screenshotExplorerFull", "$base#explorer" -PassThru -Wait
Write-Output "Explorer full height test exited with code $($proc2.ExitCode)"
