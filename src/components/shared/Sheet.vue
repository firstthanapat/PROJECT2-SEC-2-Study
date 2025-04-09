<script setup>
import { PhX } from "@phosphor-icons/vue";
defineProps({
  title: {
    type: String,
    required: true,
  },
  isOpen: {
    type: Boolean,
    required: true,
  },
  onClose: {
    type: Function,
    required: true,
  },
});
</script>

<template>
  <div class="fixed inset-0 flex items-start justify-start z-50" v-if="isOpen">
    <div class="w-full md:w-96 h-screen bg-white shadow-xl overflow-y-auto ml-20">
      <div class="p-6 h-full flex flex-col">
        <div class="flex justify-between items-center mb-4">
          <h2 class="text-xl font-semibold">{{ title }}</h2>
          <button @click="onClose" class="p-2 hover:bg-gray-100 rounded-full">
            <PhX :size="24" />
          </button>
        </div>

        <slot></slot>
      </div>
    </div>
  </div>
</template>
