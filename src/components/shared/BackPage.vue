<script setup>
import { PhArrowLeft } from "@phosphor-icons/vue";
import { useRouter } from "vue-router";

const router = useRouter();

const handleBack = () => {
    try {
        router.back();
    } catch (error) {
        router.push('/');
    }
}
</script>

<template>
    <div class="fixed left-50 top-8 z-49">
        <button @click="handleBack" class="btn btn-circle btn-ghost bg-white/80 backdrop-blur-sm shadow-lg transition-all">
            <PhArrowLeft :size="20" />
        </button>
    </div>
</template> 

<style scoped>
.btn {
    transition: transform 0.2s ease-in-out;
}

.btn:hover {
    transform: translateX(-1px);
}
</style>
