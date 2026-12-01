<#
  ============================================================================
  SS AGRO - ATUALIZAR O SITE E ATIVAR A API NA VM (191.252.197.126)
  ============================================================================
  Explicação simples:
  1. Faz um BACKUP completo da pasta atual do site.
  2. Para a API antiga (serviço NSSM, tarefa agendada ou processo na porta 8080).
  3. Copia os arquivos novos para C:\inetpub\wwwroot\ssagro
     - NÃO apaga nada que já existe no servidor.
     - NÃO sobrescreve data\auth.json (senha) nem data\leads.json (contatos).
  4. Configura e inicia a API (server.py ou server.js) como Tarefa Agendada do
     Windows rodando como SYSTEM no boot (não precisa baixar NSSM nem deixar
     janela preta aberta!).
  5. Testa site, API (/api/posts) e proteções (auth.json e /api/leads).

  Como rodar (PowerShell como Administrador, dentro da pasta extraída do zip):
     powershell -ExecutionPolicy Bypass -File .\atualizar-site.ps1
#>

param(
  [string]$Destino = 'C:\inetpub\wwwroot\ssagro',
  [string]$PastaBackups = 'C:\inetpub\backups',
  [string]$NomeServico = 'SSAgroBlogAPI'
)

$ErrorActionPreference = 'Stop'
$Origem = Join-Path $PSScriptRoot 'site'

function Escrever($texto, $cor = 'White') { Write-Host $texto -ForegroundColor $cor }

function Encontrar-Executavel($nomes, $caminhosExtras) {
  foreach ($n in $nomes) {
    $cmd = Get-Command $n -ErrorAction SilentlyContinue
    if ($cmd -and $cmd.Source -and (Test-Path $cmd.Source) -and ($cmd.Source -notmatch 'WindowsApps')) {
      return $cmd.Source
    }
  }
  foreach ($padrao in $caminhosExtras) {
    $encontrado = Get-ChildItem -Path $padrao -ErrorAction SilentlyContinue | Sort-Object FullName -Descending | Select-Object -First 1
    if ($encontrado) { return $encontrado.FullName }
  }
  return $null
}

# 0. Conferências iniciais ---------------------------------------------------
$ehAdmin = ([Security.Principal.WindowsPrincipal][Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
if (-not $ehAdmin) { Escrever 'ERRO: abra o PowerShell como Administrador e rode de novo.' Red; exit 1 }
if (-not (Test-Path $Origem)) { Escrever "ERRO: pasta '$Origem' não encontrada. Extraia o zip inteiro antes de rodar." Red; exit 1 }
if (-not (Test-Path $Destino)) { Escrever "ERRO: pasta do site '$Destino' não encontrada." Red; exit 1 }

Escrever "`n=== Atualização do site SS Agro ===" Cyan
Escrever "Origem : $Origem"
Escrever "Destino: $Destino`n"

# 1. Backup ------------------------------------------------------------------
$carimbo = Get-Date -Format 'yyyyMMdd-HHmmss'
$destBackup = Join-Path $PastaBackups "ssagro-$carimbo"
New-Item -ItemType Directory -Force -Path $destBackup | Out-Null
Escrever "[1/5] Fazendo backup em $destBackup ..." Yellow
robocopy $Destino $destBackup /E /R:1 /W:1 /NFL /NDL /NJH /NJS /NP | Out-Null
if ($LASTEXITCODE -ge 8) { Escrever 'ERRO no backup. Nada foi alterado.' Red; exit 1 }
Escrever '      Backup concluído.' Green

# 2. Parar a API antiga (serviço, tarefa agendada ou porta 8080) -------------
Escrever '[2/5] Parando instâncias antigas da API (se houver) ...' Yellow
$servico = Get-Service -Name $NomeServico -ErrorAction SilentlyContinue
if ($servico -and $servico.Status -eq 'Running') {
  Stop-Service -Name $NomeServico -Force
}
$tarefa = Get-ScheduledTask -TaskName $NomeServico -ErrorAction SilentlyContinue
if ($tarefa -and $tarefa.State -eq 'Running') {
  Stop-ScheduledTask -TaskName $NomeServico -ErrorAction SilentlyContinue
}
$conns8080 = Get-NetTCPConnection -LocalPort 8080 -State Listen -ErrorAction SilentlyContinue
foreach ($c in $conns8080) {
  if ($c.OwningProcess -gt 4) {
    Stop-Process -Id $c.OwningProcess -Force -ErrorAction SilentlyContinue
  }
}
Start-Sleep -Milliseconds 700
Escrever '      Pronto.' Green

# 3. Copiar arquivos novos ---------------------------------------------------
Escrever '[3/5] Copiando arquivos novos ...' Yellow
robocopy $Origem $Destino /E /R:2 /W:2 /XF auth.json leads.json /NFL /NDL /NJH /NP
if ($LASTEXITCODE -ge 8) {
  Escrever "ERRO na cópia (código $LASTEXITCODE). Para voltar, copie de volta: $destBackup" Red
  exit 1
}

foreach ($arq in 'auth.json', 'leads.json') {
  $alvo = Join-Path $Destino "data\$arq"
  $novo = Join-Path $Origem "data\$arq"
  if (-not (Test-Path $alvo) -and (Test-Path $novo)) {
    Copy-Item $novo $alvo
    Escrever "      data\$arq não existia no servidor e foi criado." DarkGray
  } else {
    Escrever "      data\$arq do servidor foi mantido (não sobrescrito)." DarkGray
  }
}
Escrever '      Arquivos atualizados.' Green

# 4. Configurar e iniciar a API do Blog/Painel -------------------------------
Escrever '[4/5] Configurando e ligando a API do Painel (porta 8080) ...' Yellow
if ($servico) {
  Start-Service -Name $NomeServico
  Escrever "      Serviço Windows '$NomeServico' iniciado." Green
} else {
  $exe = Encontrar-Executavel @('python.exe', 'python3.exe') @(
    'C:\Program Files\Python3*\python.exe',
    'C:\Python3*\python.exe',
    'C:\Users\*\AppData\Local\Programs\Python\Python3*\python.exe'
  )
  $scriptApi = 'server.py'

  if (-not $exe) {
    $exe = Encontrar-Executavel @('node.exe') @(
      'C:\Program Files\nodejs\node.exe',
      'C:\Program Files (x86)\nodejs\node.exe'
    )
    $scriptApi = 'server.js'
  }

  if (-not $exe) {
    Escrever '      ATENÇÃO: nem Python 3 nem Node.js foram encontrados nesta VM!' Red
    Escrever '      Instale o Python 3 (marcando Add Python to PATH) e rode este script novamente.' Yellow
  } else {
    Escrever "      Usando: $exe $scriptApi" DarkGray
    $acao = New-ScheduledTaskAction -Execute $exe -Argument $scriptApi -WorkingDirectory $Destino
    $gatilho = New-ScheduledTaskTrigger -AtStartup
    $principal = New-ScheduledTaskPrincipal -UserId 'SYSTEM' -LogonType ServiceAccount -RunLevel Highest
    $config = New-ScheduledTaskSettingsSet `
      -AllowStartIfOnBatteries `
      -DontStopIfGoingOnBatteries `
      -ExecutionTimeLimit ([TimeSpan]::Zero) `
      -RestartCount 3 `
      -RestartInterval (New-TimeSpan -Minutes 1) `
      -MultipleInstances IgnoreNew

    Register-ScheduledTask -TaskName $NomeServico -Action $acao -Trigger $gatilho -Principal $principal -Settings $config -Force | Out-Null
    Start-ScheduledTask -TaskName $NomeServico
    Escrever "      Tarefa agendada '$NomeServico' criada (inicia sozinha com o Windows) e iniciada!" Green
  }
}

# 5. Testes automáticos ------------------------------------------------------
Escrever '[5/5] Testando o site, a API e a segurança ...' Yellow
Start-Sleep -Seconds 3

try {
  $r = Invoke-WebRequest -Uri 'http://127.0.0.1/' -Headers @{ Host = 'www.ssagro.com.br' } -UseBasicParsing -TimeoutSec 15
  Escrever "      Site principal (/): HTTP $($r.StatusCode) OK" Green
} catch {
  Escrever "      ATENÇÃO: site principal falhou: $($_.Exception.Message)" Red
}

try {
  $api = Invoke-WebRequest -Uri 'http://127.0.0.1/api/posts' -Headers @{ Host = 'www.ssagro.com.br' } -UseBasicParsing -TimeoutSec 15
  Escrever "      API do Blog (/api/posts via IIS): HTTP $($api.StatusCode) OK — Painel Admin pronto!" Green
} catch {
  Escrever "      ATENÇÃO: /api/posts falhou ($($_.Exception.Message)). Verifique se o Python está instalado e se 'Enable proxy' no ARR está marcado." Red
}

try {
  $s = Invoke-WebRequest -Uri 'http://127.0.0.1/data/auth.json' -Headers @{ Host = 'www.ssagro.com.br' } -UseBasicParsing -TimeoutSec 10
  Escrever "      ATENÇÃO: data/auth.json ainda está público (HTTP $($s.StatusCode))!" Red
} catch {
  Escrever '      Proteção OK: data/auth.json bloqueado para visitantes.' Green
}

try {
  $l = Invoke-WebRequest -Uri 'http://127.0.0.1/api/leads' -Headers @{ Host = 'www.ssagro.com.br' } -UseBasicParsing -TimeoutSec 10
  Escrever "      ATENÇÃO: /api/leads respondeu HTTP $($l.StatusCode) sem senha!" Red
} catch {
  $code = if ($_.Exception.Response) { [int]$_.Exception.Response.StatusCode } else { 0 }
  if ($code -eq 401) {
    Escrever '      Proteção OK: /api/leads exige login (HTTP 401).' Green
  } else {
    Escrever "      Aviso em /api/leads: HTTP $code" DarkGray
  }
}

Escrever "`n=== Pronto! Atualização concluída. ===" Cyan
Escrever "Backup salvo em: $destBackup`n"
