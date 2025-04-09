<script setup>
import { useAuthDataStore } from "@/stores";
import PostList from "@/components/shared/post/PostList.vue";
import UserProfileCard from "@/components/profile/Profile.vue";
import { ref, onMounted, computed } from "vue";
import TrendingTopics from "@/components/home/TrendingTopics.vue";
import FeatureCard from "@/components/home/FeatureCard.vue";
import LoginCard from "@/components/home/LoginCard.vue";
import { Fetcher } from "@/libs";

const authStore = useAuthDataStore();
const posts = ref([]);
const loading = ref(true);

const isLoggedIn = computed(() => {
  return authStore.user;
});

const fetchPosts = async () => {
  try {
    const response = await Fetcher.post.get();
    const data = await response.json();

    const users = await Fetcher.user.get();
    const userData = await users.json();
    const userMap = new Map(userData.map((user) => [user.id, user]));

    posts.value = data
      .map((post) => ({
        ...post,
        user: userMap.get(post.userId),
      }))
      .filter(
        (post) =>
          post.user.isPrivate === false ||
          post.user.followers.includes(authStore.user?.id) ||
          post.user.id === authStore.user?.id
      );
  } catch (error) {
    console.log("Error fetching data:", error);
  }
};

onMounted(() => {
  fetchPosts();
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
            <PostList :posts="posts" class="max-w-2xl" />
          </div>
        </main>

        <div class="sticky top-13 lg:w-80 xl:w-96 mx-auto lg:mx-0">
          <div class="space-y-10">
            <LoginCard class="hidden md:block" />
            <FeatureCard class="hidden md:block" />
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
          <div class="max-w-3xl overflow-y-auto max-h-[92vh] pr-2">
            <PostList :posts="posts" class="max-w-2xl" />
          </div>
        </main>

        <div class="sticky top-13 lg:w-80 xl:w-96 mx-auto lg:mx-0">
          <div class="space-y-10">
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
