<script setup>
import { PhClock, PhX } from "@phosphor-icons/vue";

const props = defineProps({
  recentSearches: {
    type: Array,
    required: true,
  },
  onUserClick: {
    type: Function,
    required: true,
  },
  onRemoveSearch: {
    type: Function,
    required: true,
  },
  onClearAll: {
    type: Function,
    required: true,
  },
});
</script>

<template>
  <div
    class="w-full max-w-2xl mt-8 bg-white/50 backdrop-blur-lg rounded-lg shadow-md border border-white/40 p-4"
  >
    <div class="flex justify-between items-center mb-4">
      <div class="flex items-center gap-2">
        <PhClock :size="20" />
        <h2 class="text-lg font-semibold">Recents</h2>
      </div>
      <button
        @click="onClearAll"
        class="text-sm text-gray-500 hover:text-gray-700 hover:underline"
      >
        Clear All
      </button>
    </div>
    <div class="flex flex-col gap-2">
      <div
        v-for="user in recentSearches"
        :key="user.id"
        class="flex items-center justify-between p-2 hover:bg-base-200 rounded-lg transition-colors"
      >
        <div
          class="flex items-center cursor-pointer"
          @click="onUserClick(user)"
        >
          <img
            :src="user.avatar"
            :alt="user.name"
            class="w-8 h-8 rounded-full mr-3"
          />
          <div>
            <h3 class="font-medium">{{ user.name }}</h3>
            <p class="text-sm text-gray-500">{{ user.username }}</p>
          </div>
        </div>
        <button
          @click="onRemoveSearch(user.id)"
          class="p-1 hover:bg-gray-200 rounded-full"
        >
          <PhX :size="16" />
        </button>
      </div>
    </div>
  </div>
</template>
