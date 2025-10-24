@echo off
cd /d "C:\Users\Alex Caceres\Desktop\crea"
echo ========================================
echo    INICIANDO APP PARA ANDROID
echo ========================================
echo.
echo Directorio actual: %CD%
echo.
echo Esperando codigo QR (30-60 segundos)...
echo.
npx expo start --lan
pause

