Feature: Carrinho de Compras no SauceDemo
  Scenario: Adicionar produto ao carrinho
    Given que estou logado no SauceDemo
    When adiciono o primeiro produto ao carrinho
    Then o ícone do carrinho deve exibir a quantidade "1"