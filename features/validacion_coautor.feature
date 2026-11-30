Feature: Validacion de coautores mediante RENIEC
  Como docente investigador
  Quiero validar el DNI de un coautor contra el registro nacional
  Para garantizar la trazabilidad de la publicacion

  Scenario: El DNI no existe en el registro nacional
    Given the professor is on the registration system
    And they have entered the National ID "00000000" in the co-authors section
    When the system requests validation from the RENIEC external API
    Then the portal must display the error message "The entered ID does not exist in the national registry"
    And the "Save" button must remain disabled
    And the article status must be updated to "Rejected"

  Scenario: El servicio externo RENIEC no esta disponible
    Given the professor is on the registration system
    And they have entered the National ID "12345678" in the co-authors section
    And the RENIEC external service is currently down
    When the system requests validation from the RENIEC external API
    Then the portal must display the warning message "Validation service temporarily unavailable"
    And the article status must be updated to "Draft Pending Validation"
