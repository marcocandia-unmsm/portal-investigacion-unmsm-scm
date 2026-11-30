const test = require('node:test');
const assert = require('node:assert/strict');

const GestorArticulos = require('../../src/modules/publicaciones/gestor_articulos');

test('US-07: el gestor de articulos calcula impacto base', () => {
    const gestor = new GestorArticulos();
    const resultado = gestor.calcularImpacto({ titulo: 'Articulo base', citas: 10 });

    assert.equal(resultado.impacto, 10);
    assert.equal(resultado.fuente, 'Base');
});
