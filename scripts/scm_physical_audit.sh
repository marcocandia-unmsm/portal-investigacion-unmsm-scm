#!/usr/bin/env bash
# Auditoría física ágil del Portal de Investigación UNMSM.
# Genera la Lista de Materiales (BOM) con inventario criptográfico SHA-256.
set -e

mkdir -p dist evidence

echo "=================================================="
echo " AUDITORIA FISICA SCM - PORTAL INVESTIGACION UNMSM"
echo " Fecha: $(date -u +'%Y-%m-%dT%H:%M:%SZ') | Version: v1.0.0-rc1"
echo " Commit SHA: $(git rev-parse HEAD)"
echo "=================================================="

echo "[1/4] Verificando presencia de configuracion base (.env.example)..."
test -f .env.example && echo "OK: .env.example presente."

echo "[2/4] Verificando esquemas y migraciones de BD..."
test -d migrations/ && echo "OK: Directorio migrations presente."

echo "[3/4] Verificando documentacion arquitectonica institucional..."
test -f README.md && echo "OK: Documentacion base presente."

echo "[4/4] Generando inventario criptografico de artefactos (BOM)..."
git ls-tree -r HEAD | sha256sum > dist/BOM_MANIFEST_v1.0.0.sha256
cp dist/BOM_MANIFEST_v1.0.0.sha256 evidence/BOM_MANIFEST_v1.0.0.sha256
echo "BOM generado exitosamente en dist/BOM_MANIFEST_v1.0.0.sha256"
echo "Copia auditada en evidence/BOM_MANIFEST_v1.0.0.sha256"
