Feature: Consulta de Usuários na API
  Scenario: Buscar um usuário existente
    When envio uma requisição GET para "/users/1"
    Then devo receber o status code 200
    And a resposta deve conter o nome "Leanne Graham"