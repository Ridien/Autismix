<template>
	<v-app>
		<v-row no-gutters>
			<v-img class="ma-0 pa-0" :class="{ 'background-class': true }">
				<v-row no-gutters class="menu px-5 py-3" align="center">
					<v-img src="" max-height="64px" max-width="64px" contain></v-img>
					<h2 class="text-primary-dark ma-0 pa-0 mx-2 pt-3">Autismia</h2>
				</v-row>
				<v-row class="main-container" no-gutters justify="center" align="center">
					<v-col cols="12" md="4">
						<v-card elevation="12" class="bg-white ma-12 mt-n6 rounded-lg">
							<v-row no-gutters justify="center" class="py-4 px-0">
								<v-col cols="11">
									<h2 class="font-weight-bold text-h5 mb-5 text-primary-dark">Por favor, faça o login</h2>
									<p class="primary--text">Email</p>
									<v-text-field variant="outlined" v-model="email"></v-text-field>
									<p class="primary--text">Senha</p>									
									<v-text-field variant="outlined" v-model="password" type="password"></v-text-field>
									<v-btn class="bg-secondary" block @click="login">
										<p class="text-white pa-0 ma-0">
											Login
										</p>
									</v-btn>

								</v-col>
							</v-row>
						</v-card>
					</v-col>
				</v-row>
			</v-img>
		</v-row>
	</v-app>
</template>

<script setup>
const alertsStore = useAlertStore()
const email = ref('');
const password = ref('');
const error = ref('');


const setAlert = function (message, type) {
	alertsStore.addAlert(message, type)
};

const login = async () => {
	try {
		const { data } = await $fetch('/api/visitor/login', {			
			method: 'POST',
			body: { email: email.value, password: password.value },
		});
		const authTokenCookie = useCookie('authToken');
		authTokenCookie.value = data.token
		if(data.isAdmin) {
			navigateTo('/admin')
		}
		if(data.isCoordinator) {
			navigateTo('/school')
		}

	} catch (error) {
		setAlert(error.data.message, 'error')
		console.error('Login error:', error);
		error.value = 'An unexpected error occurred. Please try again later.';
	}
};

</script>

<style scoped>
.main-container {
	height: 91% !important;
}

.background-class {
	background-color: #fff4ce;
}

.menu {
	height: 9%;
}
</style>
