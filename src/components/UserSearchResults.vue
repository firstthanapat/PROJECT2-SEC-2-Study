<script setup>
import { defineProps } from 'vue';

const props = defineProps({
  users: {
    type: Array,
    required: true
  },
  onUserClick: {
    type: Function,
    required: true
  }
});
</script>

<template>
  <div class="w-full max-w-2xl mt-8">
    <div class="flex flex-col gap-2">
      <div v-for="user in users" 
           :key="user.id" 
           @click="onUserClick(user)"
           class="flex items-center p-4 hover:bg-base-200 rounded-lg transition-colors cursor-pointer border-b border-gray-200 pb-4">
        <img :src="user.avatar" 
             :alt="user.name" 
             class="w-12 h-12 rounded-full mr-4" />
        <div>
          <h3 class="font-semibold">{{ user.name }}</h3>
          <p class="text-gray-500">{{ user.username }}</p>
        </div>
      </div>
    </div>
  </div>
</template> 