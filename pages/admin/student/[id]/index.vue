<template>
    <v-container>
        <v-form v-model="valid" ref="form">
            <v-row no-gutters justify="center">
                <v-col cols="6">
                    <v-text-field v-model="student.nome_completo" label="Nome do Estudante" :rules="requiredRules"
                        required></v-text-field>
                    <v-text-field v-mask="'##/##/####'" v-model="student.data_nascimento" label="Data de Nascimento"
                        :rules="requiredRules" required></v-text-field>
                    <v-text-field v-mask="'(##) #####-####'" v-model="student.contato" label="Contato (Telefone)"
                        :rules="requiredRules" required></v-text-field>
                    <v-textarea v-model="student.diagnostic" label="Diagnóstico" :rules="requiredRules"
                        required></v-textarea>
                    <v-text-field v-model="student.student_description" label="Descrição do Estudante"></v-text-field>
                    <v-text-field v-model="student.school_grade" label="Série/Ano" :rules="requiredRules"
                        required></v-text-field>
                    <p v-if="teachers.length > 0">Professor Regente</p>
                    <v-autocomplete clearable v-if="teachers.length > 0" v-model="mainTeacher.id" :items="teachers"
                        item-title="person.nome_completo" item-value="id" label="Professores"></v-autocomplete>
                    <p v-if="teachers.length > 0">Professor Apoio</p>
                    <v-autocomplete clearable v-if="teachers.length > 0" v-model="supportTeacher.id" :items="teachers"
                        item-title="person.nome_completo" item-value="id" label="Professores"></v-autocomplete>
                    <p v-if="teachers.length > 0">Coordenador</p>
                    <v-autocomplete clearable v-if="teachers.length > 0" v-model="coordinator.id" :items="teachers"
                        item-title="person.nome_completo" item-value="id" label="Professores"></v-autocomplete>
                    <v-select v-if="false && !useRoute().query.schoolId" v-model="student.school_id" :items="schools"
                        item-title="nome" item-value="id" label="Escola" :rules="requiredRules" required></v-select>
                    <v-btn :disabled="!valid" color="success" @click="submit">Salvar</v-btn>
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
const requiredRules = [
    (v: string) => !!v || 'Campo obrigatório'
];
const emailRules = [(v: string) => /.+@.+/.test(v) || 'Email inválido'];

let student = reactive({
    nome_completo: '',
    data_nascimento: '',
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

const mainTeacher = ref<any>({
    id: null,
    teacher_type: 'regente'
})
const supportTeacher = ref<any>({
    id: null,
    teacher_type: 'apoio'
})

const coordinator = ref<any>({
    id: null,
    teacher_type: 'coordenador'
})

const getTeachers = () => {
    const teachers = []
    if (mainTeacher.value.id) {
        teachers.push(mainTeacher.value)
    }
    if (supportTeacher.value.id) {
        teachers.push(supportTeacher.value)
    }
    if (coordinator.value.id) {
        teachers.push(coordinator.value)
    }
    return teachers
}

const submit = async () => {
    if (!form.value.validate()) return;
    try {
        await $api('/api/admin/student/patch/'+route.params.id, {
            method: 'PATCH',
            body: {
                student_id: route.params.id,
                student: {
                    ...student,
                    teachers: getTeachers()
                }
            }
        })
        setAlert('Estudante atualizado com sucesso!', 'success');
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

const getStudentData = async () => {
    const response = await $api(`/api/admin/student/get/${route.params.id}`, {
        method: 'GET'
    })
    student.nome_completo = response.data?.nome_completo || ''
    student.data_nascimento = response.data?.data_nascimento || ''
    student.contato = response.data?.contato || ''
    student.diagnostic = response.data?.diagnostic || ''
    student.school_id = response.data?.school_id || ''
    student.student_description = response.data?.student_description || ''
    student.school_grade = response.data?.school_grade || ''
    for(const teacher of response.data?.teachers || []) {
        if(teacher.teacher_type === 'regente') {
            mainTeacher.value.id = teacher.id
        }
        if(teacher.teacher_type === 'apoio') {
            supportTeacher.value.id = teacher.id
        }
        if(teacher.teacher_type === 'coordenador') {
            coordinator.value.id = teacher.id
        }
    }

}



getSchools();
const fetchTeachersFromSchool = async () => {
    const response = await $api(`/api/admin/school/${student.school_id}/teacher/get-all`)
    if (response && response.data) {
        teachers.value = response.data
    }
}

const getData = async () => {
    try {
        await getStudentData()
        if (student.school_id) {
            await fetchTeachersFromSchool()
        }
    } catch (error) {
        
    }
}

getData()
</script>
