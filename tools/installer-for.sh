#!/bin/sh
# Writes install.sh and install.ps1 for a product into a folder.
#
#   tools/installer-for.sh <vex|ui> <out-dir>
#
# The copies come from public/ with only the product line switched. It fails
# when the switch didn't apply.

set -eu

[ $# -eq 2 ] || { echo "usage: $0 <vex|ui> <out-dir>" >&2; exit 2; }
product=$1
out=$2
case "$product" in
    vex | ui) ;;
    *) echo "installer-for: unknown product '$product'" >&2; exit 2 ;;
esac

src="$(cd "$(dirname "$0")/.." && pwd)/public"
mkdir -p "$out"

for f in install.sh install.ps1; do
    case "$f" in
        install.sh) from="^product=vex #" to="product=$product #" ;;
        *) from="^\( *\)\$product = 'vex' #" to="\\1\$product = '$product' #" ;;
    esac
    sed "s/$from/$to/" "$src/$f" >"$out/$f"
    if [ "$product" = vex ]; then
        cmp -s "$src/$f" "$out/$f" || { echo "installer-for: $f changed for vex" >&2; exit 1; }
    else
        [ "$(diff "$src/$f" "$out/$f" | grep -c '^>')" = 1 ] ||
            { echo "installer-for: the product line of $f didn't switch" >&2; rm -f "$out/$f"; exit 1; }
    fi
done
