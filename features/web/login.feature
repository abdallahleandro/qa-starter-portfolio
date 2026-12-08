Feature: Login no SauceDemo
  Scenario: Login com credenciais válidas
    Given que estou na página de login
    When informo o usuário "standard_user" e a senha "secret_sauce"
    And clico em login
    Then devo ver a página de produtos