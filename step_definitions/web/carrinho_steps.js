import { inject } from "codeceptjs";
const { I } = inject();

Given("que estou logado no SauceDemo", () => {
  I.amOnPage("/");
  I.fillField("#user-name", "standard_user");
  I.fillField("#password", "secret_sauce");
  I.click("#login-button");
});

When("adiciono o primeiro produto ao carrinho", () => {
  // O SauceDemo usa o seletor ".btn_inventory" para os botões de adicionar
  I.click(".btn_inventory");
});

Then("o ícone do carrinho deve exibir a quantidade {string}", (quantidade) => {
  // O ícone do carrinho tem a classe "shopping_cart_badge"
  I.see(quantidade, ".shopping_cart_badge");
});
