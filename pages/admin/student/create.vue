<template>
    <v-container>
        <v-form v-model="valid" ref="form">
            <v-row no-gutters justify="center">
                <v-col cols="6">
                    <v-text-field v-model="student.nome_completo" label="Nome do Estudante" :rules="requiredRules"
                        required></v-text-field>
                    <v-text-field v-model="student.data_nascimento" label="Data de Nascimento" type="date"
                        :rules="requiredRules" required></v-text-field>
                    <v-text-field v-model="student.contato" label="Contato (Telefone)" :rules="requiredRules"
                        required></v-text-field>
                    <v-textarea v-model="student.diagnostic" label="Diagnóstico" :rules="requiredRules"
                        required></v-textarea>
                    <v-text-field v-model="student.student_description" label="Descrição do Estudante"></v-text-field>
                    <v-text-field v-model="student.school_grade" label="Série/Ano" :rules="requiredRules"
                        required></v-text-field>
                    <v-autocomplete v-if="teachers.length > 0" multiple v-model="student.teachers" :items="teachers" item-title="person.nome_completo" item-value="id" label="Professores"></v-autocomplete>

                    <v-select v-if="!useRoute().query.schoolId" v-model="student.school_id" :items="schools" item-title="nome" item-value="id" label="Escola"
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
const route = useRoute()
const setAlert = function (message: string, type: 'success' | 'error' | 'info') {
    alertsStore.addAlert(message, type)
};

const valid = ref(false);
const form = ref<any>(null);
const requiredRules = [(v: string) => !!v || 'Campo obrigatório'];
const emailRules = [(v: string) => /.+@.+/.test(v) || 'Email inválido'];

let student = reactive({
    nome_completo: '',
    data_nascimento: null,
    contato: '',
    diagnostic: '',
    school_id: '',
    teachers: [],
    student_description: '',
    school_grade: '',
    created_at: null,
    updated_at: null,
});

const teachers = ref<any[]>([]);
const schools = ref<any[]>([]);


const submit = async () => {
    if (!form.value.validate()) return;
    try {
        await $api('/api/admin/student/create', {
            method: 'POST',
            body: { ...student }
        });
        setAlert('Estudante cadastrado com sucesso!', 'success');
    } catch (error) {
        setAlert('Erro ao cadastrar estudante!', 'error');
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
const fetchTeachersFromSchool = async () => {
    const response = await $api(`/api/admin/school/${route.query.schoolId}/teacher/get-all`)
    if (response && response.data) {
        teachers.value = response.data
    }
}

if(useRoute().query.schoolId) {
    student.school_id = String(useRoute()?.query?.schoolId) || ''
    fetchTeachersFromSchool()
}

</script>
