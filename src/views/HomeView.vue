<script setup>
import { useAuthDataStore, useAuthenDialogStore } from "@/stores";
import PostList from "@/components/PostList.vue";
import UserProfileCard from "@/components/UserProfileCard.vue";
import { ref, onMounted, computed } from "vue";
import { getPost } from "@/libs/Fetch";
import TrendingTopics from "@/components/TrendingTopics.vue";
import FeatureCard from "@/components/FeatureCard.vue";
import LoginCard from "@/components/LoginCard.vue";

const authStore = useAuthDataStore();
const authenDialogStore = useAuthenDialogStore();
const posts = ref([]);
const loading = ref(true);

const isLoggedIn = computed(() => {
  return authStore.user;
});

const handleLogin = () => {
  authenDialogStore.open("signIn");
};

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
      <div class="flex flex-col lg:flex-row gap-8">
        <main class="flex-1">
          <div
            v-if="loading"
            class="flex justify-center items-center min-h-[400px]"
          >
            <span
              class="loading loading-spinner loading-lg text-primary"
            ></span>
          </div>
          <div v-else>
            <PostList :posts="posts" />
          </div>
        </main>

        <div class="w-full lg:w-96">
          <div class="sticky top-24 space-y-6">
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
        <main class="flex-1 max-w-2xl mx-auto lg:mx-0">
          <div
            v-if="loading"
            class="flex justify-center items-center min-h-[400px]"
          >
            <span
              class="loading loading-spinner loading-lg text-primary"
            ></span>
          </div>
          <div v-else>
            <PostList :posts="posts" class="max-w-2xl" />
          </div>
        </main>

        <aside class="w-full lg:w-80 xl:w-96 mx-auto lg:mx-0">
          <div class="sticky top-24 space-y-6">
            <UserProfileCard />
            <TrendingTopics />
          </div>
        </aside>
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
