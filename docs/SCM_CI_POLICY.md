# Política de Identificación de Configuración (CI) — Portal UNMSM

Basado en Bendix & Ekman, Capítulo VII (Section 2: SCM Dimensions).

| Categoría | Artefactos del Portal | Tratamiento SCM |
|---|---|---|
| Ítems de configuración oficiales | `src/`, `tests/`, `features/`, `scripts/`, `migrations/`, `package.json`, `package-lock.json` | Versionado obligatorio en Git, cambios revisados y trazados a una historia de usuario. |
| Configuración compartida | `.env.example`, `docs/` | Versionada como plantilla pública; cualquiera puede replicar el entorno. |
| Artefactos privados/volátiles | `.env`, `node_modules/`, `dist/` (salvo el BOM firmado), `reports/`, `__pycache__/`, `.vscode/`, `.idea/`, bases de datos locales | Excluidos en `.gitignore`; prohibida su subida al repositorio compartido. |

## Reglas operativas

1. Todo commit usa Conventional Commits y referencia una historia (`[US-07]`, `[US-11]`, `[US-12]`).
2. El código de pruebas se versiona en el mismo commit o antes que la implementación (TDD).
3. Ningún commitsube credenciales reales: solo `.env.example`.
4. El único artefacto de `dist/` permitido es `BOM_MANIFEST_v1.0.0.sha256`, evidencia de la auditoría física.
5. Si un archivo volátil fue rastreado por error: `git rm -r --cached <archivo>` y se documenta en el informe.
