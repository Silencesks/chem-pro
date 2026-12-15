# Test Copper and Iron in headless Chrome
$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"
$base = "file:///c:/Users/shubh/Documents/Antigaravity/index.html"

# Explorer for Copper
$screenshotCu = "c:\Users\shubh\Documents\Antigaravity\assets\preview-explorer-cu.png"
$proc1 = Start-Process -FilePath $chrome -ArgumentList "--headless=new", "--disable-gpu", "--window-size=1400,2800", "--screenshot=$screenshotCu", "$base#explorer" -PassThru -Wait

Write-Output "Done test cu"
