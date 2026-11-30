# Reporte del Tracker — Sprint US-07

Rol asumido por un integrante de la pareja. Equivalencia conceptual (Bendix & Ekman, Sección 4): el Planning Game es Change Control; la historia US-07 es la Solicitud de Cambio (CR); la estimación es el análisis de impacto; la selección del cliente sustituye al CCB; las pruebas de aceptación automatizadas cierran el cambio.

## Solicitud de cambio

**US-07:** «Como Investigador Principal de la UNMSM, deseo poder registrar una nueva línea de investigación con su respectivo código RENACYT, para que mis publicaciones sean indexadas correctamente en el Portal Institucional.»

### Criterios de aceptación y verificación

| # | Criterio | Evidencia | Estado |
|---|---|---|---|
| 1 | Código RENACYT validado con regex alfanumérica | `tests/unit/test_linea_investigacion.test.js`, `src/modules/investigacion/services.js` | VERIFICADO |
| 2 | Persistencia asociada a la facultad (FISI) | `migrations/001_crear_lineas_investigacion.sql`, prueba unitaria y de aceptación | VERIFICADO |
| 3 | Pruebas unitarias y de aceptación automatizadas | `evidence/tdd_green.txt`, `evidence/reports/acceptance_audit.xml` | VERIFICADO (3/3 unitarias, 3/3 aceptación) |

## Trazabilidad de commits del sprint

Ejecución del auditor automatizado (`scripts/check_traceability.sh`), salida completa en `evidence/traceability_check.txt`:

```
OK | 7235a82 | chore(scm): estandarizar identificacion de CIs y exclusion de artefactos volatiles [US-07]
OK | 9f376dc | test(investigacion): agregar casos de prueba para validacion RENACYT [US-07]
OK | 96ac79e | feat(investigacion): implementar servicio de registro con validacion [US-07]
OK | 7551d35 | test(acceptance): automatizar pruebas de aceptacion de US-07 [US-07]

Total commits auditados: 4
Commits conformes: 4
Commits no conformes: 0
```

Consultas de verificación:

```bash
git log --grep="US-07" --stat          # evidence/traceabilidad_us07.txt
bash scripts/check_traceability.sh     # evidence/traceability_check.txt
```

## Conclusión del Tracker

El 100 % de los commits del sprint sigue Conventional Commits y referencia unívocamente la historia US-07. El commit de pruebas (`9f376dc`) precede al de implementación (`96ac79e`), cumpliendo el bucle Red→Green de TDD. No se detectaron commits huérfanos ni cambios sin prueba asociada.
