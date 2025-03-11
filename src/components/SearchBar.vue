<script setup>
import { ref, watch } from 'vue';

defineProps({
  users: Array,
});

const searchQuery = ref('');
const userSuggestions = ref([]);
const isSearchOpen = ref(false);
const isLoading = ref(false);

// ค้นหาผู้ใช้
const searchUsers = () => {
  isLoading.value = true;
  setTimeout(() => {
    userSuggestions.value = searchQuery.value.trim()
      ? users.filter(user => user.name.toLowerCase().includes(searchQuery.value.toLowerCase()))
      : [];
    isLoading.value = false;
  }, 300);
};

watch(searchQuery, searchUsers);

const toggleSearch = () => {
  isSearchOpen.value = !isSearchOpen.value;
  if (!isSearchOpen.value) {
    searchQuery.value = '';
    userSuggestions.value = [];
  }
};
</script>

<template>
  <div class="flex items-center relative">
    <button class="btn btn-ghost btn-circle" @click="toggleSearch">
      <svg v-if="!isSearchOpen" xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-4.35-4.35M16.5 10.5a6 6 0 1 0-12 0 6 6 0 0 0 12 0z"/>
      </svg>
      <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
      </svg>
    </button>

    <!-- Input Search -->
    <div class="relative">
      <input 
        v-if="isSearchOpen"
        v-model="searchQuery"
        type="text"
        placeholder="ค้นหาผู้ใช้..."
        class="input input-bordered w-64 ml-2 transition-all duration-300 focus:ring-primary focus:outline-none"
      />

      <!-- Dropdown -->
      <ul v-if="isSearchOpen && searchQuery.trim()" class="absolute z-10 w-64 mt-1 bg-base-100 shadow-lg rounded-lg border border-gray-200">
        <li v-if="isLoading" class="p-3 text-gray-500">กำลังโหลด...</li>
        <li v-else-if="userSuggestions.length === 0" class="p-3 text-gray-500">ไม่พบผู้ใช้งาน</li>
        <li v-for="user in userSuggestions" :key="user.id" class="p-3 hover:bg-primary hover:text-white cursor-pointer rounded-lg transition-colors">
          {{ user.name }}
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.input {
  transition: all 0.3s ease-in-out;
}
</style>
