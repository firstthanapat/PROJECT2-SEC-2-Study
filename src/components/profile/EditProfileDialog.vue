<script setup>
import { ref } from 'vue';

defineProps({
  isOpen: {
    type: Boolean,
    required: true,
  },
});

</script>

<template>
  <dialog :open="isOpen" class="modal">
    <div class="modal-box">
      <h1>Edit Profile</h1>
    </div>
  </dialog>
</template>