<script setup>
import { useAuthDataStore } from "@/stores";
import PostList from "@/components/PostList.vue";
import UserProfileCard from "@/components/UserProfileCard.vue";
import { ref, onMounted, computed } from "vue";
import { getPost } from "@/libs/Fetch";
import TrendingTopics from "@/components/TrendingTopics.vue";
import FeatureCard from "@/components/FeatureCard.vue";
import LoginCard from "@/components/LoginCard.vue";

const authStore = useAuthDataStore();
const posts = ref([]);
const loading = ref(true);

const isLoggedIn = computed(() => {
  return authStore.user;
});

const fetchPosts = async () => {
  try {
    loading.value = true;
    const data = await getPost(`${import.meta.env.VITE_API_URL}/posts`);
    posts.value = Array.isArray(data) ? data : [];
    console.log("Fetched posts:", posts.value);
  } catch (error) {
    console.error("Error fetching posts:", error);
    posts.value = [];
  } finally {
    loading.value = false;
  }
};

onMounted(() => {
  if (isLoggedIn.value) {
    fetchPosts();
  }

  console.log("Auth status:", {
    user: authStore.user,
    isLoggedIn: isLoggedIn.value,
  });
});
</script>

<template>
  <div v-if="!isLoggedIn" class="min-h-screen bg-base-100">
    <div class="container mx-auto px-4 py-8">
      <div class="flex flex-col lg:flex-row gap-8 justify-center">
        <main class="">
          
          <div class="max-w-3xl overflow-y-auto max-h-[92vh] pr-2">
            <PostList :posts="posts" class="max-w-2xl"/>
          </div>
        </main>

        <div class="sticky top-13 lg:w-80 xl:w-96 mx-auto lg:mx-0">
          <div class="space-y-10">
            <LoginCard />
            <FeatureCard />
            <TrendingTopics />
          </div>
        </div>
      </div>
    </div>
  </div>

  <div v-else class="min-h-screen bg-base-100">
    <div class="container mx-auto px-4 py-8">
      <div class="flex flex-col lg:flex-row gap-8 justify-center">
        <main class="">
          
          <div  class="max-w-3xl overflow-y-auto max-h-[92vh] pr-2">
            <PostList :posts="posts" class="max-w-2xl" />
          </div>
        </main>

        <div class="sticky top-13 lg:w-80 xl:w-96 mx-auto lg:mx-0">
          <div class=" space-y-10">
            <UserProfileCard />
            <TrendingTopics />
          </div>
        </div>
      </div>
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

.btn {
  transition: all 0.2s ease-in-out;
}

.btn:hover {
  transform: translateY(-1px);
}

.avatar img {
  object-fit: cover;
}
</style>
