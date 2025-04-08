<script setup>
import { PhArrowRight} from "@phosphor-icons/vue";
import { useAuthDataStore, useAuthenDialogStore } from "@/stores";
import PostList from "@/components/PostList.vue";
import UserProfileCard from "@/components/UserProfileCard.vue";
import { ref, onMounted, computed } from "vue";
import { getPost } from "@/libs/Fetch";
import TrendingTopics from "@/components/TrendingTopics.vue";
import FeatureCard from "@/components/FeatureCard.vue";

const authStore = useAuthDataStore();
const authenDialogStore = useAuthenDialogStore();
const posts = ref([]);
const loading = ref(true);

// เพิ่ม computed property เพื่อตรวจสอบสถานะการล็อกอิน
const isLoggedIn = computed(() => {
  return !!authStore.user;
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
  <!-- หน้า Home สำหรับผู้ใช้ที่ยังไม่ได้ล็อกอิน -->
  <div v-if="!isLoggedIn" class="min-h-screen bg-base-100">
    <div class="container mx-auto px-4 py-8">
      <div class="flex flex-col lg:flex-row gap-8">
        <!-- Main Content - Post List -->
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

        <!-- Sidebar with Login UI -->
        <aside class="w-full lg:w-96">
          <div class="sticky top-24 space-y-6">
            <!-- Login Card -->
            <div class="card bg-white/80 backdrop-blur-sm shadow-xl">
              <div class="card-body">
                <h2 class="card-title text-2xl mb-4">Join the conversation</h2>
                <p class="text-gray-600 mb-6">
                  Share your thoughts, connect with others, and explore what's
                  happening right now.
                </p>
                <div class="flex flex-col gap-4">
                  <button
                    @click="handleLogin"
                    class="btn btn-primary btn-lg w-full"
                  >
                    Log in
                    <PhArrowRight :size="20" />
                  </button>
                  <button
                    @click="() => authenDialogStore.open('signUp')"
                    class="btn btn-outline btn-lg w-full"
                  >
                    Create account
                  </button>
                </div>
              </div>
            </div>

            <FeatureCard />

            <TrendingTopics />
          </div>
        </aside>
      </div>
    </div>
  </div>

  <!-- หน้า Home สำหรับผู้ใช้ที่ล็อกอินแล้ว-->
  <div v-else class="min-h-screen bg-base-100">
    <div class="container mx-auto px-4 py-8">
      <div class="flex flex-col lg:flex-row gap-8 justify-center">
        <!-- Main Content -->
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

        <!-- Sidebar -->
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
