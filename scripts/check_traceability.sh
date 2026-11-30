#!/usr/bin/env bash
# Auditoría del rol Tracker: todo commit del sprint debe ser Conventional Commit
# y debe referenciar una historia de usuario (Planning Game = Change Control).
set -e

BASE="${1:-7915ceb}"
fallos=0
total=0

echo "=== AUDITORIA DE TRAZABILIDAD (Tracker) ==="
echo "Rango auditado: $BASE..HEAD"
echo

for commit in $(git rev-list --reverse "$BASE..HEAD"); do
    asunto=$(git log -1 --format=%s "$commit")
    total=$((total + 1))
    estado="OK"

    convencion='^(feat|fix|test|refactor|chore|docs|merge)(\([^)]+\))?: '
    historia='\[US-[0-9]+\]'
    if ! [[ "$asunto" =~ $convencion ]]; then
        estado="FALLO: no es Conventional Commit"
    elif ! [[ "$asunto" =~ $historia ]]; then
        estado="FALLO: sin referencia de historia [US-xx]"
    fi

    if [[ "$estado" != "OK" ]]; then
        fallos=$((fallos + 1))
    fi

    echo "$estado | ${commit:0:7} | $asunto"
done

echo
echo "Total commits auditados: $total"
echo "Commits conformes: $((total - fallos))"
echo "Commits no conformes: $fallos"

if [[ "$fallos" -gt 0 ]]; then
    exit 1
fi
