# Start the Thai site on this Windows computer from D:\_home\_private\_lang_thai_2
$ErrorActionPreference = "Stop"

$Root = if ($env:THAI_LANG_ROOT) { $env:THAI_LANG_ROOT } else { "D:\_home\_private\_lang_thai_2" }
$Branch = if ($env:THAI_LANG_BRANCH) { $env:THAI_LANG_BRANCH } else { "cursor/consonant-tone-matrix-cf1d" }
$RequestedPort = if ($env:THAI_LANG_PORT) { [int]$env:THAI_LANG_PORT } else { 3000 }
$Port = $RequestedPort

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

function Test-PortInUse([int]$Candidate) {
  $listeners = @(Get-NetTCPConnection -LocalPort $Candidate -State Listen -ErrorAction SilentlyContinue |
    Where-Object { $_.LocalAddress -eq "127.0.0.1" -or $_.LocalAddress -eq "0.0.0.0" })
  return $listeners.Count -gt 0
}

if ($env:THAI_LANG_PORT) {
  if (Test-PortInUse $Port) {
    Write-Host "Port $Port is already in use. Set THAI_LANG_PORT to a free port and run this script again."
    exit 1
  }
} else {
  while (Test-PortInUse $Port) {
    Write-Host "Port $Port is in use; trying the next port."
    $Port++
    if ($Port -gt ($RequestedPort + 50)) {
      Write-Host "No free preview port found between $RequestedPort and $($RequestedPort + 50)."
      exit 1
    }
  }
}

$Url = "http://127.0.0.1:$Port/"

Write-Host ""
Write-Host "Starting preview on this Windows computer only:"
Write-Host "  $Url"
Write-Host "  http://127.0.0.1:$Port/story"
Write-Host "  http://127.0.0.1:$Port/matrix"
Write-Host "Press Ctrl+C to stop."
Write-Host ""

npx --yes serve -l "127.0.0.1:$Port" .
