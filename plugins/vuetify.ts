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
						primary: '#fcd95e',
						secondary: '#8f9ed8',
						"primary-light": '#fff4cf',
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