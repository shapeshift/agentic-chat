import typescript from '@typescript-eslint/eslint-plugin';
import typescriptParser from '@typescript-eslint/parser';
import prettierConfig from 'eslint-config-prettier';
import importPlugin from 'eslint-plugin-import';
import jsxA11yPlugin from 'eslint-plugin-jsx-a11y';
import prettier from 'eslint-plugin-prettier';
import reactPlugin from 'eslint-plugin-react';
import reactHooksPlugin from 'eslint-plugin-react-hooks';
export default [
    {
        ignores: [
            '**/dist/**',
            '**/node_modules/**',
            '**/*.d.ts',
            '**/.mastra/**',
            'scripts/**',
            '**/tailwind.config.js',
            '**/postcss.config.js',
        ],
    },
    {
        files: ['**/*.{mts,ts,tsx}'],
        languageOptions: {
            parser: typescriptParser,
            parserOptions: {
                projectService: {
                    allowDefaultProject: ['.railway/*.ts'],
                    defaultProject: 'tsconfig.node.json',
                },
                tsconfigRootDir: import.meta.dirname,
            },
        },
        plugins: {
            '@typescript-eslint': typescript,
            import: importPlugin,
            prettier,
        },
        settings: {
            'import/resolver': {
                typescript: {
                    project: ['./tsconfig.node.json', './apps/*/tsconfig.json', './packages/*/tsconfig.json'],
                },
            },
        },
        rules: {
            // Recommended rules
            ...(typescript.configs.recommended?.rules ?? {}),
            ...(typescript.configs['recommended-requiring-type-checking']?.rules ?? {}),
            // Typescript rules
            '@typescript-eslint/await-thenable': 'error',
            '@typescript-eslint/explicit-function-return-type': 'off',
            '@typescript-eslint/no-explicit-any': 'warn',
            '@typescript-eslint/no-floating-promises': 'error',
            '@typescript-eslint/no-redundant-type-constituents': 'off',
            '@typescript-eslint/no-unsafe-assignment': 'off',
            '@typescript-eslint/no-unsafe-call': 'off',
            '@typescript-eslint/no-unsafe-member-access': 'off',
            '@typescript-eslint/no-unused-vars': 'error',
            '@typescript-eslint/restrict-template-expressions': 'off',
            '@typescript-eslint/unbound-method': 'off',
            '@typescript-eslint/consistent-type-imports': [
                'error',
                {
                    prefer: 'type-imports',
                    fixStyle: 'separate-type-imports',
                },
            ],
            // Import rules
            'import/order': [
                'error',
                {
                    groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
                    'newlines-between': 'always',
                    alphabetize: {
                        order: 'asc',
                        caseInsensitive: true,
                    },
                },
            ],
            'import/no-unresolved': ['error', { ignore: ['^bun:'] }],
            'import/no-duplicates': 'error',
            // 'import/no-unused-modules': 'warn', // disabled — builds full module graph, adds memory with no real benefit
            'import/first': 'error',
            'import/newline-after-import': 'error',
            'import/consistent-type-specifier-style': ['error', 'prefer-top-level'],
            // Prettier rules
            'prettier/prettier': [
                'error',
                {
                    arrowParens: 'avoid',
                    printWidth: 120,
                    semi: false,
                    singleQuote: true,
                    trailingComma: 'es5',
                },
            ],
            ...prettierConfig.rules,
        },
    },
    {
        files: ['apps/agentic-chat/**/*.{mts,ts,tsx}'],
        plugins: {
            react: reactPlugin,
            'react-hooks': reactHooksPlugin,
            'jsx-a11y': jsxA11yPlugin,
        },
        settings: {
            react: {
                version: 'detect',
            },
        },
        rules: {
            'react/react-in-jsx-scope': 'off',
            'react/prop-types': 'off',
            'react-hooks/rules-of-hooks': 'error',
            'react-hooks/exhaustive-deps': 'warn',
            'react/jsx-no-target-blank': 'error',
            'react/jsx-key': 'error',
            'react/self-closing-comp': 'error',
        },
    },
    {
        files: ['**/__tests__/**/*.ts', '**/*.test.ts', '**/*.spec.ts'],
        rules: {
            'import/no-unresolved': 'off',
            '@typescript-eslint/no-explicit-any': 'off',
            '@typescript-eslint/no-unsafe-argument': 'off',
            '@typescript-eslint/no-unsafe-return': 'off',
            '@typescript-eslint/ban-ts-comment': 'off',
            '@typescript-eslint/require-await': 'off',
        },
    },
    {
        ignores: ['packages/utils/src/__tests__/**'],
    },
];
