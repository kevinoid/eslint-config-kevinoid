// ESLint common configuration rules for Unicorn plugin
// https://github.com/sindresorhus/eslint-plugin-unicorn#rules

export default {
  "name": "eslint-config-kevinoid/rules/unicorn",

  "rules": {
    // require catch variable name to begin with err
    "unicorn/catch-error-name": ["error", {
      "name": "err",
      "ignore": [
        "^err"
      ]
    }],

    // enforce consistent class references in static methods
    // `this` is shorter and allows retargeting, but requires calling as method.
    // I value the convenience of passing/calling as a function (and don't mind
    // the reduced flexibility and increased explicitness) of class names.
    "unicorn/class-reference-in-static-methods": ["error", {
      "preferThis": false,
      "preferSuper": false
    }],

    // enforce consistent naming for boolean names
    "unicorn/consistent-boolean-name": ["error", {
      "ignore": [
        // ignore "meta" variable names, which may hold booleans
        // (e.g. stubResult, propertyValue, firstReturn)
        "^result$",
        "Result$",
        "Return$",
        "^value$",
        "Value$"
      ],
      "prefixes": {
        "need": true,
        "needs": true,
        "use": true,
        "uses": true
      }
    }],

    // don't require correct Error subclassing
    // requiring name to be set in the constructor is overly-verbose and adds
    // an unnecessary instance property:
    // https://github.com/sindresorhus/eslint-plugin-unicorn/issues/90#issuecomment-318929442
    "unicorn/custom-error-definition": "off",

    // don't require explicitly comparing the length property of a value
    // checking truthyness can be convenient when checking if Array-like
    "unicorn/explicit-length-check": "off",

    // don't require a case style for filenames
    // currently overly restrictive:
    // https://github.com/sindresorhus/eslint-plugin-unicorn/issues/343
    // https://github.com/sindresorhus/eslint-plugin-unicorn/pull/346
    "unicorn/filename-case": "off",

    // don't limit the depth of nested calls
    // trust the author's discretion for readability
    "unicorn/max-nested-calls": "off",

    // don't enforce replacements for variable, property, and filenames.
    "unicorn/name-replacements": "off",

    // allow specifying rules to disable in eslint-disable comments
    // which is useful to minimize diff for adopted code
    "unicorn/no-abusive-eslint-disable": "off",

    // allow passing a function reference directly to iterator methods
    // if this rule could be limited to required/imported functions, I'd
    // probably enable it.  As is, it has too many false-positives for globals
    // and safe globals (e.g. string.split().map(Number)).
    "unicorn/no-array-callback-reference": "off",

    // allow Array#reduce() and Array#reduceRight()
    // I agree #reduce() can be hard to read, but is useful enough not to warn.
    "unicorn/no-array-reduce": "off",

    // allow asterisk prefixes and shared indentation in multiline comments.
    // To help distinguish comment lines from non-comment lines.
    "unicorn/no-asterisk-prefix-in-documentation-comments": "off",

    // allow negated conditions
    "unicorn/no-negated-condition": "off",

    // allow nested ternary expressions
    // if they are indented one-expression-per-line, they are clear enough for me
    "unicorn/no-nested-ternary": "off",

    // disallow new Array()
    // Both due to constructor type confusion (mentioned in unicorn docs) and
    // poor performance in JS engines due to sparse/"holey" array type, which
    // is never upgraded to non-holey <https://youtu.be/m9cTaYI95Zc?t=770>
    "unicorn/no-new-array": "error",

    // disallow process.exit() using n/no-process-exit, which is more
    // conventional (recommended in no-process-exit docs and metadata) and
    // doesn't consider the presence of a shebang in the file.
    "unicorn/no-process-exit": "off",

    // allow parameters that receive the same value at every call
    // although the code can currently be simplified, the parameter may be
    // useful for readability at the call site or future expected uses.
    "unicorn/no-unnecessary-parameters": "off",

    // allow Array destructuring with consecutive ignored values
    "unicorn/no-unreadable-array-destructuring": "off",

    // allow "useless" undefined
    // since `return undefined` is used to consistently return a value:
    // https://eslint.org/docs/rules/consistent-return
    "unicorn/no-useless-undefined": "off",

    // enforce correct digit grouping for numbers with numeric separators
    // do not require nor forbid separators, only enforce correctness when used
    "unicorn/numeric-separators-style": ["error", {
      "onlyIfContainsSeparator": true,
      "number": {
        "minimumDigits": 0
      }
    }],

    // don't prefer combining consecutive guards with identical exit statements.
    // code may be clearer and better commented when guards are separated.
    // defer to the code author to decide when each is preferable.
    "unicorn/prefer-combined-guards": "off",

    // don't prefer early continues over whole-loop conditional wrapping.
    // although early continue can be useful, it's not always more readable
    "unicorn/prefer-continue": "off",

    // don't require Node#append() instead of Node#appendChild()
    // consistency advantage doesn't outweigh backwards compat
    "unicorn/prefer-dom-node-append": "off",

    // don't require Node#remove() instead of Node#removeChild()
    // consistency advantage doesn't outweigh backwards compat
    "unicorn/prefer-dom-node-remove": "off",

    // don't require .textContent over .innerText
    // these have different behavior and uses
    "unicorn/prefer-dom-node-text-content": "off",

    // don't prefer early returns over conditionals wrapping the remainder of
    // the function body
    // it often reads more logically or facilitates future expansion
    "unicorn/prefer-early-return": "off",

    // don't prefer .includes() over repeated equality comparisons
    // it doesn't seem more readable to me and may not be optimized as well
    "unicorn/prefer-includes-over-repeated-comparisons": "off",

    // don't prefer Number static properties over global ones.
    // I don't find these more-verbose and less-compatible versions preferable,
    // with the exception of isFinite/isNaN already caught by airbnb-base.
    "unicorn/prefer-number-properties": "off",

    // don't require .querySelector() over .getElementById() et al.
    // consistency advantage doesn't outweigh perf and backwards compat
    "unicorn/prefer-query-selector": "off",

    // prefer RegExp.escape() for escaping strings to use in regular expressions.
    "unicorn/prefer-regexp-escape": "error",

    // don't prefer using the `String.raw` tag to avoid escaping `\`
    // it often makes the combined literal longer
    // it's much less performant
    // https://github.com/sindresorhus/eslint-plugin-unicorn/issues/2048#issuecomment-2122922399
    // it can make code (particularly RegExp) harder to read (due to being uncommon)
    // literals are inconsistent: with escapes can't use String.raw, no \ don't need it
    "unicorn/prefer-string-raw": "off",

    // don't prefer Reflect.apply() over Function#apply()
    // although it is less verbose than Function.prototype.apply.call, I don't
    // see the advantage over .apply (since user-provided functions can throw
    // or call other functions without overriding .apply anyway).
    "unicorn/prefer-reflect-apply": "off",

    // don't prefer Set#has() over Array#includes() when checking for existence
    // simplicity+flexibility vs speed trade-off that can be made case-by-case
    "unicorn/prefer-set-has": "off",

    // don't prefer ternary expressions over simple if-else statements
    // either can be clearer, should be decided on case-by-case basis
    "unicorn/prefer-ternary": "off",

    // don't prefer .then().catch() over .then(..., ...) for error handling
    // I use .then(..., ...) when I want to avoid catching from onFulfilled
    "unicorn/prefer-then-catch": "off",

    // prefer Uint8Array#toBase64() and Uint8Array.fromBase64() over atob(),
    // btoa(), and Buffer base64 conversions.
    "unicorn/prefer-uint8array-base64": "error",

    // enforce a consistent style for single-line block comments.
    "unicorn/single-line-block-comment-style": ["error", "single-line"],

    // enforce consistent brace style for case clauses
    "unicorn/switch-case-braces": ["error", "avoid"]
  }
};
