const test = require('node:test');
const assert = require('node:assert/strict');

const GestorArticulos = require('../../src/modules/publicaciones/gestor_articulos');

test('US-12: conserva el cuartil Web of Science tras la integracion', () => {
    const gestor = new GestorArticulos();
    const resultado = gestor.calcularImpacto({ titulo: 'Articulo WoS', citas: 10 });

    assert.equal(resultado.cuartilWos, 'Q3');
    assert.ok(resultado.fuentes.includes('WoS'));
    assert.ok(resultado.fuentes.includes('Scopus'));
});
