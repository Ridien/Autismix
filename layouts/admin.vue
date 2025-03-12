<template>
	<v-layout fill-height>
		<Alert :show="alert.show" :message="alert.message" :type="alert.type" :timeout="alert.timeout" />
		<v-app-bar color="white" dark>
            <v-btn color="primary" @click="$router.back()"><v-icon>mdi-chevron-left</v-icon></v-btn>
			<v-spacer></v-spacer>
			<v-btn color="primary" @click="$router.push('/')">Sair</v-btn>
		</v-app-bar>
		<v-main>
			<slot />
		</v-main>
	</v-layout> 
</template>

<script lang="ts" setup>
const { alert } = storeToRefs(useAlertStore());

</script>

<style></style>
