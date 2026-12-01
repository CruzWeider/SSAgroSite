<#
  ============================================================================
  SS AGRO - GERAR PACOTE DE ATUALIZAÇÃO (rodar no SEU computador)
  ============================================================================
  Explicação simples:
  Junta só os arquivos do site (sem .git, manuais, README etc.) num arquivo
  .zip, junto com o script "atualizar-site.ps1". Depois é só copiar esse zip
  para a VM (Ctrl+C / Ctrl+V pela Área de Trabalho Remota) e rodar o script lá.

  Como rodar (na pasta do projeto):
     powershell -ExecutionPolicy Bypass -File .\deploy\gerar-pacote.ps1
#>

$ErrorActionPreference = 'Stop'
$raiz = Split-Path $PSScriptRoot -Parent
$saida = Join-Path $raiz 'deploy\saida'
$carimbo = Get-Date -Format 'yyyy-MM-dd_HHmm'
$temp = Join-Path $env:TEMP "ssagro-pacote-$carimbo"
$zip = Join-Path $saida "ssagro-atualizacao-$carimbo.zip"

# O que NÃO vai para o servidor
$ignorarPastas = @('.git', 'deploy', 'manual-deploy', '__pycache__', 'node_modules', 'scratch')
$ignorarArquivos = @('README.md', 'iniciar-site.bat', '.gitignore', '*.pyc', 'Thumbs.db', '.DS_Store')

if (Test-Path $temp) { Remove-Item $temp -Recurse -Force }
New-Item -ItemType Directory -Force -Path (Join-Path $temp 'site'), $saida | Out-Null

robocopy $raiz (Join-Path $temp 'site') /E /XD $ignorarPastas /XF $ignorarArquivos /NFL /NDL /NJH /NJS /NP | Out-Null
if ($LASTEXITCODE -ge 8) { throw "Falha ao copiar arquivos (robocopy $LASTEXITCODE)" }

Copy-Item (Join-Path $PSScriptRoot 'atualizar-site.ps1') $temp

Compress-Archive -Path (Join-Path $temp '*') -DestinationPath $zip -Force
Remove-Item $temp -Recurse -Force

$tam = [math]::Round((Get-Item $zip).Length / 1MB, 1)
Write-Host "`nPacote gerado: $zip ($tam MB)" -ForegroundColor Green

