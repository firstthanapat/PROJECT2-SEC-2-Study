<script setup>
import { PhPlus, PhMagnifyingGlass } from "@phosphor-icons/vue";
</script>

<template>
  <!-- Features Card -->
  <div class="card bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-md transition-all duration-300">
    <div class="card-body">
      <h3 class="card-title mb-4">Why join our community?</h3>
      <div class="space-y-4">
        <div class="flex items-center gap-4">
          <div
            class="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center"
          >
            <PhPlus :size="24" class="text-primary" />
          </div>
          <div>
            <h4 class="font-medium">Create Posts</h4>
            <p class="text-sm text-gray-500">
              Share your thoughts with the world
            </p>
          </div>
        </div>
        <div class="flex items-center gap-4">
          <div
            class="w-12 h-12 rounded-full bg-secondary/20 flex items-center justify-center"
          >
            <PhMagnifyingGlass :size="24" class="text-secondary" />
          </div>
          <div>
            <h4 class="font-medium">Discover Content</h4>
            <p class="text-sm text-gray-500">Find posts that interest you</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
