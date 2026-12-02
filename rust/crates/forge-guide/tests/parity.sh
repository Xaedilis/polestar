#!/usr/bin/env bash
# Byte parity of the Rust compiler against the JS one (this worktree's tools/lib).
# usage: POLESTARPLUS_JSREF=<scratch dir> [POLESTARPLUS_CHECKOUT=<checkout>] rust/crates/forge-guide/tests/parity.sh [mini own main v2 ...] (default: all)
#   POLESTARPLUS_JSREF: references and Rust outputs go to $POLESTARPLUS_JSREF/guide; v2 compiles $POLESTARPLUS_JSREF/repaired.
#   POLESTARPLUS_CHECKOUT: main compiles a copy of its guides/ (needed for main only).
# References: node rust/crates/forge-guide/tests/js-ref.js <guides> $POLESTARPLUS_JSREF/guide/ref-<name>
# (made when missing or with REF=1). Prints every differing file; exit 1 on any difference.
set -u
usage() { echo "usage: POLESTARPLUS_JSREF=<scratch dir> [POLESTARPLUS_CHECKOUT=<checkout>] $0 [mini own main v2 ...]" >&2; exit 2; }
[ -n "${POLESTARPLUS_JSREF:-}" ] || usage
cd "$(dirname "$0")/../../../.."
OUT=$POLESTARPLUS_JSREF/guide
mkdir -p "$OUT"
BIN="rust/target/release/forge guide"
declare -A SRC=([mini]=rust/crates/forge-guide/tests/fixtures/mini [own]=guides [main]=$OUT/main-guides [v2]=$POLESTARPLUS_JSREF/repaired)
case " ${*:-mini own main v2} " in
*" main "*)
	if [ ! -d "$OUT/main-guides" ]; then
		[ -n "${POLESTARPLUS_CHECKOUT:-}" ] || usage
		cp -r "$POLESTARPLUS_CHECKOUT/guides" "$OUT/main-guides"
	fi
	;;
esac
(cd rust && cargo build --release -q -p forge) || exit 2
status=0
for name in "${@:-mini own main v2}"; do
	for n in $name; do
		src=${SRC[$n]}
		ref=$OUT/ref-$n
		if [ ! -d "$ref" ] || [ "${REF:-0}" = 1 ]; then node rust/crates/forge-guide/tests/js-ref.js "$src" "$ref" || exit 2; fi
		rs=$OUT/rs-$n
		rm -rf "$rs"
		start=$(date +%s.%N)
		$BIN compile --guides "$src" --out "$rs/pack" --force --format json --time > "$rs.json" 2> "$rs.err"
		mkdir -p "$rs" && mv "$rs.json" "$rs/diagnostics.json"
		end=$(date +%s.%N)
		echo "== $n: rust $(grep '^time' "$rs.err")"
		if diff -rq "$ref" "$rs" > "$rs.diff"; then echo "   identical"; else status=1; sed 's/^/   /' "$rs.diff"; fi
	done
done
exit $status
