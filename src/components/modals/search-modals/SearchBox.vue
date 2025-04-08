<script setup>
import { ref, watch } from "vue";
import { PhMagnifyingGlass } from "@phosphor-icons/vue";

const emit = defineEmits(["search"]);
const searchQuery = ref("");
const searchType = ref("all"); 

const handleSearch = () => {
  emit("search", {
    query: searchQuery.value,
    type: searchType.value
  });
};

watch([searchQuery, searchType], () => {
  handleSearch();
});
</script>

<template>
  <div class="relative">
    <div class="relative flex items-center">
      <PhMagnifyingGlass class="absolute left-3" :size="20" color="#666" />
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search users"
        class="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
      />
    </div>
    <div class="flex gap-2 mt-2">
      <button
        v-for="type in ['all', 'users']"
        :key="type"
        @click="searchType = type"
        :class="[
          'px-3 py-1 rounded-full text-sm',
          searchType === type
            ? 'bg-primary text-white'
            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
        ]"
      >
        {{ type.charAt(0).toUpperCase() + type.slice(1) }}
      </button>
    </div>
  </div>
</template>
