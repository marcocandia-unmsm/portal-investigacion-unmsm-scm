const test = require('node:test');
const assert = require('node:assert/strict');

const GestorArticulos = require('../../src/modules/publicaciones/gestor_articulos');

test('US-11: calcula el percentil de impacto Scopus tras la integracion', () => {
    const gestor = new GestorArticulos();
    const resultado = gestor.calcularImpacto({ titulo: 'Articulo Scopus', citas: 10 });

    assert.equal(resultado.impacto, 2);
    assert.equal(resultado.impactoScopus, 2);
    assert.equal(resultado.fuente, 'Scopus+WoS');
});
