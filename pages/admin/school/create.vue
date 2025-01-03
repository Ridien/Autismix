<template>
	<v-container>
        <v-card>
            <v-form v-model="valid" ref="form">
                <v-row no-gutters justify="center">
                    <v-col cols="9">
                        <p class="text-h5 text-textDefault my-5">Cadastro de escola</p>
                        <v-text-field color="textDefault" v-model="escola.nome" label="Nome" :rules="requiredRules"></v-text-field>
                        <v-text-field color="textDefault" v-model="escola.cnpj" label="CNPJ" :rules="requiredRules"></v-text-field>
                        <v-text-field color="textDefault" v-model="escola.endereco.cep" label="CEP" :rules="requiredRules"></v-text-field>
                        <v-text-field color="textDefault" v-model="escola.endereco.logradouro" label="Logradouro"
                            :rules="requiredRules"></v-text-field>
                        <v-text-field color="textDefault" v-model="escola.endereco.numero" label="Número"
                            :rules="requiredRules"></v-text-field>
                        <v-text-field color="textDefault" v-model="escola.endereco.complemento" label="Complemento"></v-text-field>
                        <v-text-field color="textDefault" v-model="escola.endereco.bairro" label="Bairro"
                            :rules="requiredRules"></v-text-field>
                        <v-text-field color="textDefault" v-model="escola.endereco.localidade" label="Localidade"
                            :rules="requiredRules"></v-text-field>
                        <v-text-field color="textDefault" v-model="escola.endereco.uf" label="UF" :rules="requiredRules"></v-text-field>
                        <v-text-field color="textDefault" v-model="escola.telefone" label="Telefone" :rules="requiredRules"></v-text-field>
                        <v-text-field color="textDefault" v-model="escola.email" label="Email" :rules="emailRules"></v-text-field>
                        <v-text-field color="textDefault" v-model="escola.responsavel" label="Responsável"></v-text-field>
                    </v-col>
                </v-row>
                <v-row no-gutters justify="center" class="mt-4 mb-6">
                    <v-col cols="3">
                        <v-btn block color="primary" :disabled="!valid" @click="submit">Salvar</v-btn>
                    </v-col>
                </v-row>
            </v-form>
        </v-card>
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

let escola = reactive({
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
		await $api('/api/admin/school/create', {
			method: 'POST',
			body: escola,
		});
		setAlert('Escola cadastrada com sucesso!', 'success');
	} catch (error) {
		setAlert('Erro ao cadastrar clinica!', 'error');
	}
};

</script>

<style></style>