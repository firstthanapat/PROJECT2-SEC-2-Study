// OtherProfile.vue
<script setup>
import { ref, onMounted } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute();
// const userId =
const userProfile = ref(null);
const isFollowing = ref(false);
// const posts = ref([]);

const fetchUserProfile = async () => {
  try {
    // const response = await fetch(``);
    if (!response.ok) throw new Error('User not found');
    // userProfile.value = await response.json();
    
    // Mock data for posts
    posts.value = [];
  } catch (error) {
    console.error('Error fetching user profile:', error);
  }
};

// const toggleFollow = () => {};

onMounted(fetchUserProfile);
</script>

<template>
  <div v-if="userProfile" class="max-w-2xl mx-auto p-6">
    <!-- Profile Card -->
    <div class="card bg-base-100 shadow-xl p-6">
      <div class="flex items-center space-x-6">
        <img :src="userProfile.avatar" alt="Avatar" class="w-24 h-24 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
        <div>
          <h1 class="text-3xl font-bold">{{ userProfile.username }}</h1>
          <p class="text-gray-500">{{ userProfile.handle }}</p>
          <p class="text-gray-600 mt-2">{{ userProfile.bio }}</p>
          <div class="flex gap-4 mt-3">
            <span class="badge badge-primary">Followers: {{ userProfile.followers || 0 }}</span>
            <span class="badge badge-secondary">Posts: {{ posts.length }}</span>
          </div>
        </div>
      </div>

      <!-- Follow Button -->
      <div class="mt-6">
        <button 
          @click="toggleFollow"
          :class="isFollowing ? 'btn-error' : 'btn-primary'"
          class="btn w-full"
        >
          {{ isFollowing ? 'Unfollow' : 'Follow' }}
        </button>
      </div>
    </div>

    <!-- Posts Section -->
    <div class="mt-6">
      <h2 class="text-xl font-semibold mb-4">Recent Posts</h2>
      <div v-if="posts.length > 0" class="space-y-4">
        <div v-for="post in posts" :key="post.id" class="card bg-base-200 p-4">
          <p>{{ post.content }}</p>
          <span class="text-gray-400 text-sm">{{ post.date }}</span>
        </div>
      </div>
      <p v-else class="text-gray-500">No posts yet.</p>
    </div>
  </div>

  <div v-else class="text-center p-6">
    <span class="loading loading-spinner loading-lg"></span>
    <p class="text-gray-500 mt-2">Loading user profile...</p>
  </div>
</template>

<style scoped>
.btn {
  transition: all 0.3s;
}
</style>
