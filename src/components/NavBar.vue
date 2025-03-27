<script setup>
import { useAuthenDialogStore, useAuthDataStore} from '@/stores';

const authenDialogStore = useAuthenDialogStore();
const authDataStore = useAuthDataStore();
</script>

<template>
  <nav class="navbar bg-base-100 shadow-md px-6 py-3 flex justify-between items-center rounded-lg">
    <!-- Logo -->
    <div class="flex items-center gap-2 text-xl font-bold text-primary">
      <span class="text-2xl">🚀</span> MyApp
    </div>
    <!-- ปุ่มอื่นๆ -->
    <div v-if="!authDataStore.user" class="flex items-center gap-4">
      <button class="btn btn-outline btn-primary" @click="authenDialogStore.open('signIn')">เข้าสู่ระบบ</button>
      <button class="btn btn-primary" @click="authenDialogStore.open('signUp')">สมัครสมาชิก</button>
    </div>
    <div v-else class="flex items-center gap-4">
      <button class="btn btn-outline btn-primary" @click="authDataStore.dropUser()">ออกจากระบบ</button>
    </div>
  </nav>
</template>

<style scoped>
</style>