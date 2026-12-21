# Start the Thai site on this Windows computer from D:\_home\_private\_lang_thai_2
$ErrorActionPreference = "Stop"

$Root = if ($env:THAI_LANG_ROOT) { $env:THAI_LANG_ROOT } else { "D:\_home\_private\_lang_thai_2" }
$Branch = if ($env:THAI_LANG_BRANCH) { $env:THAI_LANG_BRANCH } else { "cursor/consonant-tone-matrix-cf1d" }
$Port = if ($env:THAI_LANG_PORT) { $env:THAI_LANG_PORT } else { "3000" }
$Url = "http://127.0.0.1:$Port/"

if (-not (Get-Command node -ErrorAction SilentlyContinue)) {
  Write-Host "Node.js is required. Install from https://nodejs.org/ then run this script again."
  exit 1
}

if (-not (Test-Path (Join-Path $Root ".git"))) {
  Write-Host "Cloning into $Root ..."
  New-Item -ItemType Directory -Force -Path (Split-Path $Root) | Out-Null
  git clone https://github.com/ckpopak/lang-thai-01.git $Root
}

Set-Location $Root
Write-Host "Updating branch $Branch ..."
git fetch origin $Branch
git checkout $Branch
git pull --ff-only origin $Branch

Write-Host "Running checks ..."
npm run check

$listeners = Get-NetTCPConnection -LocalPort $Port -ErrorAction SilentlyContinue
if ($listeners) {
  Write-Host "Port $Port is in use; stopping the old process ..."
  $listeners | Select-Object -ExpandProperty OwningProcess -Unique | ForEach-Object {
    Stop-Process -Id $_ -Force -ErrorAction SilentlyContinue
  }
  Start-Sleep -Seconds 1
}

Write-Host ""
Write-Host "Starting preview on this Windows computer only:"
Write-Host "  $Url"
Write-Host "  http://127.0.0.1:$Port/story"
Write-Host "  http://127.0.0.1:$Port/matrix"
Write-Host "Press Ctrl+C to stop."
Write-Host ""

npx --yes serve -l $Port .
