$ErrorActionPreference = "Stop"
$logFile = "C:\Users\Guigus\Downloads\petmatch\backend\test_flow.log"
$sessionFile = "C:\Users\Guigus\Downloads\petmatch\backend\cookies.txt"

function MakeRequest($method, $url, $body) {
    $params = @{Uri=$url;Method=$method;UseBasicParsing=$true;WebSession=$session}
    if ($body) { $params.ContentType = "application/json"; $params.Body = $body }
    try { return Invoke-WebRequest @params } catch { return $_.Exception.Response }
}

$session = New-Object Microsoft.PowerShell.Commands.WebRequestSession
$session.Cookies = New-Object System.Net.CookieContainer

# 1. Login as adopter
$login = MakeRequest "POST" "http://localhost:3001/api/auth/login" '{"email":"teste@adotante.com","password":"123456"}'
"1. Login: $($login.Content)" | Out-File $logFile

# 2. Get pets to match
$pets = MakeRequest "GET" "http://localhost:3001/api/pets"
$petList = $pets.Content | ConvertFrom-Json
"2. Pets count: $($petList.Count)" | Out-File $logFile -Append
if ($petList.Count -gt 0) {
    $firstPetId = $petList[0].id
    "First pet ID: $firstPetId" | Out-File $logFile -Append
    
    # 3. Create match
    $match = MakeRequest "POST" "http://localhost:3001/api/matches" "{\`"petId\`":$firstPetId}"
    "3. Match: $($match.Content)" | Out-File $logFile -Append
    
    # 4. Get chats
    $chats = MakeRequest "GET" "http://localhost:3001/api/chats"
    "4. Chats: $($chats.Content)" | Out-File $logFile -Append
    
    # 5. Send message (if chat exists)
    $chatList = $chats.Content | ConvertFrom-Json
    if ($chatList.Count -gt 0) {
        $chatId = $chatList[0].id
        $msg = MakeRequest "POST" "http://localhost:3001/api/chats/$chatId/messages" '{"text":"Ola, tenho interesse!"}'
        "5. Send msg: $($msg.Content)" | Out-File $logFile -Append
        
        # 6. Get messages
        $msgs = MakeRequest "GET" "http://localhost:3001/api/chats/$chatId/messages"
        "6. Messages: $($msgs.Content)" | Out-File $logFile -Append
    }
}

Get-Content -Path $logFile
