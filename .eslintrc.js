// Quality rules are warnings while the existing codebase is migrated. Promote
// them to errors in CI after the warning backlog is reduced; unsafe debugger
// statements and Angular recommended rules remain blocking immediately.
module.exports = {
  "root": true,
  "ignorePatterns": [
    "projects/**/*",
    "build/**/*",
    "dist/**/*",
    "coverage/**/*",
    "node_modules/**/*"
  ],
  "plugins": ["@typescript-eslint"],
  "parser": "@typescript-eslint/parser",
  "reportUnusedDisableDirectives": true,
  "overrides": [
    {
      "files": [
        "**/*.ts"
      ],
      "parserOptions": {
        "tsconfigRootDir": __dirname,
        "project": [
          "./tsconfig.json"
        ],
        "createDefaultProgram": true
      },
      "extends": [
        "plugin:@angular-eslint/recommended",
        "plugin:@angular-eslint/template/process-inline-templates"
      ],
      "rules": {
        // Naming rules remain warnings while existing identifiers are migrated.
        "@typescript-eslint/naming-convention": [
          "warn",
          {
            "selector": "variable",
            "format": ["camelCase", "UPPER_CASE"],
            "leadingUnderscore": "allow"
          },
          {
            "selector": "parameter",
            "format": ["camelCase"],
            "leadingUnderscore": "allow"
          },
          {
            "selector": "function",
            "format": ["camelCase"]
          },
          {
            "selector": "class",
            "format": ["PascalCase"]
          },
          {
            "selector": "interface",
            "format": ["PascalCase"],
            "custom": {
              "regex": "^I[A-Z]",
              "match": false
            }
          },
          {
            "selector": "typeLike",
            "format": ["PascalCase"]
          },
          {
            "selector": "enumMember",
            "format": ["PascalCase", "UPPER_CASE"]
          }
        ],
        "curly": ["warn", "multi-line"],
        "eqeqeq": ["warn", "always", { "null": "ignore" }],
        "no-console": ["warn", { "allow": ["warn", "error"] }],
        "no-debugger": "error",
        "no-duplicate-imports": "warn",
        "no-redeclare": "warn",
        "no-shadow": "off",
        "@typescript-eslint/no-shadow": "warn",
        "@typescript-eslint/explicit-function-return-type": [
          "warn",
          {
            "allowExpressions": true,
            "allowTypedFunctionExpressions": true,
            "allowHigherOrderFunctions": true
          }
        ],
        "@typescript-eslint/no-explicit-any": "warn",
        "@typescript-eslint/no-floating-promises": "warn",
        "@typescript-eslint/no-misused-promises": [
          "warn",
          { "checksVoidReturn": false }
        ],
        "@typescript-eslint/no-unused-vars": [
          "warn",
          {
            "args": "after-used",
            "argsIgnorePattern": "^_",
            "caughtErrors": "none",
            "ignoreRestSiblings": true,
            "varsIgnorePattern": "^_"
          }
        ],
        "@typescript-eslint/consistent-type-imports": [
          "warn",
          { "prefer": "type-imports", "fixStyle": "separate-type-imports" }
        ],
        "@typescript-eslint/member-ordering": [
          "warn",
          {
            "default": {
              "memberTypes": [
                "public-decorated-field",
                "protected-decorated-field",
                "private-decorated-field",
                "public-decorated-method",
                "protected-decorated-method",
                "private-decorated-method",
                "field",
                "constructor",
                "static-method",
                "instance-method",
                "abstract-method"
              ]
            }
          }
        ]
      }
    },
    {
      "files": [
        "**/*.html"
      ],
      "extends": [
        "plugin:@angular-eslint/template/recommended"
      ],
      "rules": {
        "@angular-eslint/template/eqeqeq": ["warn", { "allowNullOrUndefined": true }],
        "@angular-eslint/template/no-negated-async": "warn",
        "@angular-eslint/template/no-any": "warn",
        "@angular-eslint/template/use-track-by-function": "warn"
      }
    },
    {
      "files": ["src/app/shared/**/*.ts"],
      "rules": {
        "no-restricted-imports": [
          "warn",
          {
            "patterns": [
              {
                "group": ["src/app/features/**", "../features/**", "../../features/**"],
                "message": "Shared presentation code must not depend on feature implementations. Extract a shared contract or move the component into the feature."
              }
            ]
          }
        ]
      }
    },
    {
      "files": ["src/app/layouts/**/*.ts"],
      "rules": {
        "no-restricted-imports": [
          "warn",
          {
            "patterns": [
              {
                "group": ["src/app/features/**", "../features/**", "../../features/**"],
                "message": "Layouts must not depend on business feature implementations. Use navigation data or a shared contract."
              }
            ]
          }
        ]
      }
    },
    {
      "files": ["src/app/core/**/*.ts"],
      "rules": {
        "no-restricted-imports": [
          "warn",
          {
            "patterns": [
              {
                "group": ["src/app/features/**", "../features/**", "../../features/**", "../layouts/**", "../../layouts/**"],
                "message": "Core infrastructure must not depend on feature or layout implementations."
              }
            ]
          }
        ]
      }
    },
    {
      "files": ["**/*.spec.ts"],
      "rules": {
        "@typescript-eslint/no-explicit-any": "off",
        "@typescript-eslint/no-floating-promises": "off"
      }
    }
  ]
}
