<template>
    <div>
        <v-container>
            <v-row no-gutters justify="center">
                <div style="width: 50px;" class="mr-n1">
                    <IconTab v-model="currentTab" :tabs="[
                        { icon: 'mdi-information' },
                        { icon: 'mdi-account' },
                    ]" />
                </div>
                <v-col cols="11">
                    <v-card color="primary" flat min-height="85vh" v-if="currentTab === 0">
                        <div class="mx-2 text-grey" style="position: absolute; right: 0;">
                            ID: {{ clinic.id }}
                        </div>
                        <v-row class="py-8" justify="center" no-gutters>

                            <v-col class="bg-primary-light" cols="11">

                                <v-row no-gutters justify="center" class="my-4">
                                    <v-col cols="11">
                                        <p class="text-h5 text-textDefault">
                                            <edit-field v-model:value="clinic.nome" title="" />
                                        </p>
                                    </v-col>
                                </v-row>
                                <v-row no-gutters justify="center">
                                    <v-col cols="11" class="my-8">
                                        <p class="font-weight-bold text-textDefault mb-6">Informações Básicas
                                        </p>
                                        <edit-field v-model:value="clinic.cnpj" title="CNPJ" />
                                        <edit-field v-model:value="clinic.telefone" title="Telefone" />
                                        <edit-field v-model:value="clinic.email" title="Email" />
                                        <edit-field v-model:value="clinic.responsavel" title="Responsável" />
                                    </v-col>
                                    <v-divider></v-divider>
                                    <v-col cols="11" class="my-8">
                                        <p class="font-weight-bold text-textDefault mb-6">Endereço</p>
                                        <edit-field v-model:value="clinic.endereco.cep" title="CEP" />
                                        <edit-field v-model:value="clinic.endereco.logradouro" title="Logradouro" />
                                        <edit-field v-model:value="clinic.endereco.complemento" title="Complemento" />
                                        <edit-field v-model:value="clinic.endereco.numero" title="Número" />
                                        <edit-field v-model:value="clinic.endereco.bairro" title="Bairro" />
                                        <edit-field v-model:value="clinic.endereco.localidade" title="Cidade" />
                                        <edit-field v-model:value="clinic.endereco.uf" title="UF" />
                                    </v-col>
                                </v-row>
                            </v-col>
                        </v-row>

                    </v-card color="primary">
                    <v-card color="primary" flat min-height="85vh" v-else>
                        <v-row class="mt-8" no-gutters justify="center">
                            <v-col cols="10">
                                <p class="text-h5 text-textDefault">
                                    Beneficiarios
                                </p>
                                <v-row no-gutters align="center">
                                    <v-autocomplete item-title="nome_completo" item-value="id"
                                        v-model="beneficiariosToAdd" :items="beneficiarios" label="Beneficiários" chips
                                        multiple>
                                    </v-autocomplete>
                                    <v-btn @click="addBeneficiariesToClinic">
                                        Adicionar
                                    </v-btn>
                                </v-row>
                            </v-col>
                        </v-row>
                    </v-card>
                </v-col>
            </v-row>
        </v-container>
    </div>
</template>

<script lang="ts" setup>
definePageMeta({
    layout: 'admin'
})
const currentTab = ref(0)
const { $api } = useNuxtApp()
const route = useRoute()
let beneficiariosToAdd = ref<any[]>([])
const beneficiarios = ref<any[]>([])

const fetchBeneficiarios = async () => {
    const response = await $api('/api/admin/beneficiary/get-all')
    if (response && response.data) {
        beneficiarios.value = response.data
    }
}

fetchBeneficiarios()

const clinic = reactive({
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


const fetchClinic = async () => {
    const response = await $api(`/api/admin/clinic/get/${route.params.id}`)
    if (response && response.data) {
        Object.assign(clinic, response.data)
    }
}

fetchClinic()

const addBeneficiariesToClinic = async () => {
    const { data } = await $api('/api/admin/clinic/add-beneficiaries', {
        method: 'POST',
        body: {
            clinicId: clinic.id,
            beneficiaries: beneficiariosToAdd.value
        }
    })
    console.log(data)
}


const fetchBeneficiariesByClinicId = async () => {
    const { data } = await $api(`/api/admin/clinic/get/${route.params.id}/beneficiaries`)
    if (data) {
        console.log(data)
    }
}

fetchBeneficiariesByClinicId()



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