<script setup>
import { ref, watch, defineEmits } from "vue";
import { PhMagnifyingGlass, PhX } from "@phosphor-icons/vue";

const props = defineProps({
  users: Array,
});
const emit = defineEmits(["update:filteredUsers", "search"]);

const searchQuery = ref("");
const userSuggestions = ref([]);
const isSearchOpen = ref(true);
const isLoading = ref(false);

const searchUsers = () => {
  isLoading.value = true;
  setTimeout(() => {
    userSuggestions.value = searchQuery.value.trim()
      ? props.users.filter((user) =>
          user.name.toLowerCase().includes(searchQuery.value.toLowerCase())
        )
      : [];
    emit("update:filteredUsers", userSuggestions.value);
    isLoading.value = false;
  }, 300);
};

watch(searchQuery, (newValue) => {
  emit('search', newValue);
});

const toggleSearch = () => {
  if (!isSearchOpen.value) {
    searchQuery.value = "";
    userSuggestions.value = [];
    emit("update:filteredUsers", props.users);
  }
};
</script>

<template>
  <div class="relative">
    <div class="relative flex items-center">
      <PhMagnifyingGlass class="absolute left-3" :size="20" color="#666" />
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search users..."
        class="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
      />
    </div>
  </div>
</template>