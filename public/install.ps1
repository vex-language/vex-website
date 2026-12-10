# Installs the Vex SDK on Windows.
#
#   irm https://vexlang.org/install.ps1 | iex
#
# The same file installs Vex UI (the SDK with the UI framework inside) when its
# product line below says 'ui'; tools/installer-for.sh makes that copy for
# https://ui.vexlang.org.
#
# Environment:
#   VEX_VERSION   version to install, such as 0.2.0 (default: the newest release);
#                 VEX_UI_VERSION for Vex UI
#   VEX_CHANNEL   stable, or beta for the newest release of any kind (default: stable,
#                 or the newest release while there is no stable one)
#   VEX_HOME      folder that receives vex-sdk (default: %USERPROFILE%\sdk)
#   VEX_NO_PATH   set to 1 to leave the user PATH alone
#   VEX_TEST_BASE_URL
#                 tests only: folder URL (http allowed) that holds the archive and
#                 SHA256SUMS, used instead of the GitHub release; needs a version
#   VEX_TEST_GITHUB_URL
#                 tests only: server (http allowed) used instead of https://github.com
#                 to look up the newest release

function Install-Vex {
    # --- Product: the only line that differs between the two sites ---
    $product = 'vex' # vex or ui
    # --- End of product ---

    if ($product -eq 'ui') {
        $name = 'Vex UI'; $repo = 'vex-language/vex-ui'; $prefix = 'vex-ui'
        $site = 'https://ui.vexlang.org'; $versionVar = 'VEX_UI_VERSION'
        $noRelease = "Vex UI has no release yet. It's in preview: see $site/docs/get-started/install#before-the-first-release for how to try it from source."
    } else {
        $name = 'Vex'; $repo = 'vex-language/vex-lang'; $prefix = 'vex-sdk'
        $site = 'https://vexlang.org'; $versionVar = 'VEX_VERSION'
        $noRelease = ''
    }
    $github = 'https://github.com'
    if ($env:VEX_TEST_GITHUB_URL) { $github = $env:VEX_TEST_GITHUB_URL }

    $ErrorActionPreference = 'Stop'
    $ProgressPreference = 'SilentlyContinue'
    [Net.ServicePointManager]::SecurityProtocol = [Net.ServicePointManager]::SecurityProtocol -bor [Net.SecurityProtocolType]::Tls12

    $agent = @{ 'User-Agent' = 'vex-install' }

    $cpu = $env:PROCESSOR_ARCHITEW6432
    if (-not $cpu) { $cpu = $env:PROCESSOR_ARCHITECTURE }
    if ($cpu -ne 'AMD64' -and $cpu -ne 'ARM64') {
        throw "vex install: no $name SDK for $cpu processors; see $site/docs/install/source"
    }

    $tmp = Join-Path ([IO.Path]::GetTempPath()) ("vex-install-" + [Guid]::NewGuid().ToString('N'))
    New-Item -ItemType Directory -Path $tmp | Out-Null

    try {
        $version = "$([Environment]::GetEnvironmentVariable($versionVar))".TrimStart('v')
        if (-not $version -and $env:VEX_TEST_BASE_URL) { throw "vex install: set `$env:$versionVar when VEX_TEST_BASE_URL is set" }
        if (-not $version -and $env:VEX_CHANNEL -ne 'beta') {
            # The newest stable release, when there is one.
            try {
                $latest = Join-Path $tmp 'latest'
                Invoke-WebRequest -UseBasicParsing -Uri "$github/$repo/releases/latest/download/SHA256SUMS" -OutFile $latest -Headers $agent
                $match = Select-String -Path $latest -Pattern "$prefix-(.+)-(macos|linux|windows)-(arm64|x64)\.(tar\.xz|zip)$" | Select-Object -First 1
                if ($match) { $version = $match.Matches[0].Groups[1].Value }
            } catch {}
        }
        if (-not $version -and $env:VEX_CHANNEL -ne 'stable') {
            # The newest release of any kind.
            try {
                $feed = Join-Path $tmp 'feed'
                Invoke-WebRequest -UseBasicParsing -Uri "$github/$repo/releases.atom" -OutFile $feed -Headers $agent
                $match = Select-String -Path $feed -Pattern '/releases/tag/v([^"]+)"' | Select-Object -First 1
                if ($match) { $version = $match.Matches[0].Groups[1].Value }
            } catch {}
        }
        if (-not $version) {
            # Tell an unreachable GitHub apart from a repository without releases.
            try {
                $feed = Join-Path $tmp 'feed'
                Invoke-WebRequest -UseBasicParsing -Uri "$github/$repo/releases.atom" -OutFile $feed -Headers $agent
            } catch {
                throw "vex install: couldn't reach GitHub to find the newest release; check your connection or set `$env:$versionVar"
            }
            if ($noRelease -and -not (Select-String -Path $feed -Pattern '/releases/tag/' -Quiet)) { throw $noRelease }
        }
        if (-not $version) {
            throw "vex install: couldn't find the newest release; set `$env:$versionVar, or download from $site/docs/install/downloads"
        }

        $file = "$prefix-$version-windows-x64.zip"
        $base = "$github/$repo/releases/download/v$version"
        if ($env:VEX_TEST_BASE_URL) { $base = $env:VEX_TEST_BASE_URL }
        Write-Host "Downloading $name $version for Windows x64..."
        $zip = Join-Path $tmp $file
        try {
            Invoke-WebRequest -UseBasicParsing -Uri "$base/$file" -OutFile $zip -Headers $agent
        } catch {
            throw "vex install: $name $version has no download for Windows x64; see $site/docs/install/downloads"
        }
        $sums = Join-Path $tmp 'SHA256SUMS'
        Invoke-WebRequest -UseBasicParsing -Uri "$base/SHA256SUMS" -OutFile $sums -Headers $agent

        $expected = Get-Content $sums | ForEach-Object { $parts = -split $_; if ($parts[1] -eq $file) { $parts[0] } } | Select-Object -First 1
        if (-not $expected) { throw "vex install: SHA256SUMS of $name $version doesn't list $file" }
        $actual = (Get-FileHash -Algorithm SHA256 $zip).Hash.ToLower()
        if ($actual -ne $expected.ToLower()) {
            throw "vex install: the download is damaged: its checksum is $actual, expected $expected"
        }

        Write-Host 'Unpacking...'
        $unpack = Join-Path $tmp 'unpack'
        New-Item -ItemType Directory -Path $unpack | Out-Null
        $tar = Join-Path $env:SystemRoot 'System32\tar.exe'
        if (Test-Path $tar) {
            & $tar -xf $zip -C $unpack
            if ($LASTEXITCODE -ne 0) { throw 'vex install: unpacking the archive failed' }
        } else {
            Expand-Archive -Path $zip -DestinationPath $unpack
        }
        $unpacked = Join-Path $unpack 'vex-sdk'
        if (-not (Test-Path (Join-Path $unpacked 'bin\vex.exe'))) { throw "vex install: the archive doesn't hold vex-sdk\bin\vex.exe" }
        if ($product -eq 'ui' -and -not (Test-Path (Join-Path $unpacked 'extensions\ui\extension.toml'))) {
            throw "vex install: the archive doesn't hold vex-sdk\extensions\ui\extension.toml; this isn't a Vex UI download"
        }

        $root = $env:VEX_HOME
        if (-not $root) { $root = Join-Path $HOME 'sdk' }
        $dest = Join-Path $root 'vex-sdk'
        if (Test-Path $dest) {
            if ((Test-Path (Join-Path $dest 'version')) -or (Test-Path (Join-Path $dest 'bin\vex.exe'))) {
                if (Test-Path (Join-Path $dest 'extensions\ui\extension.toml')) {
                    if ($product -eq 'vex') { Write-Host "Warning: $dest holds Vex UI; installing plain Vex removes it." }
                } elseif ($product -eq 'ui') {
                    Write-Host "Vex UI replaces the plain Vex SDK in $dest."
                }
                try {
                    Remove-Item -Recurse -Force $dest
                } catch {
                    throw "vex install: couldn't replace $dest; close programs that use vex and run this again"
                }
            } else {
                throw "vex install: $dest exists and isn't a Vex SDK; move it away or set `$env:VEX_HOME"
            }
        }
        New-Item -ItemType Directory -Force -Path $root | Out-Null
        Move-Item -Path $unpacked -Destination $dest

        $bin = Join-Path $dest 'bin'
        $installed = & (Join-Path $bin 'vex.exe') version
        if ($LASTEXITCODE -ne 0) { throw "vex install: vex doesn't run on this system" }

        Write-Host ''
        Write-Host "Installed $installed in $dest"

        $userPath = [Environment]::GetEnvironmentVariable('Path', 'User')
        $onPath = @("$userPath".Split(';') | Where-Object { $_.TrimEnd('\') -ieq $bin })
        if ($env:VEX_NO_PATH -eq '1') {
            if (-not $onPath) { Write-Host "Add $bin to your PATH to use vex." }
        } else {
            if (-not $onPath) {
                [Environment]::SetEnvironmentVariable('Path', ("$bin;$userPath").TrimEnd(';'), 'User')
                Write-Host 'Added vex to your user PATH'
            }
            if (-not (@("$env:Path".Split(';')) -contains $bin)) { $env:Path = "$bin;$env:Path" }
        }

        Write-Host ''
        Write-Host 'Try it:'
        Write-Host '  vex new hello'
        Write-Host '  cd hello'
        Write-Host '  vex run'
    } finally {
        Remove-Item -Recurse -Force $tmp -ErrorAction SilentlyContinue
    }
}

Install-Vex
