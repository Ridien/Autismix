<template>
	<v-app>
		<v-app-bar app color="primary" dark>
			<p class="mx-8 text-h6">Área administrativa</p>
		</v-app-bar>
		<v-main>
			<v-navigation-drawer v-model="drawer" expand-on-hover rail elevation="12">
				<v-list>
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
				<v-row justify="space-around">
					<v-col cols="3">
						<v-card class="bg-primary-light" rounded="xl">
							<v-card-title class="">
								Uso da aplicação
							</v-card-title>
							<v-row no-gutters class="my-5">
								<v-col cols="7">
									<v-row no-gutters justify="center">
										<v-img max-height="200px" src="/img/piechart.png"></v-img>
									</v-row>
								</v-col>
								<v-col cols="5">
									<v-row align="center" class="my-4">
										<div class="mx-4" style="border-radius:8px; width: 25px; height: 25px; background-color: #8BC34A;"></div><p class="">queries</p>
									</v-row>
									<v-row align="center" class="my-4">
										<div class="mx-4" style="border-radius:8px; width: 25px; height: 25px; background-color: #FF3C38;"></div><p class="">updates</p>
									</v-row>
									<v-row align="center" class="my-4">
										<div class="mx-4" style="border-radius:8px; width: 25px; height: 25px; background-color: #FFCF4D;"></div><p class="">exclusões</p>
									</v-row>
									<v-row align="center" class="my-4">
										<div class="mx-4" style="border-radius:8px; width: 25px; height: 25px; background-color: #3ABEFF;"></div><p class="">entries</p>
									</v-row>
								</v-col>
							</v-row>
						</v-card>
						<v-card class='my-6' rounded="xl">
							<v-card-title class="">
								Status
							</v-card-title>
						</v-card>
					</v-col>
					<v-col cols="5">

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

<style></style>
