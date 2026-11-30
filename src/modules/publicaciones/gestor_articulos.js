/**
 * Gestor de artículos del Portal de Investigación UNMSM.
 * Base sobre la que convergen las historias US-11 (Scopus) y US-12 (WoS).
 */
class GestorArticulos {
    calcularImpacto(articulo) {
        const citas = articulo.citas || 0;
        const cuartil = citas >= 50 ? 'Q1' : citas >= 20 ? 'Q2' : citas >= 5 ? 'Q3' : 'Q4';
        return { titulo: articulo.titulo, impacto: citas, cuartilWos: cuartil, fuente: 'Base' };
    }
}

module.exports = GestorArticulos;
