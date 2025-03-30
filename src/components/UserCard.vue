<script setup>
defineProps({
  user: {
    type: Object,
    required: true
  },
  onUserClick: {
    type: Function,
    required: true
  },
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg'].includes(value)
  }
});

const sizes = {
  sm: {
    image: 'w-8 h-8',
    name: 'font-medium',
    username: 'text-sm'
  },
  md: {
    image: 'w-12 h-12',
    name: 'font-semibold',
    username: 'text-base'
  },
  lg: {
    image: 'w-16 h-16',
    name: 'text-xl font-semibold',
    username: 'text-lg'
  }
};
</script>

<template>
  <div
    class="flex items-center cursor-pointer"
    @click="onUserClick(user)"
  >
    <img
      :src="user.avatar || `https://api.dicebear.com/6.x/avataaars/svg?seed=${user.username}`"
      :alt="user.firstName"
      :class="[sizes[size].image, 'rounded-full mr-3']"
    />
    <div>
      <h3 :class="sizes[size].name">{{ user.firstName }} {{ user.lastName }}</h3>
      <p :class="[sizes[size].username, 'text-gray-500']">{{ user.username }}</p>
    </div>
  </div>
</template> 