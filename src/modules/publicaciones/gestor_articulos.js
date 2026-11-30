/**
 * Gestor de artículos del Portal de Investigación UNMSM.
 * Base sobre la que convergen las historias US-11 (Scopus) y US-12 (WoS).
 */
class GestorArticulos {
    calcularImpacto(articulo) {
        const citas = articulo.citas || 0;
        const percentil = Math.min(100, Math.round(citas / 5));
        return { titulo: articulo.titulo, impacto: percentil, fuente: 'Scopus' };
    }
}

module.exports = GestorArticulos;
