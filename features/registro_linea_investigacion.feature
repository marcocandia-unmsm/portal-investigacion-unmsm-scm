Feature: Registro de linea de investigacion (US-07)
  Como Investigador Principal de la UNMSM
  Quiero registrar una nueva linea de investigacion con su codigo RENACYT
  Para que mis publicaciones sean indexadas correctamente en el Portal Institucional

  Scenario: Registro valido con codigo RENACYT en la facultad FISI
    Given el investigador principal esta en el modulo de registro
    When registra la linea "Inteligencia Artificial Aplicada" con codigo RENACYT "RENACYT2026" en la facultad "FISI"
    Then la linea se persiste en la facultad "FISI"
    And el mensaje del portal es "Linea de investigacion registrada correctamente"

  Scenario: Rechazo de codigo RENACYT invalido
    Given el investigador principal esta en el modulo de registro
    When registra la linea "Linea invalida" con codigo RENACYT "RENA_123" en la facultad "FISI"
    Then el portal muestra el error "RENACYT_INVALIDO"
