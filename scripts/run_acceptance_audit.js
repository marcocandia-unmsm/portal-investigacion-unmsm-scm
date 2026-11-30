/**
 * Ejecuta la suite de aceptación y genera el reporte JUnit de la auditoría funcional.
 * Equivalente ágil a: pytest tests/acceptance/ --junitxml=reports/acceptance_audit.xml
 */
const fs = require('node:fs');
const path = require('node:path');
const { spawnSync } = require('node:child_process');

const raiz = path.resolve(__dirname, '..');
const directorioReportes = path.join(raiz, 'reports');
const directorioEvidencia = path.join(raiz, 'evidence', 'reports');
const reporte = path.join(directorioReportes, 'acceptance_audit.xml');

fs.mkdirSync(directorioReportes, { recursive: true });
fs.mkdirSync(directorioEvidencia, { recursive: true });

const resultado = spawnSync(
    process.execPath,
    [
        '--test',
        '--test-reporter=junit',
        `--test-reporter-destination=${reporte}`,
        'tests/acceptance/**/*.test.js'
    ],
    { cwd: raiz, stdio: 'inherit' }
);

if (fs.existsSync(reporte)) {
    fs.copyFileSync(reporte, path.join(directorioEvidencia, 'acceptance_audit.xml'));
}

process.exit(resultado.status === null ? 1 : resultado.status);
