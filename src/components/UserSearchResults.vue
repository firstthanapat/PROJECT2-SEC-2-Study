<script setup>
import UserCard from "./UserCard.vue";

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
           class="p-4 hover:bg-base-200 rounded-lg transition-colors cursor-pointer border-b border-gray-200 pb-4">
        <UserCard
          :user="user"
          :onUserClick="onUserClick"
          size="md"
        />
      </div>
    </div>
  </div>
</template> 