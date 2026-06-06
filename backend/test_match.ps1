$session = New-Object Microsoft.PowerShell.Commands.WebRequestSession
$session.Cookies = New-Object System.Net.CookieContainer

$login = Invoke-WebRequest -Uri "http://localhost:3001/api/auth/login" -Method POST -ContentType "application/json" -Body '{"email":"teste@adotante.com","password":"123456"}' -UseBasicParsing -WebSession $session
Write-Output "Login: $($login.Content)"

# Now try match
$match = Invoke-WebRequest -Uri "http://localhost:3001/api/matches" -Method POST -ContentType "application/json" -Body '{"petId":1,"liked":true}' -UseBasicParsing -WebSession $session
Write-Output "Match: $($match.Content)"

# Get chats
$chats = Invoke-WebRequest -Uri "http://localhost:3001/api/chats" -UseBasicParsing -WebSession $session
Write-Output "Chats after match: $($chats.Content)"
