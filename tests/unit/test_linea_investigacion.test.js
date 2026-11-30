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

test('US-07: acepta un codigo RENACYT alfanumerico estandar', () => {
    const repositorio = new RepositorioMemoria();
    const servicio = new LineaInvestigacionService(repositorio);

    const linea = servicio.registrar({
        titulo: 'Inteligencia Artificial Aplicada',
        codigoRenacyt: 'RENACYT2026',
        facultad: 'FISI'
    });

    assert.equal(linea.codigoRenacyt, 'RENACYT2026');
    assert.equal(linea.facultad, 'FISI');
});

test('US-07: rechaza codigo RENACYT con caracteres no alfanumericos', () => {
    const servicio = new LineaInvestigacionService(new RepositorioMemoria());

    assert.throws(
        () => servicio.registrar({ titulo: 'Linea invalida', codigoRenacyt: 'RENA_123', facultad: 'FISI' }),
        /RENACYT_INVALIDO/
    );
});

test('US-07: persiste la linea en la facultad correspondiente', () => {
    const repositorio = new RepositorioMemoria();
    const servicio = new LineaInvestigacionService(repositorio);

    servicio.registrar({ titulo: 'Ciberseguridad', codigoRenacyt: 'CYBER2026', facultad: 'FISI' });
    servicio.registrar({ titulo: 'Bioinformatica', codigoRenacyt: 'BIOINFO26', facultad: 'UNMSM' });

    assert.equal(repositorio.obtenerPorFacultad('FISI').length, 1);
    assert.equal(repositorio.obtenerPorFacultad('FISI')[0].titulo, 'Ciberseguridad');
    assert.equal(repositorio.obtenerPorFacultad('UNMSM').length, 1);
});
