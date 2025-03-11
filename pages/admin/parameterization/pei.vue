<template>
    <div>
        <v-row justify="center" class="bg-primary-light mb-10 pb-12" no-gutters>
            <v-col cols="10">
                <v-card color="white" class="pa-5" min-height="100vh">
                    <v-row no-gutters justify="center">
                        <v-col cols="10">
                            <p class="text-h5 font-weight-bold text-primary mb-8">Parametrização de PEI</p>
                            <v-card flat variant="outlined" class="pa-5" outlined>
                                <v-row justify="space-between">
                                    <p class="font-weight-bold text-textDefault">Inputs</p>
                                    <v-btn @click="testMode=!testMode" icon color="white">
                                        <v-icon class="text-secondary" v-if="testMode===false">
                                            mdi-test-tube
                                        </v-icon>
                                        <v-icon class="text-secondary" v-else>
                                            mdi-test-tube-off
                                        </v-icon>
                                    </v-btn>
                                </v-row>
                                <v-row justify="start" v-if="!testMode">
                                    <v-col cols="12">
                                        <v-autocomplete disabled :value="'Estudo de caso'" :items="['Estudo de caso']" label="Selecione uma entrada" />
                                        <v-btn  :disabled="true" color="primary">
                                            + Adicionar Entrada
                                        </v-btn>
                                    </v-col>
                                </v-row>
                                <v-row justify="start" v-else>
                                    <v-col cols="12">
                                        <v-textarea label="Insira o input de teste" v-model="testInput" outlined>
                                        </v-textarea>
                                    </v-col>
                                </v-row>

                            </v-card>
                            <div v-for="process, idx in config.processes" :key="process.id">
                                <v-card variant="outlined" class="pa-5 my-5">
                                    <v-row justify="space-between">
                                        <p class="font-weight-bold text-textDefault">Processo {{ `#${idx + 1}` }}
                                        </p>
                                        <v-btn size="x-small" icon color="error" @click="processToDelete = idx; confirmDeletionDialog = true">
                                            <v-icon>
                                                mdi-close
                                            </v-icon>
                                        </v-btn>
                                    </v-row>
                                    <v-row justify="start">
                                        <v-text-field color="primary" variant="underlined" label="Insira o título do processo" v-model="config.processes[idx].title" outlined></v-text-field>
                                    </v-row>
                                    <v-row justify="start">
                                        <p class="text-primary text-caption">Insira o Prompt</p>
                                    </v-row>
                                    <v-row align="center" justify="space-between" class="text-textDefault">
                                        <v-textarea v-model="config.processes[idx].prompt" color="primary" outlined></v-textarea>
                                    </v-row>
                                    <v-row justify="start" v-if="awaitingResponse">
                                        <v-img contain max-width="64" src="public/img/typing.svg"></v-img>
                                    </v-row>
                                    <v-row v-if="testMode && testMessages[idx] && !awaitingResponse" justify="start">
                                        <p v-html="testMessages[idx]" />
                                    </v-row>
                                    <v-row v-if="testMode" justify="end">
                                        <v-btn :disabled="awaitingResponse" color="primary" variant="outlined" @click="sendCaseStudyMessage(config.processes[idx].prompt, idx)">
                                            <v-icon class="mr-3" size="small">mdi-star-four-points</v-icon> Gerar Resposta
                                        </v-btn>
                                    </v-row>

                                    
                                </v-card>
                            </div>
                            <v-row no-gutters justify="center" class="my-3">
                                <v-btn @click="config.processes.push({ prompt: '', title: '' })" color="primary">
                                    + Adicionar Processo
                                </v-btn>
                            </v-row>
                        </v-col>
                    </v-row>
                </v-card>
            </v-col>
        </v-row>
        <v-dialog v-model="confirmDeletionDialog" width="500">
			<v-card rounded="lg">
				<v-card-title class="text-h5 grey lighten-2">
					Confirmação
				</v-card-title>
				<v-card-text>
					Tem certeza que deseja excluir este processo?
				</v-card-text>
				<v-card-actions>
					<v-spacer></v-spacer>
					<v-btn color="blue darken-1" @click="confirmDeletionDialog = false">Cancelar</v-btn>
					<v-btn color="secondary darken-1" @click="config.processes.splice(processToDelete, 1); confirmDeletionDialog = false">Confirmar</v-btn>
				</v-card-actions>
			</v-card>
		</v-dialog>
        <v-toolbar color="#F1F1F1" class="bottom-navbar pt-2">
            <v-row no-gutters justify="center">
                <v-btn @click="submit" class="bg-secondary text-white">Salvar Parametrização</v-btn>
            </v-row>
        </v-toolbar>
    </div>
</template>

<script lang="ts" setup>

definePageMeta({
    layout: 'admin'
})
const alertsStore = useAlertStore()
const setAlert = function (message: string, type: 'success' | 'error' | 'info') {
    alertsStore.addAlert(message, type)
};

const route = useRoute()
const { $api } = useNuxtApp()

const testMode = ref(false)
const awaitingResponse = ref(false)
const testInput = ref('')
const confirmDeletionDialog = ref(false)
const processToDelete = ref(0)


const config = reactive<any>({
    inputs: [
    ],
    processes: [
    ]
})

const testMessages = reactive<any>([])

const submit = async () => {
    try {
        await $api('/api/admin/prompts/save', {
            method: 'POST',
            body: {
                config,
                prompt_type: 'pei'
            },
        });
        setAlert('Parametrização cadastrada com sucesso!', 'success');
    } catch (error) {
        console.log(error)
        setAlert('Erro ao cadastrar Parametrização!', 'error');
    }
};

const getPromptConfig = async () => {
    try {
        const response:any = await $api(`/api/admin/prompts/get/pei`, {
            method: 'GET',
        })
        if (response && response.data) {
            config.inputs = response.data.config.inputs
            config.processes = response.data.config.processes
            console.log(config)
        }
    } catch (error) {
        console.log(error)
        setAlert('Erro ao buscar Parametrização!', 'error');
    }
}

const sendCaseStudyMessage = async (prompt: string, idx: number) => {
    try {
        awaitingResponse.value = true
        console.log(testInput.value, prompt)
        const { data } = await $api('/api/admin/gemini/send-message', {
            method: 'POST',
            body: {
                prompt: `${JSON.stringify(testInput.value)} \n ${prompt}`,
                history: []
            }
        })
        testMessages[idx] = data
        awaitingResponse.value = false
    } catch (error) {
        setAlert('Erro ao enviar mensagem!', 'error');
    }

}


await getPromptConfig()



</script>

<style lang="scss" scoped>
.bottom-navbar {
    position: fixed;
    height: 80px;
    opacity: 0.93;
    bottom: 0;
    left: 0;
    width: 100vw;
}
</style>