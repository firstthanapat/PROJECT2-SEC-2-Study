<script setup>
import { defineProps, defineEmits } from 'vue';
import { PhX, PhUserCircle} from "@phosphor-icons/vue";  
  const props = defineProps({ newComment: String });
  const emit = defineEmits(['submit', 'close', 'update:newComment']);
  
  const submitComment = () => {
    if (props.newComment.trim()) {
      emit('submit');
    }
  };

</script>
 
<template>
  <div class="fixed inset-0 flex justify-center items-center bg-opacity-50 p-4">
    <div class="absolute inset-0 bg-black opacity-75" @click="$emit('close')"></div>

    <div class="relative bg-white p-6 rounded-xl shadow-xl w-96 max-w-full">
      <div class="flex justify-between items-center mb-4">
        <h2 class="text-xl font-bold text-gray-800">Add a Comment</h2>
        <div class="flex space-x-3">
          <PhX
            :size="24"
            class="text-gray-500 cursor-pointer hover:text-red-500"
            @click="$emit('close')"
          />
        </div>
      </div>

      <div class="flex items-center space-x-2 mb-4">
        <PhUserCircle :size="45" />
        <p class="w-full h-10 p-2 rounded-md">Kandil Reemtohsun</p>
      </div>

      <textarea
        :value="newComment"
        @input="$emit('update:newComment', $event.target.value)"
        rows="4"
        placeholder="Write your comment..."
        class="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
      ></textarea>

      <div class="flex justify-end gap-2 mt-4">
        <button
          @click="submitComment"
          class="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
        >
          Post
        </button>
        <button
          @click="$emit('close')"
          class="bg-gray-200 px-4 py-2 rounded-md hover:bg-gray-300"
        >
          Cancel
        </button>
      </div>
    </div>
  </div>
</template>

 
<style scoped>

</style>
  