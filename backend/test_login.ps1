$ErrorActionPreference = "Stop"
$logFile = "C:\Users\Guigus\Downloads\petmatch\backend\server_debug.log"

$existing = Get-NetTCPConnection -LocalPort 3001 -ErrorAction SilentlyContinue
if ($existing) { Stop-Process -Id $existing.OwningProcess -Force; Start-Sleep -Seconds 2 }

Start-Process -FilePath "node.exe" -ArgumentList "C:\Users\Guigus\Downloads\petmatch\backend\src\server.js" -WorkingDirectory "C:\Users\Guigus\Downloads\petmatch" -WindowStyle Hidden
Start-Sleep -Seconds 4

try { $r = Invoke-WebRequest -Uri "http://localhost:3001/api/health" -UseBasicParsing; "Health: $($r.Content)" | Out-File $logFile } catch { "Health FAILED" | Out-File $logFile }

try { $login = Invoke-WebRequest -Uri "http://localhost:3001/api/auth/login" -Method POST -ContentType "application/json" -Body '{"email":"teste@adotante.com","password":"123456"}' -UseBasicParsing; "Login: $($login.Content)" | Out-File $logFile -Append } catch { "Login HTTP Error: $($_.Exception.Message)" | Out-File $logFile -Append }

Get-Content -Path $logFile
