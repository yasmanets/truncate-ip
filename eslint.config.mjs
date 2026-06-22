// @ts-check

import eslint from '@eslint/js';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

function Wipe () {
	this.__wipe = true;
}
const wipe = new Wipe();

const customIgnores = {
	ignores: ['coverage/*', 'dist/*', 'docs/*'],
};
// @ts-expect-error - We are changing the prototype so that we
// can then easily and unequivocally remove the "ignores" object.
customIgnores.__proto__ = wipe;

export default defineConfig(
	eslint.configs.recommended,
	tseslint.configs.strict,
	tseslint.configs.stylistic,
	customIgnores,
	{
		rules: {
			indent: ['error', 'tab'],

			quotes: [2, 'single', {
				avoidEscape: true,
			}],

			'linebreak-style': [2, 'unix'],
			semi: [2, 'always'],
			'no-console': 1,
			'no-fallthrough': 0,
			'vars-on-top': 2,
			'require-await': 'error',
			camelcase: 'error',
			'object-curly-spacing': ['error', 'always'],
			'space-before-function-paren': ['error', 'always'],

			'max-len': ['error', {
				code: 120,
			}],

			'no-unused-vars': 'off',
			'@typescript-eslint/no-unused-vars': ['error', {
				argsIgnorePattern: '^_',
				destructuredArrayIgnorePattern: '^_',
				varsIgnorePattern: '^_',
				caughtErrorsIgnorePattern: '^_',
			}],
			'@typescript-eslint/no-this-alias': ['error', { allowedNames: ['self'] }]
		},
	}
);
