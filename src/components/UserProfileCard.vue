<script setup>
import { useAuthDataStore } from "@/stores";
import { computed, ref, onMounted, watch } from "vue";

const authStore = useAuthDataStore();
const userPosts = ref([]);
const isLoading = ref(true);

const fetchUserPosts = async () => {
  try {
    isLoading.value = true;
    if (authStore.user?.id) {
      const postsResponse = await fetch(
        `${import.meta.env.VITE_API_URL}/posts?userid=${authStore.user.id}`
      );
      if (postsResponse.ok) {
        userPosts.value = await postsResponse.json();
      }
    }
  } catch (error) {
    console.error("Error fetching user posts:", error);
  } finally {
    isLoading.value = false;
  }
};

// Watch for changes in the user to refetch posts
watch(
  () => authStore.user,
  (newUser) => {
    if (newUser) {
      fetchUserPosts();
    }
  },
  { immediate: true }
);

onMounted(() => {
  if (authStore.user) {
    fetchUserPosts();
  }
});

const userStats = computed(() => ({
  posts: userPosts.value.length,
  following: authStore.user?.following?.length || 0,
  followers: authStore.user?.followers?.length || 0,
}));

const fullName = computed(() => {
  if (!authStore.user) return "";
  return `${authStore.user.firstName} ${authStore.user.lastName}`;
});
</script>

<template>
  <div
    class="card bg-white/80 backdrop-blur-sm shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300"
  >
    <div class="card-body p-0">
      <div class="bg-gradient-to-r from-primary to-secondary h-28 relative">
        <div class="absolute inset-0 bg-black/10"></div>
      </div>

      <div class="px-6 pb-6 -mt-16">
        <div class="flex justify-center">
          <div class="avatar">
            <div
              class="w-28 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2 shadow-lg"
            >
              <img
                :src="`images/avatars/${authStore.user?.avatar}`"
                :alt="authStore.user?.username"
                class="object-cover"
              />
            </div>
          </div>
        </div>

        <div class="text-center mt-6">
          <h3 class="text-2xl font-bold text-gray-800">{{ fullName }}</h3>
          <p class="text-gray-500 text-sm mt-1">
            @{{ authStore.user?.username }}
          </p>
          <p class="text-gray-600 text-sm mt-2">{{ authStore.user?.bio }}</p>

          <div class="flex justify-center gap-8 mt-6">
            <div class="text-center group">
              <p
                class="font-bold text-gray-800 group-hover:text-primary transition-colors text-lg"
              >
                <span
                  v-if="isLoading"
                  class="loading loading-spinner loading-xs"
                ></span>
                <span v-else>{{ userStats.posts }}</span>
              </p>
              <p class="text-sm text-gray-500">Posts</p>
            </div>
            <div class="text-center group">
              <p
                class="font-bold text-gray-800 group-hover:text-primary transition-colors text-lg"
              >
                {{ userStats.following }}
              </p>
              <p class="text-sm text-gray-500">Following</p>
            </div>
            <div class="text-center group">
              <p
                class="font-bold text-gray-800 group-hover:text-primary transition-colors text-lg"
              >
                {{ userStats.followers }}
              </p>
              <p class="text-sm text-gray-500">Followers</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.avatar img {
  object-fit: cover;
  transition: transform 0.3s ease;
}

.avatar:hover img {
  transform: scale(1.05);
}

.card {
  transition: all 0.3s ease;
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
</style>
