#!/bin/sh
# Installs the Vex SDK on macOS and Linux.
#
#   curl -fsSL https://vexlang.org/install.sh | sh
#
# Environment:
#   VEX_VERSION   version to install, such as 0.2.0 (default: the newest release)
#   VEX_CHANNEL   stable, or beta for the newest release of any kind (default: stable,
#                 or the newest release while there is no stable one)
#   VEX_HOME      folder that receives vex-sdk (default: ~/sdk)
#   VEX_NO_PATH   set to 1 to leave shell startup files alone

set -eu

repo="vex-language/vex-lang"
site="https://vexlang.org"

say() {
    printf '%s\n' "$*"
}

fail() {
    printf 'vex install: %s\n' "$*" >&2
    exit 1
}

has() {
    command -v "$1" >/dev/null 2>&1
}

# Downloads $1 to the file $2.
fetch() {
    if has curl; then
        curl -fsSL --proto '=https' --tlsv1.2 -o "$2" "$1"
    elif has wget; then
        wget -q -O "$2" "$1"
    else
        fail "curl or wget is needed to download Vex"
    fi
}

sha256() {
    if has sha256sum; then
        sha256sum "$1" | cut -d ' ' -f 1
    elif has shasum; then
        shasum -a 256 "$1" | cut -d ' ' -f 1
    else
        fail "sha256sum or shasum is needed to check the download"
    fi
}

platform() {
    case "$(uname -s)" in
        Darwin) os=macos ;;
        Linux) os=linux ;;
        *) fail "this script supports macOS and Linux; on Windows run: irm $site/install.ps1 | iex" ;;
    esac
    case "$(uname -m)" in
        arm64 | aarch64) arch=arm64 ;;
        x86_64 | amd64) arch=x64 ;;
        *) fail "no Vex SDK for $(uname -m) processors; see $site/docs/install/source" ;;
    esac
    # A shell running under Rosetta reports x86_64 on an Apple silicon Mac.
    if [ "$os" = macos ] && [ "$(sysctl -n sysctl.proc_translated 2>/dev/null || echo 0)" = 1 ]; then
        arch=arm64
    fi
}

# Prints the version of the newest stable release, or nothing while there is none.
newest_stable() {
    fetch "https://github.com/$repo/releases/latest/download/SHA256SUMS" "$tmp/latest" 2>/dev/null || return 0
    awk '{
        name = $2
        if (sub(/^vex-sdk-/, "", name) && sub(/-(macos|linux|windows)-(arm64|x64)\.(tar\.xz|zip)$/, "", name)) {
            print name
            exit
        }
    }' "$tmp/latest"
}

# Prints the version of the newest release of any kind.
newest_any() {
    fetch "https://github.com/$repo/releases.atom" "$tmp/feed" 2>/dev/null || return 0
    sed -n 's|.*/releases/tag/v\([^"]*\)".*|\1|p' "$tmp/feed" | head -n 1
}

# Adds the folder $1 to the PATH in the startup file of the user's shell.
add_to_path() {
    bin=$1
    case ":$PATH:" in
        *":$bin:"*) return 0 ;;
    esac
    if [ "${VEX_NO_PATH:-0}" = 1 ]; then
        say "Add $bin to your PATH to use vex."
        return 0
    fi

    case "$bin" in
        "$HOME"/*) shown="\$HOME${bin#"$HOME"}" ;;
        *) shown=$bin ;;
    esac
    line="export PATH=\"$shown:\$PATH\""
    case "$(basename "${SHELL:-sh}")" in
        zsh) rc="${ZDOTDIR:-$HOME}/.zshrc" ;;
        bash) if [ "$os" = macos ]; then rc="$HOME/.bash_profile"; else rc="$HOME/.bashrc"; fi ;;
        fish)
            rc="$HOME/.config/fish/config.fish"
            line="fish_add_path \"$bin\""
            ;;
        *) rc="$HOME/.profile" ;;
    esac

    if [ -f "$rc" ] && grep -qF "$line" "$rc"; then
        return 0
    fi
    mkdir -p "$(dirname "$rc")"
    printf '\n# Vex\n%s\n' "$line" >>"$rc"
    say "Added vex to your PATH in $rc"
}

main() {
    platform

    tmp=$(mktemp -d)
    trap 'rm -rf "$tmp"' EXIT INT TERM

    version=${VEX_VERSION:-}
    version=${version#v}
    if [ -z "$version" ]; then
        channel=${VEX_CHANNEL:-}
        if [ "$channel" != beta ]; then
            version=$(newest_stable)
        fi
        if [ -z "$version" ] && [ "$channel" != stable ]; then
            version=$(newest_any)
        fi
        [ -n "$version" ] ||
            fail "couldn't find the newest ${channel:+$channel }release; set VEX_VERSION, or download from $site/docs/install/downloads"
    fi

    file="vex-sdk-$version-$os-$arch.tar.xz"
    base="https://github.com/$repo/releases/download/v$version"

    say "Downloading Vex $version for $os $arch..."
    fetch "$base/$file" "$tmp/$file" ||
        fail "Vex $version has no download for $os $arch; see $site/docs/install/downloads"
    fetch "$base/SHA256SUMS" "$tmp/SHA256SUMS" || fail "couldn't download the checksums of Vex $version"

    expected=$(awk -v f="$file" '$2 == f { print $1 }' "$tmp/SHA256SUMS")
    [ -n "$expected" ] || fail "SHA256SUMS of Vex $version doesn't list $file"
    actual=$(sha256 "$tmp/$file")
    [ "$expected" = "$actual" ] || fail "the download is damaged: its checksum is $actual, expected $expected"

    if [ "$os" = linux ] && ! has xz; then
        fail "xz is needed to unpack Vex; install it (apt install xz-utils, dnf install xz) and run this again"
    fi
    mkdir "$tmp/unpack"
    tar -xJf "$tmp/$file" -C "$tmp/unpack"
    [ -x "$tmp/unpack/vex-sdk/bin/vex" ] || fail "the archive doesn't hold vex-sdk/bin/vex"

    home=${VEX_HOME:-$HOME/sdk}
    dest="$home/vex-sdk"
    if [ -e "$dest" ]; then
        if [ -f "$dest/version" ] || [ -x "$dest/bin/vex" ]; then
            rm -rf "$dest"
        else
            fail "$dest exists and isn't a Vex SDK; move it away or set VEX_HOME"
        fi
    fi
    mkdir -p "$home"
    mv "$tmp/unpack/vex-sdk" "$dest"

    installed=$("$dest/bin/vex" version 2>&1) || fail "vex doesn't run on this system: $installed"

    say ""
    say "Installed $installed in $dest"
    add_to_path "$dest/bin"

    if [ "$os" = macos ] && ! xcode-select -p >/dev/null 2>&1; then
        say ""
        say "Vex builds programs with Apple's Command Line Tools. Install them with:"
        say "  xcode-select --install"
    fi

    say ""
    say "Open a new terminal, then try:"
    say "  vex new hello"
    say "  cd hello"
    say "  vex run"
}

main "$@"
