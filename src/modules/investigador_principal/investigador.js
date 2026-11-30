/**
 * Perfil del investigador principal del Portal UNMSM.
 * Namespace Versioning: antes src/modules/usuario/perfil.js (PerfilInvestigador).
 * El historial se conserva con git mv y se audita con git log --follow.
 */
class InvestigadorPrincipal {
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

module.exports = InvestigadorPrincipal;
