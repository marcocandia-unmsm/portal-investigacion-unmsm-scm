/**
 * Gestor de artículos del Portal de Investigación UNMSM.
 * Resolución acordada de la colisión US-11 (Scopus) vs US-12 (WoS):
 * se conservan AMBAS métricas en un único resultado, evitando la doble mantención.
 */
class GestorArticulos {
    calcularImpacto(articulo) {
        const citas = articulo.citas || 0;
        const impactoScopus = Math.min(100, Math.round(citas / 5));
        const cuartilWos = citas >= 50 ? 'Q1' : citas >= 20 ? 'Q2' : citas >= 5 ? 'Q3' : 'Q4';

        return {
            titulo: articulo.titulo,
            impacto: impactoScopus,
            impactoScopus,
            cuartilWos,
            fuente: 'Scopus+WoS',
            fuentes: ['Scopus', 'WoS']
        };
    }
}

module.exports = GestorArticulos;
