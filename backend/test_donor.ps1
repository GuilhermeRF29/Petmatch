$ErrorActionPreference = "Stop"
$logFile = "C:\Users\Guigus\Downloads\petmatch\backend\test_donor_flow.log"
$session = New-Object Microsoft.PowerShell.Commands.WebRequestSession
$session.Cookies = New-Object System.Net.CookieContainer

function DoReq($method, $url, $body) {
    $params = @{Uri=$url;Method=$method;UseBasicParsing=$true;WebSession=$session}
    if ($body) { $params.ContentType = "application/json"; $params.Body = $body }
    try { return Invoke-WebRequest @params } catch { return $_.Exception.Response }
}

# 1. Login as donor (Carlos Souza - pet 17 Lilica)
$login = DoReq "POST" "http://localhost:3001/api/auth/login" '{"email":"carlos@protetor.com","password":"123456"}'
"1. Login: $($login.Content)" | Out-File $logFile

# 2. Get chats from donor perspective
$chats = DoReq "GET" "http://localhost:3001/api/chats"
"2. Chats (donor): $($chats.Content)" | Out-File $logFile -Append

# 3. View + send messages
$chatList = $chats.Content | ConvertFrom-Json
if ($chatList.Count -gt 0) {
    $chatId = $chatList[0].id
    $msgs = DoReq "GET" "http://localhost:3001/api/chats/$chatId/messages"
    "3. Messages: $($msgs.Content)" | Out-File $logFile -Append
    
    $msg = DoReq "POST" "http://localhost:3001/api/chats/$chatId/messages" '{"text":"Oi! Pode vir conhece-lo quando quiser!"}'
    "4. Send: $($msg.Content)" | Out-File $logFile -Append
    
    $msgs2 = DoReq "GET" "http://localhost:3001/api/chats/$chatId/messages"
    "5. After: $($msgs2.Content)" | Out-File $logFile -Append
}

Get-Content -Path $logFile
