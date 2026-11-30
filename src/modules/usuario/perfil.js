/**
 * Perfil del investigador principal del Portal UNMSM.
 * Será renombrado a src/modules/investigador_principal/investigador.js
 * mediante Namespace Versioning en la Práctica 3.
 */
class PerfilInvestigador {
    constructor(nombre, facultad) {
        this.nombre = nombre;
        this.facultad = facultad;
    }

    obtenerResumen() {
        return {
            nombre: this.nombre,
            facultad: this.facultad,
            rol: 'Investigador Principal'
        };
    }
}

module.exports = PerfilInvestigador;
