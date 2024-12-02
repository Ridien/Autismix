<template>
	<v-row no-gutters align="center" class="my-2" @mouseover="showEditNameButton = true"
		@mouseleave="showEditNameButton = false">
		<v-row no-gutters align="center" v-if="!isEditing">
			<p class="body-1 text-textDefault">{{ title }}{{title?':':''}}</p>
			<p class="body-1" :class="title?'mx-5':''">{{ value }}</p>
			<v-btn @click="isEditing = true" flat size="36" color="primary" v-if="showEditNameButton">
				<v-icon>mdi-pencil</v-icon>
			</v-btn>
		</v-row>
		<v-row no-gutters align="center" v-else>
			<v-col cols=5>
				<v-text-field :model-value="inputValue" @change="newValue = $event.target.value" :label="title"></v-text-field>
			</v-col>
			<v-col cols="auto">
				<v-btn @click="updateValue" rounded color='success' class="mt-n5 mx-4">
					<v-icon>mdi-check</v-icon>
				</v-btn>
			</v-col>
			<v-col cols="auto" class="mt-n5 mx-4">
				<v-btn @click="resetValue" rounded color='error'>
					<v-icon>mdi-cancel</v-icon>
				</v-btn>
			</v-col>

		</v-row>
	</v-row>
</template>

<script lang="ts" setup>
import { ref } from 'vue';

const props = defineProps({
	title: {
		type: String,
		required: true
	},
	value: {
		type: String,
		required: true
	}
})

const emit = defineEmits(['update:value', 'changed'])

const showEditNameButton = ref(false)
const isEditing = ref(false)

const oldValue = ref(props.value)
const newValue = ref('')

watch(() => props.value, (newValue) => {
	if(isEditing.value && oldValue.value === newValue) {
		return
	}
	oldValue.value = newValue;
	inputValue.value = newValue;
});

const inputValue = computed({
	get: () => props.value,
	set: (newValue) => {
	}
});

const resetValue = () => {
	emit('update:value', oldValue.value)
	isEditing.value = false
}

const updateValue = ($event: {
	target: {
		value: string
	}
}) => {
	if (!newValue.value) {
		isEditing.value = false
		return
	}
	if ($event.target) {
		emit('update:value', newValue)
		emit('changed')
	}
	isEditing.value = false
}


</script>

<style></style>