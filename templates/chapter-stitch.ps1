# Disk-safe chapter render + FFmpeg stitch + broadcast master (-16.5 LUFS, subtle grain)
# Usage: .\chapter-stitch.ps1 -ProjectRoot "E:\Projects\...\my-episode" -Chapters @("ch01","ch02") -OutName "final.mp4"
param(
  [Parameter(Mandatory=$true)][string]$ProjectRoot,
  [Parameter(Mandatory=$true)][string[]]$Chapters,
  [string]$OutName = "final_explainer.mp4"
)

New-Item -ItemType Directory -Force "E:\hf_temp", "$ProjectRoot\out" | Out-Null
$env:TEMP = "E:\hf_temp"
$env:TMP  = "E:\hf_temp"

$concatList = "$ProjectRoot\out\_concat.txt"
Remove-Item $concatList -Force -ErrorAction SilentlyContinue

foreach ($ch in $Chapters) {
  $chDir = Join-Path $ProjectRoot "chapters\$ch"
  $chOut = Join-Path $ProjectRoot "out\$ch.mp4"
  Write-Host "Rendering chapter $ch -> $chOut"
  Push-Location $chDir
  npx hyperframes render --output $chOut --frames-cache-dir off
  $ec = $LASTEXITCODE
  Pop-Location
  if ($ec -ne 0) {
    Remove-Item -Recurse -Force "E:\hf_temp" -ErrorAction SilentlyContinue
    exit $ec
  }
  Add-Content -Path $concatList -Value ("file '" + ($chOut -replace "\\", "/") + "'")
}

$finalOut = Join-Path $ProjectRoot "out\$OutName"
ffmpeg -y -v error -f concat -safe 0 -i $concatList `
  -vf "noise=alls=2:allf=t+u" `
  -af "loudnorm=I=-16.5:TP=-2.0:LRA=2.5" `
  -c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p `
  -c:a aac -b:a 192k -ar 48000 -movflags +faststart $finalOut
$ec = $LASTEXITCODE

Remove-Item $concatList -Force -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force "E:\hf_temp" -ErrorAction SilentlyContinue
if ($ec -ne 0) { exit $ec }
Write-Host "MASTER READY: $finalOut"
