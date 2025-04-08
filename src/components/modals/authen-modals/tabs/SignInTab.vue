<script setup>
import { ref, defineProps } from "vue";

const props = defineProps({
  onSignIn: {
    type: Function,
    required: true,
  },
});
const data = ref({
  username: "",
  password: "",
});
</script>

<template>
  <form @submit.prevent="props.onSignIn(data)">
    <div class="flex flex-col items-center justify-center">
      <div class="flex flex-col space-y-4 items-center justify-center">
        <div class="form-control w-full max-w-xs">
          <label class="label">
            <span class="label-text">ชื่อผู้ใช้งาน</span>
          </label>
          <input
            type="text"
            v-model="data.username"
            class="input input-bordered w-full max-w-xs"
          />
        </div>
        <div class="form-control w-full max-w-xs">
          <label class="label">
            <span class="label-text">รหัสผ่าน</span>
          </label>
          <input
            type="password"
            v-model="data.password"
            class="input input-bordered w-full max-w-xs"
          />
        </div>
        <button class="btn btn-primary w-full max-w-xs" type="submit">
          เข้าสู่ระบบ
        </button>
      </div>
    </div>
  </form>
</template>
