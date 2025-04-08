<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const router = useRouter();
const password = ref('');
const error = ref('');

const handleLogin = () => {
  if (password.value === 'INT203') {
      // Store admin status in sessionStorage
    sessionStorage.setItem('isAdmin', 'true');
    router.push('/admin/dashboard');
  } else {
    error.value = 'รหัสผ่านไม่ถูกต้อง';
  }
};
</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 to-secondary/10">
    <div class="bg-white/50 backdrop-blur-lg p-8 rounded-lg shadow-lg border border-white/40 w-full max-w-md">
      <h1 class="text-2xl font-bold text-center mb-6">Admin Login</h1>
      
      <form @submit.prevent="handleLogin" class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">รหัสผ่าน</label>
          <input
            v-model="password"
            type="password"
            class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent"
            placeholder="กรุณากรอกรหัสผ่าน"
            required
          />
        </div>

        <div v-if="error" class="text-red-500 text-sm text-center">
          {{ error }}
        </div>

        <button
          type="submit"
          class="w-full bg-primary text-white py-2 rounded-lg hover:bg-primary/90 transition-colors"
        >
          เข้าสู่ระบบ
        </button>
      </form>
    </div>
  </div>
</template> 