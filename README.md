# Portal de Investigación UNMSM — Laboratorio SCM Ágil

Implementación práctica del **Capítulo VII: Software Configuration Management in Agile Development** de Lars Bendix & Torbjörn Ekman, sobre el repositorio base oficial `fisi-upg-agil/portal-investigacion-unmsm-base`.

**Fork de entrega:** https://github.com/marcocandia-unmsm/portal-investigacion-unmsm-scm

## Objetivo

Aplicar las dos dimensiones del SCM (desarrollo y operaciones), la trazabilidad del Planning Game, el soporte al bucle de pareja (TDD + refactoring + namespace versioning), el modelo de integración en dos fases de Wayne Babich y las auditorías de release (funcional + física / BOM).

## Estructura principal

```
src/
  controllers/            Controladores base del boilerplate (validación RENIEC)
  gateway/                Gateway simulado de RENIEC
  modules/
    investigacion/        Servicio de registro de líneas (US-07)
    investigador_principal/ Módulo renombrado con namespace versioning
    publicaciones/        Cálculo de impacto Scopus/WoS (US-11 / US-12)
tests/
  unit/                   Pruebas unitarias (node:test)
  acceptance/             Suite de aceptación para la auditoría funcional
features/                 Especificaciones Gherkin (Cucumber)
scripts/                  Auditoría física, BOM y runner de auditoría funcional
evidence/                 Evidencias versionadas (logs y reportes de auditoría)
docs/                     Política SCM, reporte del Tracker e informe técnico
migrations/               Esquema de persistencia por facultad
```

## Comandos

```bash
npm install
npm run test:unit          # Pruebas unitarias
npm run test:acceptance    # Auditoría funcional (genera JUnit XML)
npm run test:cucumber      # Especificaciones Gherkin
npm run audit:physical     # Auditoría física + generación del BOM (Git Bash)
```

> En Windows, `audit:physical` usa Git Bash (`C:\Program Files\Git\bin\bash.exe`).

## Evidencias

- `docs/INFORME_TECNICO.md`: informe final con logs, auditorías y cuestionario de reflexión.
- `docs/TRACKER_REPORT.md`: trazabilidad de commits del sprint.
- `evidence/`: logs de TDD, namespace versioning, conflicto, quality gate y auditorías.
- Tag anotado `v1.0.0`: release oficial tras aprobar ambas auditorías.
