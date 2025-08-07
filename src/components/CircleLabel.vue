<template>
    <div class="circle">
        <span class="text">{{ label.toUpperCase() }}</span>
    </div>
</template>

<script setup lang="ts">
const props = defineProps<{ label: string }>()
</script>

<style scoped>
.circle {
    width: 80px;
    height: 80px;
    border-radius: 50%;
    background-color: #4caf50;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-weight: bold;
    font-size: 3rem;
    position: absolute;
}
</style>
