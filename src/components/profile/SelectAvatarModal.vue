<script setup>
import { ref } from "vue";

const props = defineProps({
  isOpen: {
    type: Boolean,
    required: true,
  },
  onClose: {
    type: Function,
    required: true,
  },
  onSelectAvatar: {
    type: Function,
    required: true,
  },
});
</script>

<template>
  <dialog class="modal" :open="isOpen" @click="onClose">
    <div class="modal-box">
      <h2 class="modal-title">Select Avatar</h2>
    </div>
  </dialog>
</template>
