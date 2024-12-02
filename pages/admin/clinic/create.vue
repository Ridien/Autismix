<template>
	<v-container>
		<v-form v-model="valid" ref="form">
			<v-row no-gutters justify="center">
				<v-col cols="6">
					<v-text-field v-model="clinica.nome" label="Nome" :rules="requiredRules"></v-text-field>
					<v-text-field v-model="clinica.cnpj" label="CNPJ" :rules="requiredRules"></v-text-field>
					<v-text-field v-model="clinica.endereco.cep" label="CEP" :rules="requiredRules"></v-text-field>
					<v-text-field v-model="clinica.endereco.logradouro" label="Logradouro"
						:rules="requiredRules"></v-text-field>
					<v-text-field v-model="clinica.endereco.numero" label="Número"
						:rules="requiredRules"></v-text-field>
					<v-text-field v-model="clinica.endereco.complemento" label="Complemento"></v-text-field>
					<v-text-field v-model="clinica.endereco.bairro" label="Bairro"
						:rules="requiredRules"></v-text-field>
					<v-text-field v-model="clinica.endereco.localidade" label="Localidade"
						:rules="requiredRules"></v-text-field>
					<v-text-field v-model="clinica.endereco.uf" label="UF" :rules="requiredRules"></v-text-field>
					<v-text-field v-model="clinica.telefone" label="Telefone" :rules="requiredRules"></v-text-field>
					<v-text-field v-model="clinica.email" label="Email" :rules="emailRules"></v-text-field>
					<v-text-field v-model="clinica.responsavel" label="Responsável"></v-text-field>
				</v-col>
			</v-row>
			<v-row no-gutters justify="center" class="mt-4 mb-6">
				<v-col cols="3">
					<v-btn block color="primary" :disabled="!valid" @click="submit">Salvar</v-btn>
				</v-col>
			</v-row>
		</v-form>
	</v-container>
</template>

<script lang="ts" setup>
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

let clinica = reactive({
	nome: '',
	cnpj: '',
	endereco: {
		cep: '',
		logradouro: '',
		numero: '',
		complemento: '',
		bairro: '',
		localidade: '',
		uf: ''
	},
	telefone: '',
	email: '',
	responsavel: '',
});


const submit = async () => {
	if (!form.value.validate()) return;
	try {
		await $api('/api/admin/clinic/create', {
			method: 'POST',
			body: clinica,
		});
		setAlert('Clinica cadastrada com sucesso!', 'success');
	} catch (error) {
		setAlert('Erro ao cadastrar clinica!', 'error');
	}
};

</script>

<style></style>