<template>
    <v-row justify="center" class="bg-primary-light" no-gutters>
        <v-col cols="10">
            <v-card color="white" class="pa-5" min-height="100vh">
                <v-row no-gutters justify="center">
                    <v-col cols="10">
                        <v-card flat color="grey" variant="outlined" class="pa-5" outlined>
                            <v-row align="center" justify="space-between" class="text-textDefault">
                                <p class="text-h5">Estudo de caso do estudante {{ caseStudy?.student_data?.nome_completo
                                    }}</p>
                                <v-tooltip location="top">
                                    <template v-slot:activator="{ props }">
                                        <v-btn color="primary" v-bind="props" class="ma-2" small icon>
                                            <v-icon class="text-white">mdi-eye</v-icon>
                                        </v-btn>
                                    </template>
                                    <span>Visualizar Estudo de Caso | Não Implementado</span>
                                </v-tooltip>
                            </v-row>
                        </v-card>
                        <v-card color="grey" variant="outlined" class="pa-5 my-5">
                            <v-row justify="start">
                                <p class="font-weight-bold text-textDefault my-4">Insira o Prompt</p>
                            </v-row>
                            <v-row align="center" justify="space-between" class="text-textDefault">
                                <v-textarea v-model="prompt" outlined></v-textarea>
                            </v-row>
                            <v-row align="center" justify="end" class="text-textDefault">
                                <v-btn @click="sendCaseStudyMessage" color="secondary" class="text-white">Generate
                                    <v-icon>mdi-star-four-points</v-icon></v-btn>
                            </v-row>
                        </v-card>
                        <v-card color="grey" variant="outlined" class="pa-5 my-5">
                            <v-row justify="start">
                                <p class="font-weight-bold text-textDefault my-4">Pei</p>
                            </v-row>
                            <v-row>
                                <p v-html="pei"></p>
                            </v-row>
                        </v-card>
                    </v-col>
                </v-row>
            </v-card>
        </v-col>
    </v-row>
</template>

<script lang="ts" setup>

const route = useRoute()
const { $api } = useNuxtApp()

const caseStudy = ref<any>({})
const pei = ref()
const prompt = ref('Escreva um PEI (Plano Educacional Individualizado) Para o aluno acima, considerando todo o estudo de caso. Não use markdown, mas html. Escreva o HTML puro, mas não inclua qualquer informação de head tag ou viewport, apenas o conteúdo do body, dentro de uma div ao invés da tag body')

const getCaseStudy = async () => {
    const { data } = await $api(`/api/admin/case-study/student/${route.params.id}/get`)
    caseStudy.value = data?.[0] || []
}

const sendCaseStudyMessage = async () => {
    // Escreva um PEI (Plano Educacional Individualizado) Para o aluno acima, considerando todo o estudo de caso.
    console.log()
    const { data } = await $api('/api/admin/gemini/send-message', {
        method: 'POST',
        body: {
            prompt: `${JSON.stringify(caseStudy.value)} \n ${prompt.value}`,
            history: []
        }
    })
    pei.value = data
}


getCaseStudy()
</script>