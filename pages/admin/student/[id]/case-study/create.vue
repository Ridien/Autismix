<template>
    <v-row justify="center" no-gutters>
        <v-col cols="10">
            <v-card color="primary" class="pa-5">
                <div class="bg-white class pa-5">
                    <p class="text-h4 text-textDefault mb-6">Estudo de Caso de {{ caseStudy.studentData.nome_completo || 'Aluno' }}</p>
                    <v-form>
                        <div v-for="(item, index) in caseStudyForm" :key="index">
                            <p class="text-h6 text-textDefault mb-2">{{ item.fieldTitle }}</p>
                            
                            <v-textarea v-if="item.fieldType === 'text'" v-model="caseStudy.formFields[item.formField]" :rules="item.rules"></v-textarea>
                            <v-radio-group v-if="item.fieldType === 'boolean'" v-model="caseStudy.formFields[item.formField]" :rules="item.rules" class="mb-5">
                                <v-radio :value="'Sim'" label="Sim"></v-radio>
                                <v-radio :value="'Não'" label="Não"></v-radio>
                            </v-radio-group>
                        </div>
                    </v-form>
                    <v-btn color="primary" @click="submit">Salvar</v-btn>
                </div>
            </v-card>
        </v-col>
    </v-row>
</template>

<script lang="ts" setup>
const route = useRoute()
const { $api } = useNuxtApp()
const requiredRules = [(v: string | null) => !!v || 'Campo obrigatório']
const requiredRulesBoolean = [(v: boolean | null) => v !== null || 'Campo obrigatório']
const alertsStore = useAlertStore()
const setAlert = function (message: string, type: 'success' | 'error' | 'info') {
    alertsStore.addAlert(message, type)
};


const caseStudy : { [key: string]: any } = reactive({
    student_id: route.params.id,
    title: 'Estudo  de Caso do estudante ' + route.params.id,
    studentData: {},
    formFields: {
        likesSchool: null,
        likesSchoolAditionalInfo: '',
        hasFriends: null,
        hasFriendsAdditionalInfo: '',
        hasFavoriteFriend: null,
        hasFavoriteFrientAdditionalInfo: '',
        favoriteActivities: '',
        difficulties: '',
        expressesNeedsAndInterests: '',
        asksForHelp: '',
        opinionAboutTeachers: '',
        valuesSchool: '',
        supportingMaterial: '',
        additionalSupportingMaterial: '',
        hiperfocus: '',
        // informações sobre a escola
        schoolInteraction: '',
        activitiesReport: '',
        activitiesAttendanceReport: '',
        challengesWithinSchoolSpace: '',
        currentClinicIntervention: '',
        opinionAboutStudentsExpectations: '',
        performanceEvaluation: '',
        concerns: '',
        schoolCommunityOpinion: '',
        teachersExpectations: '',
        studentPotential: '',
        reasonForAEE: '',
        acessibilityResources: '',
        resourcesEvaluation: '',
        studentInteraction: '',
        staffEvaluation: '',
        // informações sobre a família
        familyEvaluation: '',
        familyIntegration: '',
        familyKnowledgeAboutStudentsRights: '',
        skillsPerceivedByFamily: '',
        familyExpectations: '',
        // informações sobre o social, afetivo, cognitivo, motor, familiar
        //social
        socialInteraction: null,
        socialInitiative: null,
        socialEngagement: null,
        socialCues: null,
        socialInterest: null,
        //afetivo
        affectiveEmotions:  null,
        affectivePositiveReactions: null,
        affectiveSeekingForHelp: null,
        affectiveDiscomfortExperience: null,
        affectiveDiscomfortIntervention: null,
        //cognitivo
        cognitiveInterests: null,
        cognitiveFollowsInstructions: null,
        cognitiveAttention: null,
        cognitiveProblemSolving: null,
        cognitiveVisualSupport: null,
        //motor
        motorSmallObjectsCoordination: null,
        motorGeneralCoordination: null,
        motorSelfCare: null,
        motorPhisicalActivities: null,
        motorRepetitiveBehavior: null,
        //familiar
        familyEngagement: null,
        familyCommunication: null,
        familySupport: null,
        familyCollaboration: null,
        familyOpenness: null
    }
})

const caseStudyForm = reactive([
    {
        fieldTitle: 'O aluno gosta da escola?',
        formField: 'likesSchool',
        fieldType: 'boolean',
        rules: requiredRulesBoolean
    },
    {
        fieldTitle: 'Informações adicionais',
        formField: 'likesSchoolAditionalInfo',
        fieldType: 'text',
        rules: []
    },
    {
        fieldTitle: 'O aluno tem amigos?',
        formField: 'hasFriends',
        fieldType: 'boolean',
        rules: requiredRulesBoolean
    },
    {
        fieldTitle: 'Informações adicionais',
        formField: 'hasFriendsAdditionalInfo',
        fieldType: 'text',
        rules: []
    },
    {
        fieldTitle: 'Tem um colega predileto?',
        formField: 'hasFavoriteFriend',
        fieldType: 'boolean',
        rules: requiredRulesBoolean
    },
    {
        fieldTitle: 'Informações adicionais',
        formField: 'hasFavoriteFrientAdditionalInfo',
        fieldType: 'text',
        rules: []
    },
    {
        fieldTitle: 'Quais as atividades que ele gosta mais de fazer?',
        formField: 'favoriteActivities',
        fieldType: 'text',
        rules: requiredRules
    },
    {
        fieldTitle: 'Para ele, que tarefas são mais difíceis? Por quê?',
        formField: 'difficulties',
        fieldType: 'text',
        rules: requiredRules
    },
    {
        fieldTitle: 'O aluno expressa suas necessidades, desejos e interesses? De que maneira?',
        formField: 'expressesNeedsAndInterests',
        fieldType: 'text',
        rules: requiredRules
    },
    {
        fieldTitle: 'O aluno costuma pedir ajuda aos professores? Por quê? ',
        formField: 'asksForHelp',
        fieldType: 'text',
        rules: requiredRules
    },
    {
        fieldTitle: 'Qual é a opinião do aluno sobre seus professores?',
        formField: 'opinionAboutTeachers',
        fieldType: 'text',
        rules: requiredRules
    },
    {
        fieldTitle: 'Por que ele acha importante vir à escola e estudar nela?',
        formField: 'valuesSchool',
        fieldType: 'text',
        rules: requiredRules
    },
    {
        fieldTitle: 'Cite os apoios que o aluno possui na escola(material pedagógico especializado, equipamentos, informática acessível, intérprete, outros atendimentos).',
        formField: 'supportingMaterial',
        fieldType: 'text',
        rules: requiredRules
    },
    {
        fieldTitle: 'Desejaria ter outros? Quais?',
        formField: 'additionalSupportingMaterial',
        fieldType: 'text',
        rules: [],
    },
    {
        fieldTitle: 'O aluno tem algum gosto especial específico (hiperfoco)?',
        formField: 'hiperfocus',
        fieldType: 'text',
        rules: requiredRules
    },
    {
        fieldTitle: 'O aluno participa de todas as atividades e interage em todos os espaços da escola? Quais são estes espaços? Como? Se não participa, por quê?',
        formField: 'schoolInteraction',
        fieldType: 'text',
        rules: requiredRules
    },
    {
        fieldTitle: 'Das atividades propostas para a turma, quais ele realiza com facilidade e quais ele não realiza ou realiza com dificuldades? Por quê?',
        formField: 'activitiesReport',
        fieldType: 'text',
        rules: requiredRules
    },
    {
        fieldTitle: 'Como é a participação do aluno nas atividades propostas à sua turma? Participa das atividades integralmente, parcialmente ou não participa?',
        formField: 'activitiesAttendanceReport',
        fieldType: 'text',
        rules: requiredRules
    },
    {
        fieldTitle: 'Quais são as necessidades específicas do aluno? Quais são as barreiras impostas pelo ambiente escolar?',
        formField: 'challengesWithinSchoolSpace',
        fieldType: 'text',
        rules: requiredRules
    },
    {
        fieldTitle: 'Que tipo de atendimento educacional e/ou clínico o aluno já recebe e quais são os profissionais envolvidos?',
        formField: 'currentClinicIntervention',
        fieldType: 'text',
        rules: requiredRules
    },
    {
        fieldTitle: 'O que os professores pensam sobre interesses e expectativas do aluno em relação à sua formação escolar?',
        formField: 'opinionAboutStudentsExpectations',
        fieldType: 'text',
        rules: requiredRules
    },
    {
        fieldTitle: 'Qual a avaliação que o professor de sala de aula faz sobre o desempenho escolar desse aluno?',
        formField: 'performanceEvaluation',
        fieldType: 'text',
        rules: requiredRules
    },
    {
        fieldTitle: 'Quais as preocupações apontadas pelo professor de sala de aula e quais os apoios que ele sugere para que o aluno atinja os objetivos educacionais traçados para sua turma?',
        formField: 'concerns',
        fieldType: 'text',
        rules: requiredRules
    },
    {
        fieldTitle: 'Como a comunidade escolar percebe a interação do aluno com seus colegas de turma?',
        formField: 'schoolCommunityOpinion',
        fieldType: 'text',
        rules: requiredRules
    },
    {
        fieldTitle: 'Quais as expectativas escolares do professor em relação a esse aluno?',
        formField: 'teachersExpectations',
        fieldType: 'text',
        rules: requiredRules
    },
    {
        fieldTitle: 'Quais são as principais habilidades e potencialidades do aluno, segundo os professores',
        formField: 'studentPotential',
        fieldType: 'text',
        rules: requiredRules
    },
    {
        fieldTitle: 'Qual é o motivo que levou o professor de sala de aula solicitar os serviços do AEE para esse aluno?',
        formField: 'reasonForAEE',
        fieldType: 'text',
        rules: requiredRules
    },
    {
        fieldTitle: 'A escola dispõe de recursos de acessibilidade para o aluno? Quais? Quais os recursos humanos e materiais de que a escola não dispõe e que são necessários para esse aluno?',
        formField: 'acessibilityResources',
        fieldType: 'text',
        rules: requiredRules
    },
    {
        fieldTitle: 'Quem avaliou os recursos utilizados por esse aluno? Eles atendem às suas necessidades?',
        formField: 'resourcesEvaluation',
        fieldType: 'text',
        rules: requiredRules
    },
    {
        fieldTitle: 'Como é o envolvimento afetivo, social da turma com o aluno? Detalhe',
        formField: 'studentInteraction',
        fieldType: 'text',
        rules: requiredRules
    },
    {
        fieldTitle: 'Qual é a opinião da escola (equipe pedagógica, diretor, professores, colegas de turma) sobre seu desenvolvimento escolar?',
        formField: 'staffEvaluation',
        fieldType: 'text',
        rules: requiredRules
    },
    {
        fieldTitle: 'Qual é a opinião da família sobre a vida escolar do aluno?',
        formField: 'familyEvaluation',
        fieldType: 'text',
        rules: requiredRules
    },
    {
        fieldTitle: 'A família se envolve com a escola? Participa de reuniões, de comemorações entre outras atividades da escola?',
        formField: 'familyIntegration',
        fieldType: 'text',
        rules: requiredRules
    },
    {
        fieldTitle: 'Tem consciência dos direitos de seu filho à educação inclusiva? Exige a garantia de seus direitos?',
        formField: 'familyKnowledgeAboutStudentsRights',
        fieldType: 'text',
        rules: requiredRules
    },
    {
        fieldTitle: 'A família identifica habilidades, necessidades e dificuldades na vida pessoal e escolar do aluno? Quais?',
        formField: 'skillsPerceivedByFamily',
        fieldType: 'text',
        rules: requiredRules
    },
    {
        fieldTitle: 'Quais as expectativas da família com relação ao desenvolvimento e escolarização de seu filho?',
        formField: 'familyExpectations',
        fieldType: 'text',
        rules: requiredRules
    },
    {
        fieldTitle: 'O aluno interage com colegas durante atividades em grupo sem mediação constante?',
        formField: 'socialInteraction',
        fieldType: 'boolean',
        rules: requiredRulesBoolean
    },
    {
        fieldTitle: 'Ele consegue iniciar interações sociais espontaneamente?',
        formField: 'socialInitiative',
        fieldType: 'boolean',
        rules: requiredRulesBoolean
    },
    {
        fieldTitle: 'Participa de atividades sociais propostas pela escola quando há estímulos adequados?',
        formField: 'socialEngagement',
        fieldType: 'boolean',
        rules: requiredRulesBoolean
    },
    {
        fieldTitle: 'Consegue esperar sua vez e reagir adequadamente a frustrações em jogos ou atividades sociais?',
        formField: 'socialCues',
        fieldType: 'boolean',
        rules: requiredRulesBoolean
    },
    {
        fieldTitle: 'Demonstra interesse em compartilhar experiências ou prefere interações mais limitadas?',
        formField: 'socialInterest',
        fieldType: 'boolean',
        rules: requiredRulesBoolean
    },
    {
        fieldTitle: 'O aluno demonstra emoções básicas, como alegria ou frustração, de forma clara?',
        formField: 'affectiveEmotions',
        fieldType: 'boolean',
        rules: requiredRulesBoolean
    },
    {
        fieldTitle: 'Reage positivamente a elogios e estímulos motivacionais?',
        formField: 'affectivePositiveReactions',
        fieldType: 'boolean',
        rules: requiredRulesBoolean
    },
    {
        fieldTitle: 'Busca apoio emocional quando enfrenta dificuldades?',
        formField: 'affectiveSeekingForHelp',
        fieldType: 'boolean',
        rules: requiredRulesBoolean
    },
    {
        fieldTitle: 'Fica desregulado emocionalmente com mudanças na rotina escolar?',
        formField: 'affectiveDiscomfortExperience',
        fieldType: 'boolean',
        rules: requiredRulesBoolean
    },
    {
        fieldTitle: 'Consegue se acalmar sozinho ou com ajuda mínima após momentos de desregulação?',
        formField: 'affectiveDiscomfortIntervention',
        fieldType: 'boolean',
        rules: requiredRulesBoolean
    },
    {
        fieldTitle: 'O aluno demonstra interesse em aprender coisas novas ou explorar áreas de interesse específico?',
        formField: 'cognitiveInterests',
        fieldType: 'boolean',
        rules: requiredRulesBoolean
    },
    {
        fieldTitle: 'Consegue compreender e seguir instruções simples sem mediação constante?',
        formField: 'cognitiveFollowsInstructions',
        fieldType: 'boolean',
        rules: requiredRulesBoolean
    },
    {
        fieldTitle: 'Mantém a atenção nas atividades propostas por períodos adequados à sua idade?',
        formField: 'cognitiveAttention',
        fieldType: 'boolean',
        rules: requiredRulesBoolean
    },
    {
        fieldTitle: 'Resolve problemas simples de forma independente ou com suporte mínimo?',
        formField: 'cognitiveProblemSolving',
        fieldType: 'boolean',
        rules: requiredRulesBoolean
    },
    {
        fieldTitle: 'Aprende melhor com suporte visual do que com instruções apenas verbais?',
        formField: 'cognitiveVisualSupport',
        fieldType: 'boolean',
        rules: requiredRulesBoolean
    },
    {
        fieldTitle: 'O aluno apresenta coordenação motora fina suficiente para segurar lápis ou manipular objetos pequenos?',
        formField: 'motorSmallObjectsCoordination',
        fieldType: 'boolean',
        rules: requiredRulesBoolean
    },
    {
        fieldTitle: 'Demonstra coordenação motora grossa para correr, pular ou subir escadas?',
        formField: 'motorGeneralCoordination',
        fieldType: 'boolean',
        rules: requiredRulesBoolean
    },
    {
        fieldTitle: 'Realiza tarefas de autocuidado, como vestir-se ou abrir lancheiras, de forma independente?',
        formField: 'motorSelfCare',
        fieldType: 'boolean',
        rules: requiredRulesBoolean
    },
    {
        fieldTitle: 'Participa de atividades físicas ou recreativas sem sinais de cansaço excessivo?',
        formField: 'motorPhisicalActivities',
        fieldType: 'boolean',
        rules: requiredRulesBoolean
    },
    {
        fieldTitle: 'Apresenta comportamentos motores repetitivos ou resistência a novos desafios motores?',
        formField: 'motorRepetitiveBehavior',
        fieldType: 'boolean',
        rules: requiredRulesBoolean
    },
    {
        fieldTitle: 'A família participa de reuniões e eventos relacionados ao desenvolvimento do aluno?',
        formField: 'familyEngagement',
        fieldType: 'boolean',
        rules: requiredRulesBoolean
    },
    {
        fieldTitle: 'Existe comunicação frequente entre a família e a escola para alinhar estratégias pedagógicas?',
        formField: 'familyCommunication',
        fieldType: 'boolean',
        rules: requiredRulesBoolean
    },
    {
        fieldTitle: 'A família oferece suporte emocional consistente e incentiva a autonomia do aluno?',
        formField: 'familySupport',
        fieldType: 'boolean',
        rules: requiredRulesBoolean
    },
    {
        fieldTitle: 'Há colaboração familiar no uso de recursos terapêuticos ou adaptações sugeridas?',
        formField: 'familyCollaboration',
        fieldType: 'boolean',
        rules: requiredRulesBoolean
    },
    {
        fieldTitle: 'A família está aberta a novas abordagens ou sugestões para apoiar o aluno?',
        formField: 'familyOpenness',
        fieldType: 'boolean',
        rules: requiredRulesBoolean
    }

])

const getStudentData = async () => {
    const response = await $api(`/api/admin/student/get/${route.params.id}`, {
        method: 'GET'
    })
    caseStudy.studentData = response.data || {}
}

getStudentData()


const getCaseStudy = async () => {
    const response = await $api(`/api/admin/case-study/student/${route.params.id}/get`, {
        method: 'GET'
    })
    if(response.data[0]) {
        const data = response.data[0]
        console.log(data)
        caseStudy.title = data.title
        
        data.case_study_data.forEach((item: any) => {
            caseStudy.formFields[item.field] = item.response
        })
        caseStudy.student_id = data.student_id
    }
}
getCaseStudy()

const submit = async () => {
    try {
        const caseStudyTitledForm = caseStudyForm.map(
            (item) => {
                return {
                    title: item.fieldTitle,
                    field: item.formField,
                    response: caseStudy.formFields[item.formField]
                }
            }
        )
        const response = await $api('/api/admin/case-study/create', {
            method: 'POST',
            body: {
                ...caseStudy,
                formFields: caseStudyTitledForm
            }
        })
        setAlert('Estudo de caso salvo com sucesso', 'success')
    } catch (error) {
        console.error(error)
        setAlert('Erro ao salvar estudo de caso', 'success')

    }
}

</script>

<style></style>
