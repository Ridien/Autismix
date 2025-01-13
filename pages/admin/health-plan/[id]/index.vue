<template>
	<v-container>

		<v-row no-gutters justify="center">
			<v-col cols="8">
				<v-card color="primary" class="elevation-1">
					<div class="mx-2 text-grey" style="position: absolute; right: 0;">
						{{ healthPlan.id }}
					</div>
					<v-row no-gutters justify="center" class="my-4">
						<p class="text-h5 text-textDefault">
							Editar Plano de Saúde
						</p>
					</v-row>
					<v-row no-gutters justify="center" class="my-4">
						<v-col cols="10">
							<edit-field @changed="hasChange = true" v-model:value="healthPlan.nome_plano" title="Nome do plano de saúde" />
							<edit-field @changed="hasChange = true" v-model:value="healthPlan.email" title="Email" />
							<edit-field @changed="hasChange = true" v-model:value="healthPlan.endereco" title="Endereço" />
							<edit-field @changed="hasChange = true" v-model:value="healthPlan.telefone" title="Telefone" />
							<edit-field @changed="hasChange = true" v-model:value="healthPlan.responsavel_plano" title="Responsável" />
							<v-row no-gutters align="center" class="my-2">
								<p class="body-1 text-textDefault">Data de criação:</p>
								<p class="body-1 mx-5">{{ new Timestamp(healthPlan.created_at._seconds,
									healthPlan.created_at._nanoseconds).toDate() || healthPlan.created_at }}</p>
							</v-row>
							<v-row no-gutters align="center" class="my-2">
								<p class="body-1 text-textDefault">Data de atualização:</p>
								<p class="body-1 mx-5">{{ new Timestamp(healthPlan.updated_at._seconds,
									healthPlan.updated_at._nanoseconds).toDate() || healthPlan.updated_at }}</p>
							</v-row>
						</v-col>
					</v-row>
					<v-row no-gutters justify="center" class="my-4">
						<v-col cols="3">
							<v-btn v-if="hasChange" @click="editHealthPlan" block color="success">Salvar</v-btn>
						</v-col>
					</v-row>
				</v-card>

			</v-col>
		</v-row>
	</v-container>
</template>

<script setup lang="ts">
const alertsStore = useAlertStore()
const setAlert = function (message: string, type: 'success' | 'error' | 'info') {
	alertsStore.addAlert(message, type)
};

import { Timestamp } from 'firebase/firestore'
definePageMeta({
	layout: 'admin'
})
const route = useRoute()
const { $api } = useNuxtApp()
const showEditNameButton = ref(false)
const isEditingName = ref(false)
const newName = ref('')
const hasChange = ref(false)
const healthPlan = reactive({
	created_at: {
		_seconds: 0,
		_nanoseconds: 0
	},
	email: '',
	endereco: '',
	id: '',
	nome_plano: '',
	responsavel_plano: '',
	telefone: '',
	updated_at: {
		_seconds: 0,
		_nanoseconds: 0
	}
})


const fetchHealthPlan = async () => {
	const response = await $api(`/api/admin/plan/get/${route.params.id}`)
	if (response && response.data) {
		Object.assign(healthPlan, response.data)
	}
}

fetchHealthPlan()

const editHealthPlan = async () => {
	try {
		await $api(`/api/admin/plan/update/${route.params.id}`, {
			method: 'PUT',
			body: healthPlan,
		})
		hasChange.value = false
		setAlert('Plano de saúde editado com sucesso', 'success')
		fetchHealthPlan()
	} catch (error: any) {
		setAlert(error.data.message, 'error')
		console.log(error)
	}
}

</script>
