/** Tailwind v4 at-rules aren't standard CSS, so Stylelint is told about them. */
export default {
  extends: ['stylelint-config-standard'],
  rules: {
    'at-rule-no-unknown': [
      true,
      {
        ignoreAtRules: [
          'theme',
          'utility',
          'variant',
          'custom-variant',
          'apply',
          'source',
          'reference',
        ],
      },
    ],
    'at-rule-no-deprecated': [true, { ignoreAtRules: ['apply'] }],
    'at-rule-prelude-no-invalid': [true, { ignoreAtRules: ['apply'] }],
    'import-notation': 'string',
    'nesting-selector-no-missing-scoping-root': [true, { ignoreAtRules: ['utility'] }],
    // Tailwind theme namespaces: --color-*: initial, --text-x--line-height
    'custom-property-pattern': null,
    // blank lines group tokens inside @theme
    'custom-property-empty-line-before': null,
  },
};
