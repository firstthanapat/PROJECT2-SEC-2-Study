<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import SearchBox from "../components/SearchBox.vue";
import UserSearchResults from "../components/UserSearchResults.vue";
import RecentSearches from "../components/RecentSearches.vue";
import { Fetcher } from "@/libs";

// Constants
const MAX_RECENT_SEARCHES = 5;
const STORAGE_KEY = "recentSearches";

// State
const router = useRouter();
const searchQuery = ref("");
const recentSearches = ref([]);
const searchResults = ref([]);
const isLoading = ref(false);

// Local Storage Management
const loadRecentSearches = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      recentSearches.value = JSON.parse(saved);
    }
  } catch (error) {
    console.error('Error loading recent searches:', error);
  }
};

const saveRecentSearches = () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(recentSearches.value));
};

// Recent Searches Management
const addToRecentSearches = (user) => {
  // Remove if exists and add to beginning
  recentSearches.value = [
    user,
    ...recentSearches.value.filter(recent => recent.id !== user.id)
  ].slice(0, MAX_RECENT_SEARCHES);
  
  saveRecentSearches();
};

const removeFromRecentSearches = (userId) => {
  recentSearches.value = recentSearches.value.filter(user => user.id !== userId);
  saveRecentSearches();
};

const clearRecentSearches = () => {
  recentSearches.value = [];
  localStorage.removeItem(STORAGE_KEY);
};

// Search Functionality
const handleSearch = async (query) => {
  searchQuery.value = query;
  if (!query.trim()) {
    searchResults.value = [];
    return;
  }

  try {
    isLoading.value = true;
    searchResults.value = await Fetcher.user.search(query);
  } catch (error) {
    console.error('Error searching users:', error);
    searchResults.value = [];
  } finally {
    isLoading.value = false;
  }
};

// Navigation
const handleUserClick = (user) => {
  addToRecentSearches(user);
  if (user.isOwnProfile) {
    router.push('/my-profile');
  } else {
    router.push(`/users/${user.id}`);
  }
};

// Lifecycle Hooks
onMounted(loadRecentSearches);
</script>

<template>
  <div class="container mx-auto px-4 py-8">
    <div class="flex justify-center mb-8">
      <h1 class="text-2xl font-bold">Search</h1>
    </div>

    <div class="flex flex-col items-center py-12 px-4">
      <!-- Search Input -->
      <div class="w-full max-w-2xl">
        <SearchBox @search="handleSearch" />
      </div>

      <!-- Loading State -->
      <div v-if="isLoading" class="mt-4 text-center text-gray-500">
        Loading...
      </div>

      <!-- Recent Searches -->
      <RecentSearches
        v-if="!searchQuery && recentSearches.length > 0"
        :recentSearches="recentSearches"
        :onUserClick="handleUserClick"
        :onRemoveSearch="removeFromRecentSearches"
        :onClearAll="clearRecentSearches"
      />

      <!-- No Results -->
      <div
        v-if="searchQuery && !isLoading && searchResults.length === 0"
        class="mt-2 text-center text-gray-700 bg-white/30 backdrop-blur-lg p-5 rounded-2xl shadow-md border border-white/40"
      >
        No users found matching your search.
      </div>

      <!-- Search Results -->
      <div
        v-if="searchQuery && searchResults.length > 0"
        class="w-full max-w-2xl mt-0.5 bg-white/50 backdrop-blur-lg rounded-b-lg shadow-md border border-white/40"
      >
        <UserSearchResults
          :users="searchResults"
          :onUserClick="handleUserClick"
        />
      </div>
    </div>
  </div>
</template>
