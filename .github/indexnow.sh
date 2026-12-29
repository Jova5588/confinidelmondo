#!/usr/bin/env bash
# Uso: PRIMA=<sha> DOPO=<sha> CHIAVE=<chiave> [PROVA=1] bash .github/indexnow.sh
set -euo pipefail
SITO="confinidelmondo.it"
git cat-file -e "${PRIMA}^{commit}" 2>/dev/null || PRIMA="${DOPO}^"
cambiati=$(git diff --name-only --diff-filter=AMR "$PRIMA" "$DOPO")
{
  grep -E '(^|/)index\.html$' <<<"$cambiati" | sed -E "s#index\.html\$##; s#^#https://$SITO/#" || true
  # Se cambia l'elenco, manda anche tutti gli indirizzi che contiene
  if grep -qx '.github/indexnow-elenco.txt' <<<"$cambiati"; then cat .github/indexnow-elenco.txt; fi
} | sort -u > /tmp/url.txt
n=$(grep -c . /tmp/url.txt || true)
echo "Pagine da segnalare: $n"; cat /tmp/url.txt
[ "$n" -gt 0 ] || exit 0
jq -Rn --arg h "$SITO" --arg k "$CHIAVE" '{host:$h,key:$k,urlList:[inputs|select(length>0)]}' /tmp/url.txt > /tmp/corpo.json
if [ -n "${PROVA:-}" ]; then cat /tmp/corpo.json; exit 0; fi
# Aspetta che GitHub Pages abbia pubblicato
sleep 150
for i in $(seq 1 20); do
  [ "$(curl -s "https://$SITO/$CHIAVE.txt" || true)" = "$CHIAVE" ] && break
  sleep 15
done
codice=$(curl -s -o /tmp/risposta.txt -w '%{http_code}' -X POST https://api.indexnow.org/indexnow \
  -H 'Content-Type: application/json; charset=utf-8' --data @/tmp/corpo.json)
echo "Risposta IndexNow: $codice"; cat /tmp/risposta.txt || true
[ "$codice" = 200 ] || [ "$codice" = 202 ]
