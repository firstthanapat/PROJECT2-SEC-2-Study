<script setup>
import { defineProps } from 'vue';
  
defineProps({ comment: Object });

</script>
 
<template>
 <div class="card mt-4 border border-gray-300 shadow-md rounded-xl">
      <div class="card-body p-4">
        <p class="text-gray-800">{{ comment.text }}</p>
      </div>
    </div>
</template>
 
<style scoped>

</style>