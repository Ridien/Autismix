<template>
    <v-row justify="center" class="bg-primary-light" no-gutters>
        <v-col cols="10">
            <v-card color="white" class="pa-5" min-height="100vh">
                <v-row no-gutters justify="center">
                    <v-col cols="10">
                        <p class="text-primary text-h5 font-weight-bold text-center my-5">
                            GERADOR DE PEI
                        </p>
                        <v-card flat color="grey" variant="outlined" class="pa-5" outlined>
                            <v-row no-gutters>
                                <p>Input</p>
                            </v-row>
                            <v-row no-gutters align="center" justify="space-between" class="text-textDefault">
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
                        <v-card flat class="pa-5 my-5">
                            <v-row align="center" justify="center" class="text-textDefault">
                                <v-btn @click="sendCaseStudyMessage" color="primary" variant="outlined">Generate
                                    <v-icon>mdi-star-four-points</v-icon></v-btn>
                            </v-row>
                        </v-card>
                        <v-card color="grey" variant="outlined" class="pa-5 my-5" v-if="pei">
                            <v-row justify="start">
                                <p class="font-weight-bold text-textDefault my-4">Pei</p>
                            </v-row>
                            <v-row>
                                <p class="text-textDefault" v-html="pei"></p>
                            </v-row>
                        </v-card>
                    </v-col>
                </v-row>
            </v-card>
        </v-col>
    </v-row>
</template>

<script lang="ts" setup>

definePageMeta({
	layout: 'admin'
})

const route = useRoute()
const { $api } = useNuxtApp()

const caseStudy = ref<any>({})
const pei = ref()
const getCaseStudy = async () => {
    const { data } = await $api(`/api/admin/case-study/student/${route.params.id}/get`)
    caseStudy.value = data?.[0] || []
}

const sendCaseStudyMessage = async () => {
    // Escreva um PEI (Plano Educacional Individualizado) Para o aluno acima, considerando todo o estudo de caso.
    console.log()
    const response:any = await $api('/api/admin/process/run', {
        method: 'POST',
        body: {
            prompt_type: 'pei',
            student_id: route.params.id
        }
    })
    pei.value = response.data
}


getCaseStudy()
</script>