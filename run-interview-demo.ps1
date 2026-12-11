$ErrorActionPreference = 'Stop'
Set-Location (Join-Path $PSScriptRoot 'japai')
if (-not (Test-Path '.interview-venv\Scripts\python.exe')) {
    if (Get-Command py -ErrorAction SilentlyContinue) {
        py -3 -m venv .interview-venv
    } else {
        python -m venv .interview-venv
    }
    if ($LASTEXITCODE -ne 0) { throw 'Install a supported Python 3 runtime (3.11-3.13 recommended).' }
}
$python = Join-Path (Get-Location) '.interview-venv\Scripts\python.exe'
& $python -c "import fastapi, uvicorn, sqlalchemy, dotenv, pydantic_settings, google.generativeai, pgvector, requests, bs4, numpy" 2>$null
if ($LASTEXITCODE -ne 0) {
    & $python -m pip install fastapi "uvicorn[standard]" sqlalchemy alembic python-dotenv pydantic-settings google-generativeai pgvector requests beautifulsoup4 numpy
    if ($LASTEXITCODE -ne 0) { throw 'Dependency installation failed.' }
}
$env:DATABASE_URL = 'sqlite:///./interview-demo.db'
$env:JA_INTERVIEW_DEMO = '1'
Write-Host 'Open http://127.0.0.1:8001/interview in your browser.'
& $python -m uvicorn apps.api.main:app --host 127.0.0.1 --port 8001
