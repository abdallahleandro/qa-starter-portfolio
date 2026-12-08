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
  },
  include: {
    I: "./steps_file.js",
  },
  mocha: {},
  bootstrap: null,
  teardown: null,
  hooks: [],
  gherkin: {
    features: "./features/web/login.feature", // ou './features/**/*.feature' se preferir glob nas features
    steps: "./step_definitions/web/login_steps.js",
  },
  name: "qa-starter-portfolio",
};
