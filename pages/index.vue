<template>
	<v-app>
		<v-main>
            <v-app-bar style="position:fixed">
                <p style="cursor:pointer" class="text-h4 text-primary font-weight-black mx-12" @click="reloadPage">AUTISM<span class="text-secondary">IA</span></p>
                <p style="cursor:pointer"  class="mx-12 body-2 text-primary">PARA ESCOLAS</p>
                <p style="cursor:pointer"  class="mx-12 body-2 text-primary">PARA CLÍNICAS</p>
                <p style="cursor:pointer"  class="mx-12 body-2 text-primary">PARA FAMÍLIA</p>
                <p style="cursor:pointer"  class="mx-12 body-2 text-primary">SOBRE NÓS</p>
                <v-spacer />
                <v-btn class="bg-primary mx-8" :to="'/login'">Login</v-btn>
            </v-app-bar>
            <v-row no-gutters>
                <v-img src="/public/img/hero-banner.png" contain style="width:100%">
                    <v-row no-gutters justify="center" align="center" class="my-12 py-12">
                        <v-col  cols="9" class="my-12">
                            <v-row no-gutters justify="start" class="my-12">
                                <p class="text-h4 text-primary font-weight-bold">Empoderando o Futuro do Autismo com<br> Inteligência Artificial
                                </p>
                            </v-row>
                            <v-row no-gutters class="my-12">
                                <p class="text-h5 text-textDefault">
                                    A Autismia utiliza IA para apoiar a jornada de crianças com<br> autismo, desde a escola até a clínica, oferecendo soluções<br> inovadoras para educadores, famílias e profissionais de saúde.
                                </p>
                            </v-row>
                            <v-row no-gutters class="my-12">
                                <v-col cols="5" class="my-12">
                                    <v-row justify="center">
                                        <v-btn class="bg-secondary text-white my-12" style="min-width: 360px;">Saiba mais</v-btn>
                                    </v-row>

                                </v-col>
                            </v-row>
                            
                        </v-col>
                    </v-row>
                </v-img>
            </v-row>
        </v-main>
	</v-app>
</template>

<script setup lang="ts">
const reloadPage = () => {
  window.location.reload();
};

</script>

<style scoped>

</style>
	
