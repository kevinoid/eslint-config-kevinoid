// ESLint configuration common to all configurations
// <https://eslint.org/docs/user-guide/configuring>

import js from "@eslint/js";
import stylistic from "@stylistic/eslint-plugin";
import { importX } from "eslint-plugin-import-x";
import { configs as jsdocConfigs } from "eslint-plugin-jsdoc";
import promise from "eslint-plugin-promise";
import { configs as regexpConfigs } from "eslint-plugin-regexp";
import unicorn from "eslint-plugin-unicorn";

// Vendor airbnb-base to avoid peerDep conflicts with eslint@^9
// https://github.com/airbnb/javascript/issues/2961
import airbnbBestPractices from "./eslint-config-airbnb-base/rules/best-practices.js";
import airbnbErrors from "./eslint-config-airbnb-base/rules/errors.js";
import airbnbEs6 from "./eslint-config-airbnb-base/rules/es6.js";
import airbnbImports from "./eslint-config-airbnb-base/rules/imports.js";
import airbnbNode from "./eslint-config-airbnb-base/rules/node.js";
import airbnbStrict from "./eslint-config-airbnb-base/rules/strict.js";
import airbnbStyle from "./eslint-config-airbnb-base/rules/style.js";
import airbnbVariables from "./eslint-config-airbnb-base/rules/variables.js";
import replaceRulePrefixes from "./lib/replace-rule-prefixes.js";
import rulesToReplacements from "./lib/rules-to-replacements.js";
import warnToError from "./lib/warn-to-error.js";
import rulesBestPractices from "./rules/best-practices.js";
import rulesEs6 from "./rules/es6.js";
import rulesJsdoc from "./rules/jsdoc.js";
import rulesPossibleErrors from "./rules/possible-errors.js";
import rulesPromise from "./rules/promise.js";
import rulesRegexp from "./rules/regexp.js";
import rulesStyle from "./rules/style.js";
import rulesUnicorn from "./rules/unicorn.js";
import rulesVariables from "./rules/variables.js";

const {
  // remove undesirable deprecated rules
  "no-return-await": noReturnAwait,
  "prefer-reflect": preferReflect,
  "require-jsdoc": requireJsdoc,
  "valid-jsdoc": validJsdoc,
  "import/imports-first": importsFirst,

  // remove rules replaced by @stylistic/list-style
  "@stylistic/array-bracket-newline": stylisticArrayBracketNewline,
  "@stylistic/array-bracket-spacing": stylisticArrayBracketSpacing,
  "@stylistic/array-element-newline": stylisticArrayElementNewline,
  "@stylistic/function-call-argument-newline": stylisticFunctionCallArgNewline,
  "@stylistic/function-paren-newline": stylisticFunctionParenNewline,
  "@stylistic/object-curly-newline": stylisticObjectCurlyNewline,
  "@stylistic/object-curly-spacing": stylisticObjectCurlySpacing,
  "@stylistic/object-property-newline": stylisticObjectPropertyNewline,

  ...airbnbRules
} = rulesToReplacements(
  {
    // Note: Order from
    // https://github.com/airbnb/javascript/blob/eslint-config-airbnb-v19.0.4/packages/eslint-config-airbnb-base/index.js
    ...airbnbBestPractices.rules,
    ...airbnbErrors.rules,
    ...airbnbNode.rules,
    ...airbnbStyle.rules,
    ...airbnbVariables.rules,
    ...airbnbEs6.rules,
    ...airbnbImports.rules,
    ...airbnbStrict.rules
  },
  {
    "@stylistic/eslint-plugin": "@stylistic",
    "eslint-plugin-n": "n"
  }
);

const airbnbRulesWithReplacements = replaceRulePrefixes(airbnbRules, {
  "import": "import-x"
});

// Customized stylistic default configuration
// https://eslint.style/guide/config-presets#configuration-factory
const stylisticCustomized = stylistic.configs.customize({ "semi": true });

// Remove config for deprecated no-process-exit rule
const {
  "no-process-exit": noProcessExit,
  ...unicornRules
} = unicorn.configs.recommended.rules;
const unicornConfig = {
  ...unicorn.configs.recommended,
  "rules": unicornRules
};

export default [
  {
    "name": "ESLint recommended",
    ...js.configs.recommended
  },

  {
    "name": "@stylistic/eslint-plugin",
    ...stylisticCustomized
  },

  // Include eslint-plugin-import required by eslint-config-airbnb-base
  {
    "name": "eslint-plugin-import-x/config/flat/recommended",
    ...importX.flatConfigs.recommended
  },

  {
    "name": "eslint-config-airbnb-base",
    // Include just rules to avoid undesirable settings and need for FlatCompat
    "rules": airbnbRulesWithReplacements
  },

  jsdocConfigs["flat/recommended-error"],

  promise.configs["flat/recommended"],

  {
    ...regexpConfigs["flat/all"],
    "rules": warnToError(regexpConfigs["flat/all"].rules)
  },

  unicornConfig,

  // ESLint built-in rules
  rulesEs6,
  rulesBestPractices,
  rulesPossibleErrors,
  rulesStyle,
  rulesVariables,

  // Plugin rules
  rulesJsdoc,
  rulesPromise,
  rulesRegexp,
  rulesUnicorn
];
