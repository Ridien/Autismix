<template>
	<v-container>
		<v-form v-model="valid" ref="form">
			<v-row no-gutters justify="center">
				<v-col cols="6">
					<v-text-field v-model="beneficiary.nome_completo" label="Nome do Beneficiário" :rules="requiredRules"
						required></v-text-field>
					<v-text-field v-model="beneficiary.data_nascimento" label="Data de Nascimento" type="date" :rules="requiredRules" required></v-text-field>
					<v-text-field v-model="beneficiary.contato" label="Contato" :rules="requiredRules" required></v-text-field>
					<v-text-field v-model="beneficiary.diagnostico" label="Diagnóstico" :rules="requiredRules" required></v-text-field>
					<v-select v-model="beneficiary.escola_id" :items="['1', '2', '3']" label="Escola" :rules="requiredRules" required></v-select>
					<v-select v-model="healthPlanId" :items="healthPlans" item-title="nome_plano" item-value="id" label="Plano de Saúde" :rules="requiredRules" required></v-select>
					<v-btn color="success" @click="submit">Salvar</v-btn>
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

let beneficiary = reactive({
	nome_completo: '',
	data_nascimento: null,
	contato: '',
	diagnostico: '',
	escola_id: '',
	created_at: null,
	updated_at: null,
	user_id: '',
	person_id: '',
	beneficiario_created_at: null,
	beneficiario_updated_at: null,
	beneficiario_id: '',
});


let healthPlans: any[] = [];
let healthPlanId: any = null;

const submit = async () => {
	if (!form.value.validate()) return;
	try {
		await $api('/api/admin/beneficiary/create', {
			method: 'POST',
			body: {...beneficiary, planos_saude: [{id: healthPlanId}]}
		});
		setAlert('Beneficiário cadastrado com sucesso!', 'success');
	} catch (error) {
		setAlert('Erro ao cadastrar beneficiário!', 'error');
	}
};

const getHealthPlans = async () => {
	try {
		const { data } = await $api('/api/admin/plan/get-all');
		healthPlans = data;
	} catch (error) {
		setAlert('Erro ao carregar planos de saúde!', 'error');
	}
};

getHealthPlans();

</script>

<style></style>