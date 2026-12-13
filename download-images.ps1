# Downloads every online image used by the website into images\online
# and points the pages at the local copies.
$ErrorActionPreference = "Stop"
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$ProgressPreference = "SilentlyContinue"
$root = $PSScriptRoot
$out = Join-Path $root "images\online"
New-Item -ItemType Directory -Force $out | Out-Null
$utf8 = New-Object System.Text.UTF8Encoding $false
$pattern = 'https://(campusconnections\.co\.uk/img/|images\.unsplash\.com/|loremflickr\.com/|commons\.wikimedia\.org/wiki/Special:FilePath/|upload\.wikimedia\.org/|www\.google\.com/s2/favicons|images\.dmca\.com/|cdn\.jsdelivr\.net/npm/flag-icons@[\d.]+/flags/)[^\s"''<>|`\\]*'
$files = @(Get-ChildItem "$root\*.html") + @(Get-ChildItem "$root\js\*.js") + @(Get-ChildItem "$root\css\*.css")
$done = @{}
$failed = @()
$md5 = [System.Security.Cryptography.MD5]::Create()

foreach ($file in $files) {
    $text = [IO.File]::ReadAllText($file.FullName)
    $urls = [regex]::Matches($text, $pattern) | ForEach-Object {
        $u = $_.Value
        while ($u.EndsWith(")") -and ($u.Split("(").Count -lt $u.Split(")").Count)) { $u = $u.Substring(0, $u.Length - 1) }
        $u
    } | Where-Object { $_ -notmatch '\$\{' } | Select-Object -Unique | Sort-Object { $_.Length } -Descending

    foreach ($url in $urls) {
        if (-not $done.ContainsKey($url)) {
            $hash = [BitConverter]::ToString($md5.ComputeHash($utf8.GetBytes($url))).Replace("-", "").Substring(0, 12).ToLower()
            $tmp = Join-Path $out "$hash.tmp"
            try {
                Invoke-WebRequest -Uri $url.Replace("&amp;", "&") -OutFile $tmp -UseBasicParsing -UserAgent "CampusConnectionsSite/1.0 (lahore@campusconnections.co.uk)"
                $b = [IO.File]::ReadAllBytes($tmp)
                $head = [Text.Encoding]::ASCII.GetString($b, 0, [Math]::Min(300, $b.Length))
                if ($b[0] -eq 0xFF -and $b[1] -eq 0xD8) { $ext = "jpg" }
                elseif ($b[0] -eq 0x89 -and $b[1] -eq 0x50) { $ext = "png" }
                elseif ($head.StartsWith("GIF8")) { $ext = "gif" }
                elseif ($head.StartsWith("RIFF")) { $ext = "webp" }
                elseif ($head -match "<svg") { $ext = "svg" }
                else { throw "not an image" }
                Move-Item -Force $tmp (Join-Path $out "$hash.$ext")
                $done[$url] = "images/online/$hash.$ext"
                Write-Host "OK    $url"
            } catch {
                if (Test-Path $tmp) { Remove-Item $tmp }
                $done[$url] = $null
                $failed += $url
                Write-Host "FAIL  $url" -ForegroundColor Red
            }
            Start-Sleep -Milliseconds 400
        }
        if ($done[$url]) {
            $local = $done[$url]
            if ($file.Extension -eq ".css") { $local = "../$local" }
            $text = $text.Replace($url, $local)
        }
    }
    [IO.File]::WriteAllText($file.FullName, $text, $utf8)
}
$failed | Set-Content (Join-Path $root "failed-images.txt")
Write-Host ""
Write-Host "Finished. Failed images: $($failed.Count) (see failed-images.txt)"
