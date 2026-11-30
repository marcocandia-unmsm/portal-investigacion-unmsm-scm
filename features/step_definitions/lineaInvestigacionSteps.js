const { Given, When, Then } = require('@cucumber/cucumber');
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

let repositorio;
let servicio;
let lineaRegistrada;
let mensaje;
let error;

Given('el investigador principal esta en el modulo de registro', function () {
    repositorio = new RepositorioMemoria();
    servicio = new LineaInvestigacionService(repositorio);
    lineaRegistrada = undefined;
    mensaje = undefined;
    error = undefined;
});

When(
    'registra la linea {string} con codigo RENACYT {string} en la facultad {string}',
    function (titulo, codigoRenacyt, facultad) {
        try {
            lineaRegistrada = servicio.registrar({ titulo, codigoRenacyt, facultad });
            mensaje = 'Linea de investigacion registrada correctamente';
        } catch (err) {
            error = err.message;
        }
    }
);

Then('la linea se persiste en la facultad {string}', function (facultad) {
    assert.equal(error, undefined);
    assert.equal(repositorio.obtenerPorFacultad(facultad).length, 1);
    assert.equal(lineaRegistrada.facultad, facultad);
});

Then('el mensaje del portal es {string}', function (mensajeEsperado) {
    assert.equal(mensaje, mensajeEsperado);
});

Then('el portal muestra el error {string}', function (errorEsperado) {
    assert.match(error, new RegExp(errorEsperado));
});
