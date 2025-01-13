<template>
    <v-container>
        <v-form v-model="valid" ref="form">
            <v-row no-gutters justify="center">
                <v-col cols="6">
                    <v-text-field v-model="teacher.nome_completo" label="Nome do Professor" :rules="requiredRules"
                        required></v-text-field>
                    <v-text-field v-model="teacher.cpf" label="CPF" :rules="requiredRules" required></v-text-field>
                    <v-text-field v-model="teacher.data_nascimento" label="Data de Nascimento" type="date"
                        :rules="requiredRules" required></v-text-field>
                    <v-text-field v-model="teacher.contato" label="Contato (Telefone)" :rules="requiredRules"
                        required></v-text-field>
                    <v-select v-if="!useRoute().query.schoolId" v-model="teacher.school_id" :items="schools" item-title="nome" item-value="id" label="Escola"
                        :rules="requiredRules" required></v-select>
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

let teacher = reactive({
    nome_completo: '',
    cpf: '',
    data_nascimento: null,
    contato: '',
    school_id: '',
    created_at: null,
    updated_at: null,
});


const schools = ref<any[]>([]);


const submit = async () => {
    if (!form.value.validate()) return;
    try {
        await $api('/api/admin/teacher/create', {
            method: 'POST',
            body: { ...teacher }
        });
        setAlert('Professor cadastrado com sucesso!', 'success');
    } catch (error) {
        setAlert('Erro ao cadastrar professor!', 'error');
    }
};

const getSchools = async () => {
    try {
        const { data } = await $api('/api/admin/school/get-all');
        schools.value = data;
    } catch (error) {
        setAlert('Erro ao carregar escolas!', 'error');
    }
};

getSchools();


if(useRoute().query.schoolId) {
    teacher.school_id = String(useRoute()?.query?.schoolId) || ''
}

</script>
