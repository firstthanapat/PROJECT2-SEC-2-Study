<script setup>
import SearchBox from './SearchBox.vue';
import { useAuthenDialogStore } from '../stores/authen-dialog';
// test data
const users = [
  { id: 1, name: 'yuugq' },
  { id: 2, name: 'yuuq123' },
  { id: 3, name: 'yuuta' },
  { id: 4, name: 'yulq' },
  { id: 5, name: 'valorantplayer' }
];

const authenDialogStore = useAuthenDialogStore();
</script>

<template>
  <nav class="navbar bg-base-100 shadow-md px-6 py-3 flex justify-between items-center rounded-lg">
    <!-- Logo -->
    <div class="flex items-center gap-2 text-xl font-bold text-primary">
      <span class="text-2xl">🚀</span> MyApp
    </div>
    <!-- ปุ่มอื่นๆ -->
    <div class="flex items-center gap-4">
      <button class="btn btn-outline btn-primary" @click="authenDialogStore.open('signIn')">เข้าสู่ระบบ</button>
      <button class="btn btn-primary" @click="authenDialogStore.open('signUp')">สมัครสมาชิก</button>
    </div>
  </nav>
</template>

<style scoped>
</style>