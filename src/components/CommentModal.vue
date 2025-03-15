<script setup>
import { defineProps, defineEmits } from 'vue';
  
  const props = defineProps({ newComment: String });
  const emit = defineEmits(['submit', 'close', 'update:newComment']);
  
  const submitComment = () => {
    if (props.newComment.trim()) {
      emit('submit');
    }
  };

</script>
 
<template>
<div class="fixed inset-0 bg-black/30 flex justify-center items-center ">
      <div class="bg-white p-6 rounded-2xl shadow-lg max-w-2xl w-full">
        <h2 class="text-xl font-bold mb-4">Add a Comment</h2>
        <textarea
          :value="newComment"
          @input="$emit('update:newComment', $event.target.value)"
          class="textarea textarea-bordered w-full"
          placeholder="Write your comment..."
        ></textarea>
        <div class="flex justify-end gap-2 mt-4">
          <button @click="submitComment" class="btn btn-success">Submit</button>
          <button @click="$emit('close')" class="btn btn-ghost">Cancel</button>
        </div>
      </div>
    </div>

</template>
 
<style scoped>

</style>
  