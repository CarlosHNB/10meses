@echo off
setlocal EnableExtensions
chcp 65001 >nul
cd /d "%~dp0"

REM ============================================================
REM  Dez Meses & Um Natal - build + publicacao
REM
REM  Uso:
REM    publicar.bat                  -> builda e envia o que mudou
REM    publicar.bat "mensagem"       -> idem, com a sua mensagem
REM    publicar.bat --so-build       -> so builda (nao mexe no git)
REM
REM  Nada e apagado: o script so gera os builds e adiciona o que
REM  voce mudou. O GitHub Pages publica sozinho depois do push.
REM ============================================================

set "MSG=%~1"
set "SO_BUILD=0"
if /i "%MSG%"=="--so-build" set "SO_BUILD=1"

echo ============================================================
echo  Dez Meses e Um Natal - build + publicacao
echo ============================================================
echo.

where npm >nul 2>nul
if errorlevel 1 (
  echo [erro] npm nao encontrado. Instale o Node.js e rode de novo.
  goto :fim
)

if not exist "node_modules" (
  echo [1/4] Instalando dependencias...
  call npm install
  if errorlevel 1 goto :erro
) else (
  echo [1/4] Dependencias ja instaladas.
)

echo [2/4] Gerando o build do Live Server ^(dist-local^)...
call npm run build:local
if errorlevel 1 goto :erro

echo [3/4] Gerando o build do GitHub Pages ^(dist^)...
call npm run build
if errorlevel 1 goto :erro

if "%SO_BUILD%"=="1" (
  echo.
  echo Build concluido. Nada foi enviado ^(--so-build^).
  goto :fim
)

echo [4/4] Enviando as mudancas para o GitHub...
git rev-parse --git-dir >nul 2>nul
if errorlevel 1 (
  echo [aviso] Esta pasta nao e um repositorio git. Build pronto, nada enviado.
  goto :fim
)

git add -A
git diff --cached --quiet
if not errorlevel 1 (
  echo [aviso] Nenhuma mudanca nova para enviar. O build ja esta atualizado.
  goto :fim
)

if "%MSG%"=="" set "MSG=Atualiza o livro"

git commit -m "%MSG%"
if errorlevel 1 goto :erro

git remote get-url origin >nul 2>nul
if errorlevel 1 (
  echo [aviso] Nenhum remoto "origin" configurado, entao o commit ficou local.
  echo         Configure com:
  echo         git remote add origin https://github.com/SEU-USUARIO/10meses.git
  goto :fim
)

git push origin HEAD
if errorlevel 1 goto :erro

echo.
echo Pronto! Em alguns minutos o GitHub Pages publica a versao nova.
echo Enquanto edita, use "npm run watch:local" para o Live Server atualizar sozinho.
goto :fim

:erro
echo.
echo [erro] Algo falhou acima. Nada foi apagado: corrija e rode de novo.
endlocal
exit /b 1

:fim
echo.
pause
endlocal
exit /b 0
