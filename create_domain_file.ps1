$content = 'test'
$b64 = [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes($content))
$body = @{ message = "test"; content = $b64; branch = "main" } | ConvertTo-Json
$body | Set-Content -Path "body.json" -Encoding utf8
gh api --method POST repos/anton4ik837-eng/tzd-site/contents/testfile.json --input body.json
Remove-Item body.json -Force
