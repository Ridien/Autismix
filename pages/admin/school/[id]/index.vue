<template>
    <div>
        <v-container>
            <v-row no-gutters justify="center">
                <div style="width: 50px;" class="mr-n1">
                    <IconTab v-model="currentTab" :tabs="[
                        { icon: 'mdi-information' },
                        { icon: 'mdi-account' },
                        { icon: 'mdi-account-school' }
                    ]" />
                </div>
                <v-col cols="11">
                    <v-card color="primary-light" flat min-height="85vh" v-if="currentTab === 0">
                        <div class="mx-2 text-grey" style="position: absolute; right: 0;">
                            ID: {{ school.id }}
                        </div>
                        <v-row class="py-8" justify="center" no-gutters>

                            <v-col class="bg-white" cols="11">
                                <v-row no-gutters justify="center" class="my-4">
                                    <v-col cols="11">
                                        <p class="text-h5 text-textDefault">
                                            <edit-field v-model:value="school.nome" title="" />
                                        </p>
                                    </v-col>
                                </v-row>
                                <v-row no-gutters justify="center">
                                    <v-col cols="11" class="my-8">
                                        <p class="font-weight-bold text-textDefault mb-6">Informações Básicas
                                        </p>
                                        <edit-field v-model:value="school.cnpj" title="CNPJ" />
                                        <edit-field v-model:value="school.telefone" title="Telefone" />
                                        <edit-field v-model:value="school.email" title="Email" />
                                        <edit-field v-model:value="school.responsavel" title="Responsável" />
                                    </v-col>
                                    <v-divider></v-divider>
                                    <v-col cols="11" class="my-8">
                                        <p class="font-weight-bold text-textDefault mb-6">Endereço</p>
                                        <edit-field v-model:value="school.endereco.cep" title="CEP" />
                                        <edit-field v-model:value="school.endereco.logradouro" title="Logradouro" />
                                        <edit-field v-model:value="school.endereco.complemento" title="Complemento" />
                                        <edit-field v-model:value="school.endereco.numero" title="Número" />
                                        <edit-field v-model:value="school.endereco.bairro" title="Bairro" />
                                        <edit-field v-model:value="school.endereco.localidade" title="Cidade" />
                                        <edit-field v-model:value="school.endereco.uf" title="UF" />
                                    </v-col>
                                </v-row>
                            </v-col>
                        </v-row>

                    </v-card color="primary">
                    <v-card color="primary-light" flat min-height="85vh" v-else-if="currentTab === 1">
                        <v-row class="py-8" justify="center" no-gutters>
                            <v-col cols="11">
                                <v-row justify="end" no-gutters>
                                    <v-btn :to="`/admin/student/create?schoolId=${school.id}`" color="green" class="my-5">Criar Estudante</v-btn>
                                </v-row>
                                <v-data-table :headers="headers" :items="students" :items-per-page="5"
                                    class="elevation-1">
                                    <template #item.created_at="{ item }">
                                        {{ formatDate(new Timestamp(item.created_at._seconds,
                                            item.created_at._nanoseconds).toDate()) }}
                                    </template>
                                    <template #item.updated_at="{ item }">
                                        {{ formatDate(new Timestamp(item.updated_at._seconds,
                                            item.updated_at._nanoseconds).toDate()) }}
                                    </template>
                                    <template #item.actions="{ item }">
                                        <v-row no-gutters>
                                            <v-tooltip location="top">
                                                <template v-slot:activator="{ props }">
                                                    <v-btn color="primary" v-bind="props" class="ma-2" small icon
                                                        :to="`/admin/student/${item.id}/case-study/create`">
                                                        <v-icon class="text-white">mdi-file-document</v-icon>
                                                    </v-btn>
                                                </template>
                                                <span>Criar Estudo de Caso</span>
                                            </v-tooltip>
                                            <v-tooltip location="top">
                                                <template v-slot:activator="{ props }">
                                                    <v-btn color="white" v-bind="props" class="ma-2" small icon
                                                        :to="`/admin/student/${item.id}/pei/create`">
                                                        <v-icon class="text-secondary">mdi-file-star-outline</v-icon>
                                                    </v-btn>
                                                </template>
                                                <span>Criar Pei</span>
                                            </v-tooltip>
                                            <v-tooltip location="top">
                                                <template v-slot:activator="{ props }">
                                                    <v-btn variant="outlined" color="primary" v-bind="props" class="ma-2" small icon
                                                        :to="`/admin/student/${item.id}`">
                                                        <v-icon class="primary">mdi-account-edit</v-icon>
                                                    </v-btn>
                                                </template>
                                                <span>Visualizar e Editar</span>
                                            </v-tooltip>
                                        </v-row>
                                    </template>
                                </v-data-table>
                            </v-col>
                        </v-row>
                    </v-card>
                    <v-card color="primary-light" flat min-height="85vh" v-else-if="currentTab === 2">
                        <v-row class="py-8" justify="center" no-gutters>
                            <v-col cols="11">
                                <v-row justify="end" no-gutters>
                                    <v-btn :to="`/admin/teacher/create?schoolId=${school.id}`" color="green" class="my-5">Criar Professor</v-btn>
                                </v-row>
                                <v-data-table :headers="headers_teacher" :items="teachers" :items-per-page="5"
                                    class="elevation-1">
                                    <template #item.created_at="{ item }">
                                        {{ formatDate(new Timestamp(item.created_at._seconds,
                                            item.created_at._nanoseconds).toDate()) }}
                                    </template>
                                    <template #item.updated_at="{ item }">
                                        {{ formatDate(new Timestamp(item.updated_at._seconds,
                                            item.updated_at._nanoseconds).toDate()) }}
                                    </template>
                                    <template #item.actions="{ item }">
                                    </template>
                                </v-data-table>
                            </v-col>
                        </v-row>
                    </v-card>
                </v-col>
            </v-row>
        </v-container>
    </div>
</template>

<script lang="ts" setup>
import { Timestamp } from 'firebase/firestore'

definePageMeta({
    layout: 'admin'
})
const currentTab = ref(0)
const { $api } = useNuxtApp()
const route = useRoute()
const students = ref<any[]>([])
const teachers = ref<any[]>([])
const headers = [
    {
        title: 'Nome',
        value: 'person.nome_completo',
        sortable: true
    },
    {
        title: "Série",
        value: 'school_grade',
        sortable: true
    },
    {
        title: 'Data de criação',
        value: 'created_at',
        sortable: true
    },
    {
        title: 'Data de atualização',
        value: 'updated_at',
        sortable: true
    },
    {
        title: 'Ações',
        value: 'actions',
        justify: 'center',
        sortable: false
    }
]
const headers_teacher = [
    {
        title: 'Nome',
        value: 'person.nome_completo',
        sortable: true
    },
    {
        title: 'Data de criação',
        value: 'created_at',
        sortable: true
    },
    {
        title: 'Data de atualização',
        value: 'updated_at',
        sortable: true
    },
    {
        title: 'Ações',
        value: 'actions',
        justify: 'center',
        sortable: false
    }
]

const school = reactive({
    created_at: {
        _seconds: 0,
        _nanoseconds: 0
    },
    updated_at: {
        _seconds: 0,
        _nanoseconds: 0
    },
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
    id: ''
})


const fetchSchool = async () => {
    const response = await $api(`/api/admin/school/get/${route.params.id}`)
    if (response && response.data) {
        Object.assign(school, response.data)
    }
}

const fetchStudentsFromSchool = async () => {
    const response = await $api(`/api/admin/school/${route.params.id}/student/get-all`)
    if (response && response.data) {
        students.value = response.data
    }
}

const fetchTeachersFromSchool = async () => {
    const response = await $api(`/api/admin/school/${route.params.id}/teacher/get-all`)
    if (response && response.data) {
        teachers.value = response.data
    }
}

const formatDate = (date: Date) => {
    return date.toLocaleDateString('pt-BR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    })
}

fetchSchool()
fetchStudentsFromSchool()
fetchTeachersFromSchool()

</script>

<style scoped lang="scss">
.icon-container--not-selected {
    background-color: rgb(var(--v-theme-primary-dark));

    &:hover {
        background-color: rgb(var(--v-theme-primary-light))
    }
}

.icon-container-selected {
    background-color: rgb(var(--v-theme-primary));
}

.icon-container {
    border-radius: 10px 0 0 10px;
    z-index: 9;
    width: 48px;
    height: 48px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
}

</style>