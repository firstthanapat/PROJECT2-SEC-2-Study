<script setup>
import SearchUserCard from "./SearchUserCard.vue";
import { useAuthDataStore } from '@/stores';

const authStore = useAuthDataStore();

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

const handleUserClick = (user) => {
  if (authStore.user && user.id === authStore.user.id) {
    props.onUserClick({ ...user, isOwnProfile: true });
  } else {
    props.onUserClick(user);
  }
};

const handleCardClick = (user) => {
  handleUserClick(user);
};

</script>

<template>
  <div class="w-full max-w-2xl mt-8">
    <h3 class="text-lg font-semibold mb-4">Users</h3>
    <div class="flex flex-col gap-2">
      <div v-for="user in users" 
           :key="user.id" 
           class="p-4 hover:bg-base-200 rounded-lg transition-colors cursor-pointer border-b border-gray-200 pb-4"
           @click="handleCardClick(user)">
        <SearchUserCard
          :user="user"
          :onUserClick="handleUserClick"
          size="md"
        />
      </div>
    </div>
  </div>
</template> 