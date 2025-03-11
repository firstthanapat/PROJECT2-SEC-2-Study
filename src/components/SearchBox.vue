<script setup>
import { ref, watch } from "vue";
import { PhMagnifyingGlass, PhX } from "@phosphor-icons/vue";

const props = defineProps({
  users: Array,
});

const searchQuery = ref("");
const userSuggestions = ref([]);
const isSearchOpen = ref(false);
const isLoading = ref(false);

// ค้นหาผู้ใช้
const searchUsers = () => {
  isLoading.value = true;
  setTimeout(() => {
    userSuggestions.value = searchQuery.value.trim()
      ? props.users.filter((user) =>
          user.name.toLowerCase().includes(searchQuery.value.toLowerCase())
        )
      : [];
    isLoading.value = false;
  }, 300);
};

watch(searchQuery, searchUsers);

const toggleSearch = () => {
  isSearchOpen.value = !isSearchOpen.value;
  if (!isSearchOpen.value) {
    searchQuery.value = "";
    userSuggestions.value = [];
  }
};
</script>

<template>
  <div class="flex items-center relative">
    <button class="btn btn-ghost btn-circle" @click="toggleSearch">
      <PhMagnifyingGlass
        v-if="!isSearchOpen"
        :size="32"
        color="#303030"
        weight="bold"
        class="transition-transform duration-300"
        :class="{ 'rotate-90': isSearchOpen }"
      />
      <PhX 
        v-else 
        :size="32" 
        color="#303030" 
        weight="bold"
        class="transition-transform duration-300"
        :class="{ 'rotate-90': !isSearchOpen }"
      />
    </button>

    <!-- Input Search -->
    <div class="relative">
      <transition
        enter-active-class="transition-all duration-300 ease-out"
        enter-from-class="transform opacity-0 -translate-x-4"
        enter-to-class="transform opacity-100 translate-x-0"
        leave-active-class="transition-all duration-300 ease-in"
        leave-from-class="transform opacity-100 translate-x-0"
        leave-to-class="transform opacity-0 -translate-x-4"
      >
        <input
          v-if="isSearchOpen"
          v-model="searchQuery"
          type="text"
          placeholder="ค้นหาผู้ใช้..."
          class="input input-bordered w-64 ml-2 focus:ring-primary focus:outline-none"
        />
      </transition>

      <!-- Dropdown -->
      <transition
        enter-active-class="transition-all duration-200 ease-out"
        enter-from-class="transform opacity-0 scale-95"
        enter-to-class="transform opacity-100 scale-100"
        leave-active-class="transition-all duration-200 ease-in"
        leave-from-class="transform opacity-100 scale-100"
        leave-to-class="transform opacity-0 scale-95"
      >
        <ul
          v-if="isSearchOpen && searchQuery.trim()"
          class="absolute z-10 w-64 mt-1 bg-base-100 shadow-lg rounded-lg border border-gray-200"
        >
          <li v-if="isLoading" class="p-3 text-gray-500">กำลังโหลด...</li>
          <li v-else-if="userSuggestions.length === 0" class="p-3 text-gray-500">
            ไม่พบผู้ใช้งาน
          </li>
          <li
            v-for="user in userSuggestions"
            :key="user.id"
            class="p-3 hover:bg-primary hover:text-white cursor-pointer rounded-lg transition-colors"
          >
            {{ user.name }}
          </li>
        </ul>
      </transition>
    </div>
  </div>
</template>

<style scoped>
.input {
  transition: all 0.3s ease-in-out;
}
</style>
