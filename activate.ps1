# Select the existing workspace-local toolchain for this PowerShell session.
$portfolioNodeDir = Join-Path $PSScriptRoot '.tools/node_modules/node-win-x64/bin'
$portfolioPnpmDir = Join-Path $PSScriptRoot '.tools/node_modules/.bin'
$portfolioNode = Join-Path $portfolioNodeDir 'node.exe'
$portfolioPnpm = Join-Path $portfolioPnpmDir 'pnpm.cmd'

if (!(Test-Path -LiteralPath $portfolioNode -PathType Leaf) -or
    !(Test-Path -LiteralPath $portfolioPnpm -PathType Leaf)) {
    throw 'Workspace-local Node.js or pnpm is missing under .tools/node_modules. See README.md for setup.'
}

$portfolioExpectedNode = (Get-Content -LiteralPath (Join-Path $PSScriptRoot '.node-version') -Raw).Trim()
$portfolioManifest = Get-Content -LiteralPath (Join-Path $PSScriptRoot 'package.json') -Raw | ConvertFrom-Json
$portfolioExpectedPnpm = $portfolioManifest.packageManager -replace '^pnpm@', ''
$portfolioActualNode = & $portfolioNode --version
if ($LASTEXITCODE -ne 0 -or $portfolioActualNode -ne "v$portfolioExpectedNode") {
    throw "Expected Node.js v$portfolioExpectedNode, found '$portfolioActualNode'."
}

$portfolioPreviousPath = $env:Path
$portfolioPath = $env:Path -split ';' | Where-Object { $_ -and $_ -notin @($portfolioNodeDir, $portfolioPnpmDir) }
$env:Path = (@($portfolioNodeDir, $portfolioPnpmDir) + @($portfolioPath)) -join ';'
try {
    $portfolioActualPnpm = & $portfolioPnpm --version
    if ($LASTEXITCODE -ne 0 -or $portfolioActualPnpm -ne $portfolioExpectedPnpm) {
        throw "Expected pnpm $portfolioExpectedPnpm, found '$portfolioActualPnpm'."
    }
} catch {
    $env:Path = $portfolioPreviousPath
    throw
}

Write-Output "Activated Node.js $portfolioActualNode and pnpm $portfolioActualPnpm for this session."
