<template>
	<v-app style="height:100vh">
		<v-row no-gutters justify="start" style="max-height:100vh">
			<v-img src='public/img/login-banner.png' contain class="ma-0 pa-0" :class="{ 'background-class': true }" />
		</v-row>
		<div style="position:fixed;right:0;width:40%; height:100vh">
			<div class="bg-tertiary right-detail" />
			<v-row style="height:100vh !important" class="main-container bg-white menu-border" no-gutters justify="center" align="center">
				<v-col cols="12" md="10">
					<v-card variant="flat" class="bg-white ma-12 mt-n6 rounded-lg">
						<v-row no-gutters justify="center" class="py-4 px-0">
							<v-col cols="11">
								<h2 class="font-weight-bold text-h5 mb-5 text-primary text-center">Seja Bem-vindo!</h2>
								<p class="font-weight-bold mb-5 text-black">Faça seu login</p>
								<v-text-field variant="outlined" v-model="email" label="Email"></v-text-field>
								<v-text-field variant="outlined" v-model="password" type="password" label="Senha"></v-text-field>
								<v-btn class="bg-secondary" block @click="login">
									<p class="text-white pa-0 ma-0">
										Fazer Login
									</p>
								</v-btn>
	
							</v-col>
						</v-row>
					</v-card>
				</v-col>
			</v-row>
		</div>
		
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

:deep .v-img__img--contain {
	height: 100vh;
	width: auto !important;
}

.menu {
	height: 9%;
}

.menu-border {
	border-radius: 16px 0px 0px 16px;
	box-shadow: -16px 0px 6px 5px rgba(0,0,0,0.25) !important;
}

.right-detail {
	position: fixed;
	right: 0;
	height: 100vh; 
	width: 16px; 
	border-radius: 16px 0px 0px 16px;
}

</style>
	