const test = require('node:test');
const assert = require('node:assert/strict');

const GestorArticulos = require('../../src/modules/publicaciones/gestor_articulos');

test('US-12: anade soporte para cuartiles Web of Science', () => {
    const gestor = new GestorArticulos();
    const resultado = gestor.calcularImpacto({ titulo: 'Articulo WoS', citas: 10 });

    assert.equal(resultado.cuartilWos, 'Q3');
    assert.equal(resultado.impacto, 10);
});
