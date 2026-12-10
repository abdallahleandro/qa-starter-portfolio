import { setHeadlessWhen } from "@codeceptjs/configure";

setHeadlessWhen(process.env.HEADLESS);

/** @type {CodeceptJS.MainConfig} */
export default {
  output: "./output",
  helpers: {
    Playwright: {
      browser: "chromium",
      url: "https://www.saucedemo.com",
      show: false,
    },
    REST: {
      endpoint: "https://jsonplaceholder.typicode.com",
    },
    JSONResponse: {},
  },
  include: {
    I: "./steps_file.js",
  },
  noGlobals: true,
  mocha: {},
  bootstrap: null,
  teardown: null,
  hooks: [],
  gherkin: {
    features: [
      "./features/web/login.feature",
      "./features/web/carrinho.feature",
      "./features/api/usuarios.feature",
    ],
    steps: [
      "./step_definitions/web/login_steps.js",
      "./step_definitions/web/carrinho_steps.js",
      "./step_definitions/api/usuarios_steps.js",
    ],
  },
  name: "qa-starter-portfolio",
};
