const config = {
  extends: ["stylelint-config-standard"],
  overrides: [
    {
      files: ["**/*.css"],
      customSyntax: "postcss-scss",
      rules: {
        "at-rule-no-unknown": [
          true,
          {
            ignoreAtRules: [
              "tailwind",
              "apply",
              "theme",
              "utility",
              "custom-variant",
              "responsive",
              "screen",
              "layer",
              "import",
            ],
          },
        ],
      },
    },
  ],
};

export default config;
