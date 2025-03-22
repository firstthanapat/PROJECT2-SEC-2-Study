<script setup>
import { ref, defineProps } from 'vue';
import { PhUserCircle, PhDotsThreeVertical, PhWarning, PhBookmarkSimple, PhThumbsUp, PhThumbsDown, PhArrowElbowDownRight } from "@phosphor-icons/vue";

const props = defineProps({
  comment: {
    type: Object,
    required: true,
  },
});

const swithdot = ref(false);

const formatTime = (timestamp) => {
  const timestampInMilliseconds = typeof timestamp === 'string' ? Date.parse(timestamp) : timestamp;
  const diff = Date.now() - timestampInMilliseconds;
  const minutes = Math.floor(diff / (1000 * 60));
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 0) {
    return `${days}d ago`;
  } else if (hours > 0) {
    return `${hours}hr ago`;
  } else {
    return `${minutes}min ago`;
  }
};

const ShowPageDot = () => {
  swithdot.value = !swithdot.value;
};
</script>

<template>
  <div class="flex flex-col border border-gray-300 shadow-md rounded-xl p-4 mt-4">
    <div class="flex items-start">
      <PhUserCircle :size="40" weight="bold" class="mr-3" />
      <div class="w-full">
        <div class="flex justify-between items-center">
          <div class="flex items-center">
            <h2 class="font-bold mr-2">{{ comment.name }}</h2>
            <p class="text-gray-400 text-sm">{{ formatTime(comment.timestamp) }}</p>
          </div>
          <div class="relative">
            <PhDotsThreeVertical :size="20" weight="bold" class="cursor-pointer" @click="ShowPageDot" />
            <ul v-if="swithdot" class="absolute right-0 mt-2 bg-base-200 rounded-box w-40 shadow-lg">
              <li>
                <a class="text-sm flex justify-between">
                  <p>Save</p>
                  <PhBookmarkSimple :size="20" weight="bold" />
                </a>
              </li>
              <li class="text-red-600 mt-2">
                <a class="flex justify-between">
                  <p class="text-sm">Report</p>
                  <PhWarning :size="20" weight="bold" />
                </a>
              </li>
            </ul>
          </div>
        </div>
        <p class="text-gray-800 mt-2">{{ comment.text }}</p>
        
        <!-- Like, Dislike, Reply Buttons -->
        <div class="flex space-x-2 mt-3">
          <button @click="$emit('like')" class="btn btn-sm btn-outline">
            <PhThumbsUp :size="16" class="mr-1" /> {{ comment.likes }}
          </button>
          <button @click="$emit('dislike')" class="btn btn-sm btn-outline">
            <PhThumbsDown :size="16" class="mr-1" /> {{ comment.dislikes }}
          </button>
          <button @click="$emit('reply')" class="btn btn-sm btn-outline">
            <PhArrowElbowDownRight :size="16" class="mr-1" /> Reply
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>
