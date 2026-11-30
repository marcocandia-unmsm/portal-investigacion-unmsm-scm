const InvestigadorPrincipal = require('../investigador_principal/investigador');

// Criterio de aceptación 1 (US-07): código RENACYT alfanumérico estándar.
const RENACYT_REGEX = /^[A-Z0-9]{6,20}$/;

class LineaInvestigacionService {
    constructor(repositorio) {
        if (!repositorio || typeof repositorio.guardar !== 'function') {
            throw new Error('REPOSITORIO_INVALIDO');
        }
        this.repositorio = repositorio;
    }

    registrar({ titulo, codigoRenacyt, facultad = 'FISI' }) {
        if (typeof codigoRenacyt !== 'string' || !RENACYT_REGEX.test(codigoRenacyt)) {
            throw new Error('RENACYT_INVALIDO: el codigo debe ser alfanumerico (6 a 20 caracteres)');
        }

        const investigador = new InvestigadorPrincipal('Investigador Principal', facultad);
        const linea = {
            id: `LIN-${Date.now()}-${codigoRenacyt}`,
            titulo,
            codigoRenacyt,
            facultad,
            investigadorPrincipal: investigador.obtenerResumen()
        };

        // Criterio de aceptación 2 (US-07): persistencia asociada a la facultad.
        this.repositorio.guardar(linea, facultad);
        return linea;
    }
}

module.exports = { LineaInvestigacionService, RENACYT_REGEX };
