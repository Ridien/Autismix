<template>
	<div>
		<Alert :show="alert.show" :message="alert.message" :type="alert.type" :timeout="alert.timeout" />
		<slot />
	</div>
</template>

<script lang="ts" setup>
const { alert } = storeToRefs(useAlertStore());

</script>

<style></style>
