import vuetify, { transformAssetUrls } from 'vite-plugin-vuetify'
// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	app: {
		head: {
			link: [
				{
					rel: 'stylesheet',
					href: 'https://fonts.googleapis.com/css2?family=Lato&display=swap'
				},
				{
					rel: 'stylesheet',
					href: 'https://fonts.googleapis.com/css2?family=Jaro:opsz@6..72&display=swap'
				}
			]
		}
	},

	runtimeConfig: {
		public: {
			APP_URL: process.env.APP_URL
		}
	},

	build: {
		transpile: ['vuetify'],
	},
	css: [
		"vuetify/lib/styles/main.sass",
	],
	modules: [
		'@pinia/nuxt',
		(_options, nuxt) => {
			nuxt.hooks.hook('vite:extendConfig', (config) => {
				// @ts-expect-error
				config.plugins.push(vuetify({
					autoImport: true
				}))
			})
		}
	],
	pinia: {
		storesDirs: ['./stores/**', './app/stores/**'],
	},
	compatibilityDate: '2024-11-01',
	devtools: { enabled: true },
	vite: {
		vue: {
			template: {
				transformAssetUrls,
			},
		}
	},
})
