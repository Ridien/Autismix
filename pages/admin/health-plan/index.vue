<template>
	<v-container>
		<v-row no-gutters justify="center">
			<v-col cols="10">
				<p class="text-h5 text-textDefault">Gerenciar Planos de Saúde</p>
				<v-row no-gutters justify="end">
					<v-btn class="ml-4 my-4" color="success" to="/admin/health-plan/create">Criar Plano</v-btn>
				</v-row>
				<v-data-table :headers="headers" :items="healthPlans" :items-per-page="5" class="elevation-1">
					<template #item.telefone="{ item }">
						{{ formatPhoneNumber(item) }}
					</template>
					<template #item.actions="{ item }">
						<v-row no-gutters justify="start" align="center">
							<v-tooltip location="top" color="primary">
								<template v-slot:activator="{props }">
									<v-btn size="36" v-bind="props" color="primary" :to="'/admin/health-plan/' + item.id">
										<v-icon>mdi-pencil</v-icon>
									</v-btn>
								</template>
								<span>Editar</span>
							</v-tooltip>
							<v-tooltip location="top" color="primary">
								<template v-slot:activator="{ props }">
									<v-btn @click="setHealthPlanToDelete(item.id)" size="36" v-bind="props" class="ml-2" icon color="error">
										<v-icon>mdi-delete</v-icon>
									</v-btn>
								</template>
								<span>Excluir</span>
							</v-tooltip>
							
						</v-row>
					</template>
				</v-data-table>
			</v-col>
		</v-row>
		<!--Modal de confirmação de deleção-->
		<v-dialog v-model="dialog" width="500">
			<v-card rounded="lg">
				<v-card-title class="text-h5 grey lighten-2">
					Confirmação
				</v-card-title>
				<v-card-text>
					Tem certeza que deseja excluir este plano de saúde?
				</v-card-text>
				<v-card-actions>
					<v-spacer></v-spacer>
					<v-btn color="blue darken-1" @click="dialog = false">Cancelar</v-btn>
					<v-btn color="blue darken-1" @click="deleteHealthPlan">Confirmar</v-btn>
				</v-card-actions>
			</v-card>
		</v-dialog>
	</v-container>
</template>

<script setup lang="ts">
const alertsStore = useAlertStore()

definePageMeta({
	layout: 'admin'
})
const { $api } = useNuxtApp()
const healthPlans = ref<any[]>([])

const setAlert = function (message: string, type: 'success' | 'error' | 'info') {
	alertsStore.addAlert(message, type)
};

const dialog = ref(false)
const healthPlanToDelete = ref('')

const headers = [
	{
		title: 'Nome',
		value: 'nome_plano',
		sortable: true
	},
	{
		title: 'Email',
		value: 'email'
	},
	{
		title: 'Telefone',
		value: 'telefone'
	},
	{
		title: 'Ações',
		value: 'actions',
		sortable: false
	}
]

const formatPhoneNumber = (item: any) => {
	const phoneNumber = item.telefone
	if (!phoneNumber) return ''
	if(phoneNumber.length === 10) {
		const formattedNumberTen = phoneNumber.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3')
		return formattedNumberTen
	}
	const formattedNumber = phoneNumber.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3')
	return formattedNumber
}
const setHealthPlanToDelete = (item: string) => {
	healthPlanToDelete.value = item
	dialog.value = true
}

const getAllHealthPlans = async () => {
	const { data } = await $api('/api/admin/plan/get-all')
	if (data) {
		healthPlans.value = data 
	}
}

const deleteHealthPlan = async () => {
	try {
		await $api(`/api/admin/plan/delete/${healthPlanToDelete.value}`, {
			method: 'DELETE'
		})
		dialog.value = false
		await getAllHealthPlans()
		setAlert('Plano de saúde excluído com sucesso', 'success')
	} catch (error: any) {
		console.log(error)
	}
}
getAllHealthPlans()

</script>
