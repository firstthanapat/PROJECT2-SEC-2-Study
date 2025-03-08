<script setup>
  import { ref } from 'vue';
</script>
 
<template>
<div class="max-w-3xl mx-auto p-6">
      <h2 class="text-2xl font-bold mb-4">Comments</h2>
      <textarea 
        class="textarea textarea-bordered w-full mb-4" 
        placeholder="comment here..."
      ></textarea>
      <button 
        class="btn btn-primary w-full"
      >
        Post
      </button>
</div>
</template>
 
<style scoped>

</style>