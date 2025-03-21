<script setup>
import { ref } from "vue";

const username = ref("");
const password = ref("");

const signIn = () => {
  console.log(username.value, password.value);
};
</script>

<template>
  <div class="flex flex-col items-center justify-center">
    <div class="flex flex-col space-y-4 items-center justify-center">
      <div class="form-control w-full max-w-xs">
        <label class="label">
          <span class="label-text">ชื่อผู้ใช้งาน</span>
        </label>
        <input
          type="text"
          v-model="username"
          class="input input-bordered w-full max-w-xs"
        />
      </div>
      <div class="form-control w-full max-w-xs">
        <label class="label">
          <span class="label-text">รหัสผ่าน</span>
        </label>
        <input
          type="password"
          v-model="password"
          class="input input-bordered w-full max-w-xs"
        />
      </div>
      <button class="btn btn-primary w-full max-w-xs" @click="signIn">
        เข้าสู่ระบบ
      </button>
    </div>
  </div>
</template>
