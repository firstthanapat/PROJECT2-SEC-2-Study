<script setup>
import { ref, watch, defineEmits } from "vue";
import { PhMagnifyingGlass, PhX } from "@phosphor-icons/vue";

const props = defineProps({
  users: Array,
});
const emit = defineEmits(["update:filteredUsers", "search"]);

const searchQuery = ref("");

watch(searchQuery, (newValue) => {
  emit("search", newValue);
});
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
