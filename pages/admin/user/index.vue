<template>
	<v-container>
		<v-row no-gutters justify="center">
			<v-col cols="10">
				<p class="text-h5 text-primary my-5">Gerenciar Usuários</p>
				<v-data-table :headers="headers" :items="users" :items-per-page="20" class="elevation-1">
					<template #item.roles="{ item }">
						<p v-if="item.is_coordinator">Coordenador de Escola</p>
						<p v-if="item.is_admin">Administrador</p>
					</template>
					<template #item.actions="{ item }">
						<v-row no-gutters justify="start" align="center">
							<v-tooltip location="top" color="primary">
								<template v-slot:activator="{ props }">
									<v-btn size="36" v-bind="props" color="primary"
										@click="editRoles = true; currentUser = item; currentUserIsAdmin = item.is_admin; getComplementaryData(currentUser)">
										<v-icon>mdi-pencil</v-icon>
									</v-btn>
								</template>
								<span>Editar Papéis</span>
							</v-tooltip>
						</v-row>
					</template>
				</v-data-table>
			</v-col>
		</v-row>
		<v-dialog v-model="editRoles" width="900" persistent>
			<v-card rounded="lg">
				<v-row no-gutters class="pa-5">
					<v-col cols="12">
						<p class="text-primary text-h5">Edição de papéis de usuário {{ currentUser.email }}</p>
						<v-checkbox color="primary" label="Administrador" v-model="currentUserIsAdmin"></v-checkbox>
						<v-btn v-if="!currentUser.is_coordinator && !registerCoordinator" class="mb-5" color="primary"
							variant="outlined" @click="registerCoordinator = true">Cadastrar Coordenador</v-btn>
						<v-row v-if="registerCoordinator || currentUser.is_coordinator" no-gutters>
							<v-col cols="12">
								<v-autocomplete item-title="nome" item-value="id" :items="schools" label="Escola"
									v-model="currentUserCoordinatorData.school_id"></v-autocomplete>
							</v-col>
						</v-row>
						<v-row justify="end" no-gutters>
							<v-btn color="white" class="text-blue mr-2" @click="editRoles = false">Cancelar</v-btn>
							<v-btn color="primary" class="ml-2" @click="saveUserRoles()">Confirmar</v-btn>
						</v-row>
					</v-col>
				</v-row>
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
const users = ref<any[]>([])
const schools = ref<any[]>([])

const setAlert = function (message: string, type: 'success' | 'error' | 'info') {
	alertsStore.addAlert(message, type)
};

const editRoles = ref(false)
const currentUser = ref<any>({})
const currentUserIsAdmin = ref(false)
const registerCoordinator = ref(false)
const currentUserCoordinatorData = ref<any>({})



const headers = [
	{
		title: 'Id',
		value: 'id',
		sortable: true
	},
	{
		title: 'Email',
		value: 'email'
	},
	{
		title: 'Papéis',
		value: 'roles'
	},
	{
		title: 'Ações',
		value: 'actions',
		sortable: false
	}
]

const getAllUsers = async () => {
	try {
		const { data } = await $api('/api/admin/user/get-all')
		if (data) {
			users.value = data
		}
	} catch (error) {

	}

}

const getAllSchools = async () => {
	const { data } = await $api('/api/admin/school/get-all')
	if (data) {
		schools.value = data
	}
}

const saveUserRoles = async () => {
	if(!currentUser.value.id) {
		setAlert('Usuário não encontrado', 'error')
		return
	}
	
	await $api('/api/admin/user/'+ currentUser.value.id, {
		method: 'PATCH',
		body: {
			userId: currentUser.value.id,
			is_admin: currentUserIsAdmin.value
		}
	})

	if (registerCoordinator.value) {
		try {
			await $api('/api/admin/coordinator/create', {
				method: 'POST',
				body: {
					user_id: currentUser.value.id,
					school_id: currentUserCoordinatorData.value.school_id
				}
			})
			setAlert('Coordenador cadastrado com sucesso', 'success')
			
		} catch (error) {
			setAlert('Erro ao cadastrar coordenador', 'error')
		}
	} else if (currentUser.value.is_coordinator) {
		try {
			await $api(`/api/admin/coordinator/patch/${currentUser.value.id}`, {
				method: 'PATCH',
				body: {
					school_id: currentUserCoordinatorData.value.school_id
				}
			})
			setAlert('Coordenador editado com sucesso', 'success')
		} catch (error) {
			setAlert('Erro ao editar coordenador', 'error')
		}
	}
	editRoles.value = false
	registerCoordinator.value = false
	await getAllUsers()

}

const getComplementaryData = async (user: any) => {
	if (user.is_coordinator) {
		try {
			const { data } = await $api(`/api/admin/coordinator/get/${user.id}`)
			if (data) {
				currentUserCoordinatorData.value = data
			}
		} catch (error) {
			console.log(error)
		}
	}
}

getAllUsers()
getAllSchools()

</script>
