<script setup>
import SearchBar from './SearchBar.vue';

// test data
const users = [
  { id: 1, name: 'yuugq' },
  { id: 2, name: 'yuuq123' },
  { id: 3, name: 'yuuta' },
  { id: 4, name: 'yulq' },
  { id: 5, name: 'valorantplayer' }
];
</script>

<template>
  <nav class="navbar bg-base-100 shadow-md px-6 py-3 flex justify-between items-center rounded-lg">
    <!-- Logo -->
    <div class="flex items-center gap-2 text-xl font-bold text-primary">
      <span class="text-2xl">🚀</span> MyApp
    </div>

    <!-- Search Box -->
    <div class="flex-1 mx-4 max-w-lg">
      <SearchBar :users="users" />
    </div>

    <!-- ปุ่มอื่นๆ -->
    <div class="flex items-center gap-4">
      <button class="btn btn-outline btn-primary">เข้าสู่ระบบ</button>
      <button class="btn btn-primary">สมัครสมาชิก</button>
    </div>
  </nav>
</template>

<style scoped>
</style>