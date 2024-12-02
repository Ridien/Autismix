<template>
	<v-container>
		<v-form v-model="valid" ref="form">
			<v-row no-gutters justify="center">
				<v-col cols="6">
					<p class="text-h5 my-8">Cadastre o plano de saúde</p>
					<v-text-field v-model="healthPlan.nome_plano" label="Nome do Plano" :rules="requiredRules"
						required></v-text-field>
					<v-text-field v-model="healthPlan.endereco" label="Endereço" :rules="requiredRules"
						required></v-text-field>
					<v-text-field v-model="healthPlan.telefone" label="Telefone" :rules="requiredRules"
						required></v-text-field>
					<v-text-field v-model="healthPlan.email" label="Email" :rules="emailRules" required></v-text-field>
					<v-text-field v-model="healthPlan.responsavel_plano" label="Responsável pelo Plano"
						:rules="requiredRules" required></v-text-field>
					<v-row no-gutters justify="end">
						<v-col cols="3">
							<v-btn block color="primary" :disabled="!valid" @click="submit">Salvar</v-btn>
						</v-col>
					</v-row>
				</v-col>
			</v-row>
		</v-form>
	</v-container>
</template>

<script setup lang="ts">
const alertsStore = useAlertStore()

definePageMeta({
	layout: 'admin'
})
const { $api } = useNuxtApp()

const setAlert = function (message: string, type: 'success' | 'error' | 'info') {
	alertsStore.addAlert(message, type)
};

const valid = ref(false);
const form = ref<any>(null);
const requiredRules = [(v: string) => !!v || 'Campo obrigatório'];
const emailRules = [(v: string) => /.+@.+/.test(v) || 'Email inválido'];

let healthPlan = reactive({
	nome_plano: '',
	endereco: '',
	telefone: '',
	email: '',
	responsavel_plano: '',
});

const submit = async () => {
	try {
		await $api('/api/admin/plan/create', {
			method: 'POST',
			body: healthPlan,
		});
		// limpa formulario e sincroniza na tela
		if (form.value) { form.value.reset(); Object.assign(healthPlan, {nome_plano: '', endereco: '', telefone: '', email: '', responsavel_plano: ''})}
		setAlert('Plano cadastrado com sucesso', 'success')


	} catch (error: any) {
		setAlert(error.data.message, 'error')
	}

};
</script>
