<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import SearchBox from "../components/SearchBox.vue";
import UserSearchResults from "../components/UserSearchResults.vue";
import RecentSearches from "../components/RecentSearches.vue";

const router = useRouter();
const searchQuery = ref("");
const recentSearches = ref([]);
const MAX_RECENT_SEARCHES = 5;

// Load recent searches from localStorage
onMounted(() => {
  const saved = localStorage.getItem("recentSearches");
  if (saved) {
    recentSearches.value = JSON.parse(saved);
  }
});

const users = ref([
  {
    id: 1,
    name: "John Doe",
    username: "@test",
    avatar: "https://api.dicebear.com/6.x/avataaars/svg?seed=John",
  },
  {
    id: 2,
    name: "Jane Smith",
    username: "@janesmith",
    avatar: "https://api.dicebear.com/6.x/avataaars/svg?seed=Jane",
  },
  {
    id: 3,
    name: "Bob Wilson",
    username: "@bobwilson",
    avatar: "https://api.dicebear.com/6.x/avataaars/svg?seed=Bob",
  },
  {
    id: 4,
    name: "Alice Johnson",
    username: "@alicejohnson",
    avatar: "https://api.dicebear.com/6.x/avataaars/svg?seed=Alice",
  },
  {
    id: 5,
    name: "Charlie Brown",
    username: "@charliebrown",
    avatar: "https://api.dicebear.com/6.x/avataaars/svg?seed=Charlie",
  },
  {
    id: 6,
    name: "Diana Ross",
    username: "@dianaross",
    avatar: "https://api.dicebear.com/6.x/avataaars/svg?seed=Diana",
  },
  {
    id: 7,
    name: "Ethan Davis",
    username: "@ethandavis",
    avatar: "https://api.dicebear.com/6.x/avataaars/svg?seed=Ethan",
  },
  {
    id: 8,
    name: "Fiona Green",
    username: "@fionagreen",
    avatar: "https://api.dicebear.com/6.x/avataaars/svg?seed=Fiona",
  },
  {
    id: 9,
    name: "George White",
    username: "@georgewhite",
    avatar: "https://api.dicebear.com/6.x/avataaars/svg?seed=George",
  },
]);

const filteredUsers = ref([]);

const addToRecentSearches = (user) => {
  // Remove if already exists
  recentSearches.value = recentSearches.value.filter(
    (recent) => recent.id !== user.id
  );
  // Add to beginning
  recentSearches.value.unshift(user);
  // Keep only MAX_RECENT_SEARCHES items
  if (recentSearches.value.length > MAX_RECENT_SEARCHES) {
    recentSearches.value = recentSearches.value.slice(0, MAX_RECENT_SEARCHES);
  }
  // Save to localStorage
  localStorage.setItem("recentSearches", JSON.stringify(recentSearches.value));
};

const removeFromRecentSearches = (userId) => {
  recentSearches.value = recentSearches.value.filter(
    (user) => user.id !== userId
  );
  localStorage.setItem("recentSearches", JSON.stringify(recentSearches.value));
};

const clearRecentSearches = () => {
  recentSearches.value = [];
  localStorage.removeItem("recentSearches");
};

const handleSearch = (query) => {
  searchQuery.value = query;
  if (!query.trim()) {
    filteredUsers.value = [];
    return;
  }

  filteredUsers.value = users.value.filter(
    (user) =>
      user.name.toLowerCase().includes(query.toLowerCase()) ||
      user.username.toLowerCase().includes(query.toLowerCase())
  );
};

const handleUserClick = (user) => {
  addToRecentSearches(user);
  router.push(`/users/${user.id}`);
};
</script>

<template>
  <div class="container mx-auto px-4 py-8">
    <div class="flex justify-center mb-8">
      <h1 class="text-2xl font-bold">Search</h1>
    </div>
    <div class="flex flex-col items-center py-12 px-4">
      <!-- SearchBox Component -->
      <div class="w-full max-w-2xl">
        <SearchBox @search="handleSearch" />
      </div>

      <!-- Recent Component -->
      <RecentSearches
        v-if="!searchQuery && recentSearches.length > 0"
        :recentSearches="recentSearches"
        :onUserClick="handleUserClick"
        :onRemoveSearch="removeFromRecentSearches"
        :onClearAll="clearRecentSearches"
      />

      <!-- message when no results found -->
      <div
        v-if="searchQuery && filteredUsers.length === 0"
        class="mt-2 text-center text-gray-700 bg-white/30 backdrop-blur-lg p-5 rounded-2xl shadow-md border border-white/40"
      >
        No users found matching your search.
      </div>

      <!-- UserSearchResults Component -->
      <div
        v-if="searchQuery && filteredUsers.length > 0"
        class="w-full max-w-2xl mt-0.5 bg-white/50 backdrop-blur-lg rounded-b-lg shadow-md border border-white/40"
      >
        <UserSearchResults
          :filteredUsers="filteredUsers"
          :onUserClick="handleUserClick"
        />
      </div>
    </div>
  </div>
</template>
