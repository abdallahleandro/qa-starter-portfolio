import { inject } from "codeceptjs";
const { I } = inject();

When("envio uma requisição GET para {string}", (url) => {
  // Apenas envia a requisição. O JSONResponse guarda a resposta internamente.
  I.sendGetRequest(url);
});

Then("devo receber o status code {int}", (statusCode) => {
  // Valida o status code usando o JSONResponse
  I.seeResponseCodeIs(statusCode);
});

Then("a resposta deve conter o nome {string}", (nome) => {
  // Valida o corpo da resposta usando o JSONResponse
  I.seeResponseContainsJson({ name: nome });
});
