#!/bin/sh
# Installs the Vex SDK on macOS and Linux.
#
#   curl -fsSL https://vexlang.org/install.sh | sh
#
# The same file installs Vex UI (the SDK with the UI framework inside) when its
# product line below says "ui"; tools/installer-for.sh makes that copy for
# https://ui.vexlang.org.
#
# Environment:
#   VEX_VERSION   version to install, such as 0.2.0 (default: the newest release);
#                 VEX_UI_VERSION for Vex UI
#   VEX_CHANNEL   stable, or beta for the newest release of any kind (default: stable,
#                 or the newest release while there is no stable one)
#   VEX_HOME      folder that receives vex-sdk (default: ~/sdk)
#   VEX_NO_PATH   set to 1 to leave shell startup files alone
#   VEX_TEST_BASE_URL
#                 tests only: folder URL (http allowed) that holds the archive and
#                 SHA256SUMS, used instead of the GitHub release; needs a version
#   VEX_TEST_GITHUB_URL
#                 tests only: server (http allowed) used instead of https://github.com
#                 to look up the newest release

set -eu

# --- Product: the only line that differs between the two sites ---
product=vex # vex or ui
# --- End of product ---

case "$product" in
    vex)
        name="Vex"
        repo="vex-language/vex-lang"
        prefix="vex-sdk"
        site="https://vexlang.org"
        version_var="VEX_VERSION"
        no_release=""
        ;;
    ui)
        name="Vex UI"
        repo="vex-language/vex-ui"
        prefix="vex-ui"
        site="https://ui.vexlang.org"
        version_var="VEX_UI_VERSION"
        no_release="Vex UI has no release yet. It's in preview: see $site/docs/get-started/install#before-the-first-release for how to try it from source."
        ;;
esac
github=${VEX_TEST_GITHUB_URL:-https://github.com}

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
        if [ -n "${VEX_TEST_BASE_URL:-}${VEX_TEST_GITHUB_URL:-}" ]; then
            curl -fsSL -o "$2" "$1"
        else
            curl -fsSL --proto '=https' --tlsv1.2 -o "$2" "$1"
        fi
    elif has wget; then
        wget -q -O "$2" "$1"
    else
        fail "curl or wget is needed to download $name"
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
        *) fail "no $name SDK for $(uname -m) processors; see $site/docs/install/source" ;;
    esac
    # A shell running under Rosetta reports x86_64 on an Apple silicon Mac.
    if [ "$os" = macos ] && [ "$(sysctl -n sysctl.proc_translated 2>/dev/null || echo 0)" = 1 ]; then
        arch=arm64
    fi
}

# Prints the version of the newest stable release, or nothing while there is none.
newest_stable() {
    fetch "$github/$repo/releases/latest/download/SHA256SUMS" "$tmp/latest" 2>/dev/null || return 0
    awk -v p="$prefix" '{
        name = $2
        if (sub("^" p "-", "", name) && sub(/-(macos|linux|windows)-(arm64|x64)\.(tar\.xz|zip)$/, "", name)) {
            print name
            exit
        }
    }' "$tmp/latest"
}

# Prints the version of the newest release of any kind.
newest_any() {
    fetch "$github/$repo/releases.atom" "$tmp/feed" 2>/dev/null || return 0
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

    eval "version=\${$version_var:-}"
    version=${version#v}
    if [ -z "$version" ] && [ -n "${VEX_TEST_BASE_URL:-}" ]; then
        fail "set $version_var when VEX_TEST_BASE_URL is set"
    fi
    if [ -z "$version" ]; then
        channel=${VEX_CHANNEL:-}
        if [ "$channel" != beta ]; then
            version=$(newest_stable)
        fi
        if [ -z "$version" ] && [ "$channel" != stable ]; then
            version=$(newest_any)
        fi
        if [ -z "$version" ]; then
            # Tell an unreachable GitHub apart from a repository without releases.
            fetch "$github/$repo/releases.atom" "$tmp/feed" 2>/dev/null ||
                fail "couldn't reach GitHub to find the newest release; check your connection or set $version_var"
            if [ -n "$no_release" ] && ! grep -q '/releases/tag/' "$tmp/feed"; then
                printf '%s\n' "$no_release" >&2
                exit 1
            fi
        fi
        [ -n "$version" ] ||
            fail "couldn't find the newest ${channel:+$channel }release; set $version_var, or download from $site/docs/install/downloads"
    fi

    file="$prefix-$version-$os-$arch.tar.xz"
    base="$github/$repo/releases/download/v$version"
    base=${VEX_TEST_BASE_URL:-$base}

    say "Downloading $name $version for $os $arch..."
    fetch "$base/$file" "$tmp/$file" ||
        fail "$name $version has no download for $os $arch; see $site/docs/install/downloads"
    fetch "$base/SHA256SUMS" "$tmp/SHA256SUMS" || fail "couldn't download the checksums of $name $version"

    expected=$(awk -v f="$file" '$2 == f { print $1 }' "$tmp/SHA256SUMS")
    [ -n "$expected" ] || fail "SHA256SUMS of $name $version doesn't list $file"
    actual=$(sha256 "$tmp/$file")
    [ "$expected" = "$actual" ] || fail "the download is damaged: its checksum is $actual, expected $expected"

    if [ "$os" = linux ] && ! has xz; then
        fail "xz is needed to unpack $name; install it (apt install xz-utils, dnf install xz) and run this again"
    fi
    mkdir "$tmp/unpack"
    tar -xJf "$tmp/$file" -C "$tmp/unpack"
    [ -x "$tmp/unpack/vex-sdk/bin/vex" ] || fail "the archive doesn't hold vex-sdk/bin/vex"
    if [ "$product" = ui ] && [ ! -f "$tmp/unpack/vex-sdk/extensions/ui/extension.toml" ]; then
        fail "the archive doesn't hold vex-sdk/extensions/ui/extension.toml; this isn't a Vex UI download"
    fi

    home=${VEX_HOME:-$HOME/sdk}
    dest="$home/vex-sdk"
    if [ -e "$dest" ]; then
        if [ -f "$dest/version" ] || [ -x "$dest/bin/vex" ]; then
            if [ -f "$dest/extensions/ui/extension.toml" ]; then
                if [ "$product" = vex ]; then
                    say "Warning: $dest holds Vex UI; installing plain Vex removes it."
                fi
            elif [ "$product" = ui ]; then
                say "Vex UI replaces the plain Vex SDK in $dest."
            fi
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
        say "$name builds programs with Apple's Command Line Tools. Install them with:"
        say "  xcode-select --install"
    fi

    say ""
    say "Open a new terminal, then try:"
    say "  vex new hello"
    say "  cd hello"
    say "  vex run"
}

main "$@"
