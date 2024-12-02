<template>
	<v-snackbar v-if="message" variant="transparent" v-model="show" location="top" width="70vw" max-width="100vw" :timeout="timeout">
		<v-banner :bg-color="type" lines="one">
			<template v-slot:text>
				<h4>{{message}}</h4>
			</template>
			<template v-slot:actions>
				<v-btn color="white" text v-bind="attrs" @click="alertsStore.alert.show = false">
					Fechar
				</v-btn>
			</template>
		</v-banner>
	</v-snackbar>
</template>

<script setup>
import { ref, watch } from 'vue';
const alertsStore = useAlertStore()
const show = ref(false);

const props = defineProps({
	show: {
		type: Boolean,
		required: true,
	},
	message: {
		type: String,
		required: true,
	},
	timeout: {
		type: Number,
		default: 4000,
	},
	type: {
		type: String,
		default: 'success',
	},
});
watch(() => show.value, () => {
	if(!show.value)
		alertsStore.alert.show = false
})
watch(() => props.show, () => {
	show.value = props.show;
});

</script>
