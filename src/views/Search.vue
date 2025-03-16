<script setup>
import { ref } from "vue";
import { useRouter } from "vue-router";
import SearchBox from "../components/SearchBox.vue";
import UserSearchResults from "../components/UserSearchResults.vue";
import { PhMagnifyingGlass } from "@phosphor-icons/vue";

const router = useRouter();
const searchQuery = ref("");

const users = ref([
  { id: 1, name: "John Doe", username: "@johndoe", avatar: "https://api.dicebear.com/6.x/avataaars/svg?seed=John" },
  { id: 2, name: "Jane Smith", username: "@janesmith", avatar: "https://api.dicebear.com/6.x/avataaars/svg?seed=Jane" },
  { id: 3, name: "Bob Wilson", username: "@bobwilson", avatar: "https://api.dicebear.com/6.x/avataaars/svg?seed=Bob" },
  { id: 4, name: "Alice Johnson", username: "@alicejohnson", avatar: "https://api.dicebear.com/6.x/avataaars/svg?seed=Alice" },
  { id: 5, name: "Charlie Brown", username: "@charliebrown", avatar: "https://api.dicebear.com/6.x/avataaars/svg?seed=Charlie" },
  { id: 6, name: "Diana Ross", username: "@dianaross", avatar: "https://api.dicebear.com/6.x/avataaars/svg?seed=Diana" },
  { id: 7, name: "Ethan Davis", username: "@ethandavis", avatar: "https://api.dicebear.com/6.x/avataaars/svg?seed=Ethan" },
  { id: 8, name: "Fiona Green", username: "@fionagreen", avatar: "https://api.dicebear.com/6.x/avataaars/svg?seed=Fiona" },
  { id: 9, name: "George White", username: "@georgewhite", avatar: "https://api.dicebear.com/6.x/avataaars/svg?seed=George" },
]);

const filteredUsers = ref([]);

const handleSearch = (query) => {
  searchQuery.value = query;
  if (!query.trim()) {
    filteredUsers.value = [];
    return;
  }
  
  filteredUsers.value = users.value.filter(user => 
    user.name.toLowerCase().includes(query.toLowerCase()) ||
    user.username.toLowerCase().includes(query.toLowerCase())
  );
};

const handleUserClick = (user) => {
  router.push(`/users/${user.id}`);
};
</script>

<template>
  <div class="container mx-auto px-4 py-8">
    <div class="flex justify-center mb-8">
      <h1 class="text-2xl font-bold">Search</h1>
    </div>
    <div class="flex flex-col items-center">
      <div class="w-full max-w-2xl">
        <SearchBox @search="handleSearch" />
      </div>
      
      <!-- Show message when no results found -->
      <div v-if="searchQuery && filteredUsers.length === 0" 
           class="text-gray-500 mt-8 text-center">
        No users found matching your search.
      </div>
      
      <!-- Show results only when there's a search query -->
      <UserSearchResults 
        v-if="searchQuery && filteredUsers.length > 0"
        :users="filteredUsers"
        :onUserClick="handleUserClick"
      />
    </div>
  </div>
</template>