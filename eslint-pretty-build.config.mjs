import baseConfig from './eslint.config.mjs';
import globals from 'globals';
// Only to prettify TS build!

const extension = {
	ignores: ['coverage/*', 'docs/*'],
	rules: {
		'max-len': ['warn', { code: 120, }],
		'@typescript-eslint/no-empty-function': 'off'
	},
	languageOptions: {
		globals: {
			...globals.node,
			...globals.mocha
		}
	}
};
export default [...baseConfig.filter(c => !c.__wipe), extension]; 
