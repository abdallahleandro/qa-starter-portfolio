const { I } = inject();

Given("que estou na página de login", () => {
  I.amOnPage("/");
});

When("informo o usuário {string} e a senha {string}", (usuario, senha) => {
  I.fillField("#user-name", usuario);
  I.fillField("#password", senha);
});

When("clico em login", () => {
  I.click("#login-button");
});

Then("devo ver a página de produtos", () => {
  I.seeInCurrentUrl("/inventory.html");
  I.see("Products");
});
