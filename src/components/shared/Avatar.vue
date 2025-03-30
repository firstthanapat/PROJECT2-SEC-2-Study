<script setup>
const props = defineProps({
  avatar: {
    type: String,
    required: true,
  },
  class: {
    type: String,
    default: "w-24",
  },
});
</script>

<template>
  <div class="avatar">
    <div :class="props.class + ' rounded-full'">
      <img :src="`/public/images/avatars/${props.avatar}`" alt="avatar" />
    </div>
  </div>
</template>
