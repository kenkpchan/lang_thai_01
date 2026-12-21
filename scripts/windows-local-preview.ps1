# Open the Thai site as local files from D:\_home\_private\_lang_thai_2
# The pages, styles, scripts, and pictures use relative links, so no server is started.
$ErrorActionPreference = "Stop"

$Root = if ($env:THAI_LANG_ROOT) { $env:THAI_LANG_ROOT } else { "D:\_home\_private\_lang_thai_2" }
$Index = Join-Path $Root "index.html"
$Story = Join-Path $Root "story.html"
$Matrix = Join-Path $Root "matrix.html"

foreach ($path in @($Index, $Story, $Matrix)) {
  if (-not (Test-Path $path)) {
    Write-Host "Missing $path"
    exit 1
  }
}

Write-Host "Opening the local page:"
Write-Host "  $Index"
Write-Host "Story and matrix are linked from that page:"
Write-Host "  $Story"
Write-Host "  $Matrix"

Start-Process $Index
