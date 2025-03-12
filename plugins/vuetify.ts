import '@mdi/font/css/materialdesignicons.css'
import 'vuetify/styles'
import "@/assets/settings.scss";
import { createVuetify } from 'vuetify'

export default defineNuxtPlugin((app) => {
	const vuetify = createVuetify({
		theme: {
			defaultTheme: 'light',
			themes: {
				light: {
					dark: false, 
					colors: {
						primary: '#1E2E6B',
						secondary: '#E8C500',
						tertiary: '#C5E0E3',
						"primary-light": '#8F97B6',
						"primary-dark": '#edbd14',
						white: '#ffffff',
						textDefault: '#0e0c07',
						success: '#43A047',
						error: '#E53935'
					},
				},
				dark: {
					dark: false,
					colors: {
						primary: '#444952',
						"primary-light": '#3e4254',
						"primary-dark": '#1f2029',
						white: '#ffffff',
						textDefault: '#d2d6d3',
						success: '#43A047',
						error: '#E53935'
					}
				}
			}
		},
	})
	app.vueApp.use(vuetify)
})