<template>
	<v-app>
		<v-app-bar app color="white" dark>
			<p class="mx-8 text-h6 text-primary font-weight-bold">Área administrativa</p>
		</v-app-bar>
		<v-main>
			<v-navigation-drawer color="primary" v-model="drawer" expand-on-hover rail elevation="12">
				<v-list>
					<v-list-item prepend-icon="mdi-home" to="/admin">
						<v-list-item-title>Menu Principal</v-list-item-title>
					</v-list-item>
					<v-list-item prepend-icon="mdi-home" to="/admin/health-plan">
						<v-list-item-title>Planos de saúde</v-list-item-title>
					</v-list-item>
					<v-list-item prepend-icon="mdi-hospital-box" to="/admin/clinic">
						<v-list-item-title>Clínicas</v-list-item-title>
					</v-list-item>
					<v-list-item prepend-icon="mdi-school" to="/admin/school">
						<v-list-item-title>Escolas</v-list-item-title>
					</v-list-item>
				</v-list>
			</v-navigation-drawer>
			<router-view />
			<v-container>
				<v-row no-gutters class="ma-4 mb-8">
					<p class="text-h5 text-primary font-weight-bold">
						Área do administrador
					</p>
				</v-row>
				<v-row no-gutters class="ma-4">
					<v-col cols="3">
						<p class="text-h6 text-primary font-weight-bold py-2">
							<v-icon size="x-small" class="mr-2">mdi-star-four-points</v-icon> Ferramentas Generativas
						</p>
						<hr class="divider mb-6">	
						<a class="text-primary" style="text-decoration: none;" href="/admin/parameterization">Parametrização de funcionalidades</a>
					</v-col>
				</v-row>
				<v-row no-gutters class="ma-4">
					<v-col cols="3">
						<p class="text-h6 text-primary font-weight-bold py-2">
							<v-icon size="x-small" class="mr-2">mdi-account</v-icon> Usuários
						</p>
						<hr class="divider mb-6">	
						<a class="text-primary" style="text-decoration: none;" href="/admin/user">Gestão de Usuários</a>
					</v-col>
				</v-row>
			</v-container>
		</v-main>
	</v-app>


</template>

<script lang="ts" setup>
import { ref } from 'vue';

const drawer = ref(null);


</script>

<style scoped lang="scss">

.divider {
	height: 1px;
    color: rgb(var(--v-theme-primary)) !important;
    background-color: rgb(var(--v-theme-primary)) !important;
    border: none;
}
</style>
