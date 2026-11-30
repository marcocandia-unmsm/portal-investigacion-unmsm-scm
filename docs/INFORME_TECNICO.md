# Informe Técnico — Laboratorio de Gestión de Configuración de Software Ágil

**Asignatura:** Calidad y Gobierno en el Desarrollo Ágil de Software — Posgrado FISI UNMSM
**Fundamento:** Capítulo VII — *Software Configuration Management in Agile Development* (Lars Bendix & Torbjörn Ekman)
**Plantilla base:** https://github.com/fisi-upg-agil/portal-investigacion-unmsm-base.git
**Fork de entrega:** https://github.com/marcocandia-unmsm/portal-investigacion-unmsm-scm
**Release candidata:** `v1.0.0-rc1` → tag anotado `v1.0.0`
**Commit del tag:** `3de9886` · **Commit final de `main`:** `4ac62e6`

---

## 1. Práctica 1 — Identificación de configuración y espacios privados

Se clonó la línea base (`git log --oneline --decorate -n 5`, 3 commits iniciales) y se auditó la matriz de artefactos según la Sección 2 del capítulo.

| Categoría | Artefactos | Acción aplicada |
|---|---|---|
| CIs oficiales | `src/`, `tests/`, `features/`, `scripts/`, `migrations/`, `package.json` | Versionados y protegidos por trazabilidad |
| Configuración compartida | `.env.example`, `docs/` | Plantilla pública versionada |
| Volátiles/privados | `.env`, `node_modules/`, `dist/*`, `reports/`, `.vscode/`, `.idea/`, `__pycache__/` | Excluidos en `.gitignore` |

Excepción controlada: `dist/BOM_MANIFEST_v1.0.0.sha256` se re-incluye (`!dist/...`) por ser evidencia de auditoría, no un binario de build.

**Verificación:** `git check-ignore -v .env node_modules/x/index.js dist/bundle.js reports/acceptance_audit.xml` confirmó las exclusiones, y `git status --short` tras cada commit mostró únicamente los CIs oficiales y las evidencias auditadas.
**Commit:** `7235a82 chore(scm): estandarizar identificacion de CIs y exclusion de artefactos volatiles [US-07]`
**Política:** `docs/SCM_CI_POLICY.md`

## 2. Práctica 2 — Planning Game como control de cambios (US-07)

Equivalencia aplicada: historia = CR, estimación = análisis de impacto, selección = CCB, pruebas de aceptación = cierre técnico.

1. Red: `9f376dc test(investigacion): agregar casos de prueba para validacion RENACYT [US-07]` — `npm test` falla por módulo ausente (`evidence/tdd_red.txt`).
2. Green: `96ac79e feat(investigacion): implementar servicio de registro con validacion [US-07]` — 3/3 pruebas en verde (`evidence/tdd_green.txt`).
3. Aceptación: `7551d35 test(acceptance): ... [US-07]` — 3/3 casos JUnit (`evidence/reports/acceptance_audit.xml`) y 4 escenarios Cucumber/19 pasos (`evidence/cucumber_first_run.txt`).
4. Tracker: `docs/TRACKER_REPORT.md`; auditoría `scripts/check_traceability.sh` → 18/18 commits conformes (`evidence/traceability_check_final.txt`).
5. Integración: `bb218e5 merge(scm): integrar registro US-07 a la linea de integracion [US-07]`.

## 3. Práctica 3 — Bucle de pareja: refactoring y Namespace Versioning

* Historial previo: `git log --oneline -- src/modules/usuario/perfil.js` → `96ac79e` (`evidence/namespace_historial_antes.txt`).
* Renombrado con `git mv src/modules/usuario/perfil.js src/modules/investigador_principal/investigador.js`; Git detectó `rename ... (60 %)` (`evidence/namespace_git_status.txt`, `evidence/namespace_commit_summary.txt`).
* Commit: `a26c1a7 refactor(arquitectura): renombrar modulo usuario a investigador_principal [US-07]`.
* Auditoría cruzada: `git log --oneline --follow -- src/modules/investigador_principal/investigador.js` conserva `a26c1a7` **y** `96ac79e` (`evidence/namespace_follow.txt`).
* Reversibilidad (principio de Babich): se inyectó código defectuoso, las pruebas fallaron con `TypeError: InvestigadorPrincipal is not a constructor` (`evidence/refactor_tests_rojos.txt`), se aplicó `git restore` tras revisar `git diff` (`evidence/reversibilidad_diff.txt`) y la suite volvió a verde sin depurar (`evidence/reversibilidad_tests_verdes.txt`).

## 4. Práctica 4 — Integración en dos fases (modelo de Babich)

Dos ramas modificaron concurrentemente `src/modules/publicaciones/gestor_articulos.js`:

* Pareja A: `1611974 feat(publicaciones): calcular percentil de impacto Scopus [US-11][US-07]` → push y merge a `main` (`9038cfa`).
* Pareja B: `454d2e6 feat(publicaciones): anadir soporte para cuartiles Web of Science [US-12][US-07]`.

**Fase 1 — Integración de descarga:** `git fetch origin` + `git merge origin/feat/impacto-scopus` produjo `CONFLICT (content)` (`evidence/conflicto_integracion_descarga.txt`, marcadores en `evidence/conflicto_marcadores.txt`). La colisión se resolvió en el espacio privado combinando ambas métricas de mutuo acuerdo.

**Puerta de calidad local:** `npm run test:unit` → 5/5 en verde **antes** del push (`evidence/quality_gate.txt`).

**Fase 2 — Integración de subida:** `fad54d9 merge: resolver conflicto integrando Scopus y WoS limpiamente [US-11][US-12][US-07]`, push atómico y merge limpio a `main` (`43e6e63`). Línea de integración 100 % verde (`evidence/linea_integracion_verde.txt`). No se usó `--force`.

## 5. Práctica 5 — Release, auditorías y BOM

* Línea aislada: `git checkout -b release/v1.0.0` desde `main` actualizado.
* **Auditoría funcional:** `npm run test:acceptance` genera JUnit en `reports/acceptance_audit.xml` y copia auditada en `evidence/reports/acceptance_audit.xml`. Resultado: **3/3 APROBADA** (`evidence/functional_audit_summary.txt`).
* **Auditoría física:** `scripts/scm_physical_audit.sh` verificó `.env.example`, `migrations/`, `README.md` y generó el BOM con `git ls-tree -r HEAD | sha256sum` (`evidence/physical_audit.txt`).
  * SHA-256 del árbol de la release: `b6ccfd94324465fb5c95ae07901a08deb84707ea2447a3d1a11ec082d4a19688`
  * Copias: `dist/BOM_MANIFEST_v1.0.0.sha256` y `evidence/BOM_MANIFEST_v1.0.0.sha256`.
* Commit de evidencias: `3de9886 chore(release): registrar auditorias funcional y fisica con BOM SHA-256 [US-07]`.
* **Congelamiento:** `git tag -a v1.0.0 -m "Release Oficial v1.0.0 - Portal de Investigacion UNMSM (Auditorias Funcional y Fisica aprobadas)"`, tag pusheado al fork.
* **Sincronización:** `4ac62e6 chore(release): sincronizar finalizacion de release v1.0.0 [US-07]` (merge `--no-ff` de vuelta a `main`).

## 6. Cuestionario de reflexión crítica

### 1. Justificación de Babich sobre la integración frecuente

Babich modela el coste de integración como una función creciente del tiempo de divergencia: dos líneas que se separan acumulan cambios que interactúan entre sí de forma combinatoria (si cada rama introduce *n* y *m* cambios, el número de interacciones a reconciliar crece del orden de *n·m*, no de *n+m*), además de la pérdida de contexto mental del autor y de la doble mantención del mismo componente. En la Práctica 4, el modelo en dos fases mitigó el fenómeno porque la **integración de descarga** se ejecutó en el espacio privado de la Pareja B, donde el conflicto se resolvió con el contexto mental aún activo y validado con la suite completa; después, la **integración de subida** fue trivial y atómica (`git push` sin force). Así la divergencia se consumió antes de contaminar la línea compartida y se eliminó la doble mantención al unificar Scopus y WoS en una sola implementación.

### 2. Traspaso de rigor entre espacios

Bendix y Ekman admiten una inconsistencia temporal en el bucle local porque el espacio de trabajo es **privado**, el alcance de la compilación es pequeño y la reversibilidad es inmediata (`git restore`, derivación barata): transar consistencia por velocidad acelera el feedback de TDD y el refactoring, y ningún otro desarrollador observa ese estado intermedio. En la integración de subida esa concesión es inaceptable: el código pasa a la línea común, donde una prueba roja se propaga a todo el equipo, rompe la base y multiplica el coste de Babich. Por eso la puerta de calidad local es obligatoria y previa al push: el rigorous se traslada del individuo al equipo exactamente en el punto de publicación.

### 3. Auditorías en entornos ágiles frente a tradicionales

Los estándares clásicos (IEEE 828, CMMI) conciben las auditorías como eventos documentales periódicos: un inspector independiente revisa registros, planes y listas de materiales antes de autorizar el release, lo que añade bureaucracia y retrasa entregas frecuentes. En la Práctica 5, la auditoría funcional no la ejecuta una persona leyendo documentos, sino la suite de aceptación automatizada sobre la línea de release, con evidencia JUnit; la auditoría física la ejecuta un script que verifica la presencia de artefactos y genera un BOM criptográfico SHA-256 directamente desde el árbol de Git. Ambas son rápidas, repetibles y generan su propia evidencia, y al ejecutarse en una línea de release separada no frenan el flujo diario de integración.

### 4. El mito del «operador de build»

El rol aislado de responsable de builds surge del modelo de integración tardía: un especialista central compila, etiqueta y publica, convirtiéndose en cuello de botella y ocultando el conocimiento del sistema al resto. El capítulo propone disolverlo: con integración continua, los propios desarrolladores ejecutan compilaciones y pruebas en sus espacios privados y publican mediante puertas de calidad automatizadas. El especialista de SCM adopta un rol pedagógico y arquitectónico: diseña la política de CIs, las ramas y líneas de release, la trazabilidad y las auditorías automatizadas, y habilita al equipo para que la calidad sea responsabilidad de todos en lugar de ser un checkpoint burocrático.

## 7. Conclusión

La agilidad sin SCM degenera en caos; el SCM sin agilidad degenera en parálisis burocrática. El laboratorio demostró que el SCM moderno no es un policía de procesos, sino la plataforma de ingeniería que hace sustentables la velocidad, el refactoring y la calidad continua: 18 commits fueron auditados con trazabilidad completa, la divergencia concurrente se resolvió sin destruir trabajo ajeno y la release `v1.0.0` se congeló con auditorías funcional y física aprobadas.

---

### Evidencias versionadas

`evidence/tdd_red.txt`, `tdd_green.txt`, `cucumber_first_run.txt`, `acceptance_first_run.txt`, `traceabilidad_us07.txt`, `traceability_check.txt`, `traceability_check_final.txt`, `namespace_*.txt`, `refactor_tests_*.txt`, `reversibilidad_*.txt`, `scopus_tests.txt`, `wos_tests_antes_integracion.txt`, `conflicto_*.txt`, `quality_gate.txt`, `linea_integracion_verde.txt`, `functional_audit_*.txt`, `physical_audit.txt`, `BOM_MANIFEST_v1.0.0.sha256`, `reports/acceptance_audit.xml`, `git_log_final.txt`.
