-- US-07: persistencia de líneas de investigación por facultad
CREATE TABLE IF NOT EXISTS lineas_investigacion (
    id            VARCHAR(64) PRIMARY KEY,
    titulo        VARCHAR(255) NOT NULL,
    codigo_renacyt VARCHAR(20) NOT NULL UNIQUE,
    facultad      VARCHAR(32) NOT NULL,
    creado_en     TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX IF NOT EXISTS idx_lineas_facultad
    ON lineas_investigacion(facultad);
