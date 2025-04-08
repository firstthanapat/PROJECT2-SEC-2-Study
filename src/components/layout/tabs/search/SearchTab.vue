<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import SearchBox from "./SearchBox.vue";
import RecentSearches from "./RecentSearches.vue";
import SearchResults from "./SearchResults.vue";
import { Fetcher } from "@/libs";
import Sheet from "@/components/shared/Sheet.vue";

const router = useRouter();
const emit = defineEmits(["close"]);
const searchResults = ref([]);
const postResults = ref([]);
const recentSearches = ref([]);
const isLoading = ref(false);
const currentSearchType = ref("all");

defineProps({
  isOpen: {
    type: Boolean,
    required: true,
  },
  onClose: {
    type: Function,
    required: true,
  },
});

const loadRecentSearches = () => {
  const saved = localStorage.getItem("recentSearches");
  if (saved) {
    recentSearches.value = JSON.parse(saved);
  }
};

const saveRecentSearches = () => {
  localStorage.setItem("recentSearches", JSON.stringify(recentSearches.value));
};

const handleSearch = async ({ query, type }) => {
  if (!query.trim()) {
    searchResults.value = [];
    postResults.value = [];
    return;
  }

  currentSearchType.value = type;
  try {
    isLoading.value = true;
    searchResults.value = [];
    postResults.value = [];

    if (type === "all" || type === "users") {
      const userResponse = await Fetcher.user.search(query);
      if (Array.isArray(userResponse)) {
        searchResults.value = userResponse;
      }
    }
  } catch (error) {
    console.error("Error searching:", error);
    searchResults.value = [];
    postResults.value = [];
  } finally {
    isLoading.value = false;
  }
};

const handleUserClick = async (user) => {
  if (!recentSearches.value.some((recent) => recent.id === user.id)) {
    recentSearches.value.unshift(user);
    if (recentSearches.value.length > 5) {
      recentSearches.value = recentSearches.value.slice(0, 5);
    }
    saveRecentSearches();
  }

  emit("close");

  try {
    if (user.isOwnProfile) {
      await router.push("/my-profile");
    } else {
      await router.push(`/users/${user.id}`);
    }
  } catch (error) {
    console.error("Navigation error:", error);
  }
};

const handlePostClick = async (post) => {
  emit("close");
  try {
    await router.push(`/post/${post.id}`);
  } catch (error) {
    console.error("Navigation error:", error);
  }
};

const removeRecentSearch = (userId) => {
  recentSearches.value = recentSearches.value.filter(
    (user) => user.id !== userId
  );
  saveRecentSearches();
};

const clearAllRecentSearches = () => {
  recentSearches.value = [];
  saveRecentSearches();
};

loadRecentSearches();
</script>

<template>
  <Sheet title="Search" :onClose="onClose" :isOpen="isOpen">
    <SearchBox @search="handleSearch" />

    <div v-if="isLoading" class="flex justify-center my-8">
      <div class="loading loading-spinner loading-lg"></div>
    </div>

    <template v-else>
      <SearchResults
        v-if="
          (currentSearchType === 'all' || currentSearchType === 'users') &&
          searchResults.length > 0
        "
        :users="searchResults"
        :onUserClick="handleUserClick"
      />

      <RecentSearches
        v-else-if="
          recentSearches.length > 0 &&
          !searchResults.length &&
          !postResults.length
        "
        :recentSearches="recentSearches"
        :onUserClick="handleUserClick"
        :onRemoveSearch="removeRecentSearch"
        :onClearAll="clearAllRecentSearches"
      />

      <div
        v-else-if="!searchResults.length && !postResults.length"
        class="text-center text-gray-500 mt-8"
      >
        No results found
      </div>
    </template>
  </Sheet>
</template>
<style scoped></style>
