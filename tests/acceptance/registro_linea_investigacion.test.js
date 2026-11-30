const test = require('node:test');
const assert = require('node:assert/strict');

const { LineaInvestigacionService } = require('../../src/modules/investigacion/services');

class RepositorioMemoria {
    constructor() {
        this.lineas = new Map();
    }

    guardar(linea, facultad) {
        if (!this.lineas.has(facultad)) {
            this.lineas.set(facultad, []);
        }
        this.lineas.get(facultad).push(linea);
    }

    obtenerPorFacultad(facultad) {
        return this.lineas.get(facultad) || [];
    }
}

// Auditoría funcional automatizada de la US-07 (criterios de aceptación).
test('ACEPTACION US-07: registro valido con codigo RENACYT se persiste en FISI', () => {
    const repositorio = new RepositorioMemoria();
    const servicio = new LineaInvestigacionService(repositorio);

    const linea = servicio.registrar({
        titulo: 'Inteligencia Artificial Aplicada',
        codigoRenacyt: 'RENACYT2026',
        facultad: 'FISI'
    });

    assert.equal(linea.codigoRenacyt, 'RENACYT2026');
    assert.equal(repositorio.obtenerPorFacultad('FISI')[0].titulo, 'Inteligencia Artificial Aplicada');
    assert.equal(linea.investigadorPrincipal.rol, 'Investigador Principal');
});

test('ACEPTACION US-07: codigo RENACYT invalido es rechazado', () => {
    const servicio = new LineaInvestigacionService(new RepositorioMemoria());

    assert.throws(
        () => servicio.registrar({ titulo: 'Linea invalida', codigoRenacyt: 'RENA_123', facultad: 'FISI' }),
        /RENACYT_INVALIDO/
    );
});

test('ACEPTACION US-07: la linea queda asociada a la facultad indicada', () => {
    const repositorio = new RepositorioMemoria();
    const servicio = new LineaInvestigacionService(repositorio);

    servicio.registrar({ titulo: 'Bioinformatica', codigoRenacyt: 'BIOINFO26', facultad: 'FISI' });

    assert.equal(repositorio.obtenerPorFacultad('FISI').length, 1);
    assert.equal(repositorio.obtenerPorFacultad('UNMSM').length, 0);
});
