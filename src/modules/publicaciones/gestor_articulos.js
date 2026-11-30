/**
 * Gestor de artículos del Portal de Investigación UNMSM.
 * Base sobre la que convergen las historias US-11 (Scopus) y US-12 (WoS).
 */
class GestorArticulos {
    calcularImpacto(articulo) {
        const citas = articulo.citas || 0;
        return { titulo: articulo.titulo, impacto: citas, fuente: 'Base' };
    }
}

module.exports = GestorArticulos;
