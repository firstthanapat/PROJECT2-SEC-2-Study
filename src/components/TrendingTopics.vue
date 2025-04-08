<script setup>
import { ref, onMounted } from "vue";

const trendingTopics = ref([]);
const isLoading = ref(true);

const fetchTrendingTopics = async () => {
  try {
    isLoading.value = true;
    const postsResponse = await fetch(`${import.meta.env.VITE_API_URL}/posts`);
    if (postsResponse.ok) {
      const posts = await postsResponse.json();
      const hashtagCounts = {};

      posts.forEach((post) => {
        if (post.hashtags) {
          post.hashtags.forEach((tag) => {
            if (!hashtagCounts[tag]) {
              hashtagCounts[tag] = 0;
            }
            hashtagCounts[tag]++;
          });
        }
      });

      trendingTopics.value = Object.entries(hashtagCounts)
        .map(([value, count]) => ({ value, posts: count }))
        .sort((a, b) => b.posts - a.posts)
        .slice(0, 5);
    }
  } catch (error) {
    console.error("Error fetching trending topics:", error);
  } finally {
    isLoading.value = false;
  }
};

onMounted(() => {
  fetchTrendingTopics();
});
</script>

<template>
  <div class="card bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-md transition-all duration-300">
    <div class="card-body">
      <h3 class="card-title mb-4">Trending Topics</h3>
      <div v-if="isLoading" class="flex justify-center py-4">
        <span class="loading loading-spinner loading-md text-primary"></span>
      </div>
      <ul v-else-if="trendingTopics.length > 0" class="space-y-3">
        <li
          v-for="topic in trendingTopics"
          :key="topic.value"
          class="hover:bg-base-200 p-2 rounded-lg cursor-pointer transition-colors"
        >
          <p class="font-medium">{{ topic.value }}</p>
          <p class="text-sm text-gray-500">
            {{ topic.posts.toLocaleString() }} posts
          </p>
        </li>
      </ul>
      <p v-else class="text-center text-gray-500 py-4">
        No trending topics found
      </p>
    </div>
  </div>
</template>

<style scoped>
.card {
  transition: transform 0.2s ease-in-out;
}

.card:hover {
  transform: translateY(-2px);
}
</style>
