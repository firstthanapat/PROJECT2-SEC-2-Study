<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { Fetcher } from "@/libs";
import Profile from '@/components/profile/Profile.vue';

const route = useRoute();
const user = ref(null);
const isLoading = ref(true);
const error = ref(null);

onMounted(async () => {
  try {
    const userId = route.params.id;
    const response = await Fetcher.user.get(userId);
    if (!response.ok) throw new Error('Failed to fetch user');
    user.value = await response.json();
  } catch (err) {
    error.value = 'Failed to load user profile';
    console.error(err);
  } finally {
    isLoading.value = false;
  }
});
</script>

<template>
  <div>
    <!-- Loading State -->
    <div v-if="isLoading" class="flex justify-center items-center h-screen">
      <div class="text-2xl font-bold">
        Loading...
      </div>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="flex justify-center items-center h-screen">
      <div class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
        {{ error }}
      </div>
    </div>

    <!-- Profile Content -->
    <Profile 
      v-else-if="user" 
      :user="user" 
      :isOwner="false"
    />

    <!-- Not Found State -->
    <div v-else class="flex justify-center items-center h-screen">
      <div class="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded">
        User not found
      </div>
    </div>
  </div>
</template>

<style scoped>
  
</style>