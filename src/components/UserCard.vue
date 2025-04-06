<script setup>
import Avatar from '@/components/shared/Avatar.vue';

const props = defineProps({
  user: {
    type: Object,
    required: true
  },
  onUserClick: {
    type: Function,
    required: true
  }
});
</script>

<template>
  <div
    class="flex items-center cursor-pointer"
    @click="onUserClick(user)"
  >
    <Avatar 
      :avatar="user.avatar" 
      class="w-10 h-10 mr-3"
    />
    <div>
      <h3 class="text-base font-medium">{{ user.firstName }} {{ user.lastName }}</h3>
      <p class="text-sm text-gray-500">{{ user.username }}</p>
    </div>
  </div>
</template> 