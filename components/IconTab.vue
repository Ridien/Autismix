<template>
    <div v-for="(tab, index) of props.tabs" :key="index" class="icon-container" :class="index === props.modelValue ? 'icon-container-selected' : 'icon-container--not-selected'" @click="$emit('update:modelValue', index)">
        <v-icon :class="modelValue === index ? 'text-white' : 'text-grey'">
            {{ tab.icon }}
        </v-icon>
    </div>
</template>

<script lang="ts" setup>
interface Tab {
    icon: string
}

const props = defineProps({
    modelValue: {
        type: Number,
        required: true
    },
    tabs: {
        type: Array<Tab>,
        required: true
    }
})
</script>

<style>
.icon-container--not-selected {
    background-color: white;
    border: 1px solid rgb(var(--v-theme-primary-light));

    &:hover {
        background-color: rgb(var(--v-theme-primary))
    }
}

.icon-container-selected {
    background-color: rgb(var(--v-theme-primary-light));
}

.icon-container {
    border-radius: 10px 0 0 10px;
    z-index: 9;
    width: 48px;
    height: 48px;
    display: flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
}
</style>