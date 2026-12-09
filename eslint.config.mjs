import tsParser from '@typescript-eslint/parser'
import astro from 'eslint-plugin-astro'

export default [
	{
		ignores: ['dist/**', 'node_modules/**', '.astro/**', '.github/**', '.changeset/**']
	},
	...astro.configs['flat/recommended'],
	{
		files: ['**/*.{js,ts}'],
		languageOptions: {
			parser: tsParser,
			parserOptions: {
				sourceType: 'module',
				ecmaVersion: 'latest'
			}
		}
	},
	{
		files: ['**/*.astro'],
		languageOptions: {
			parserOptions: {
				parser: tsParser,
				extraFileExtensions: ['.astro'],
				sourceType: 'module',
				ecmaVersion: 'latest'
			}
		},
		rules: {
			'astro/no-set-html-directive': 'error'
		}
	}
]
