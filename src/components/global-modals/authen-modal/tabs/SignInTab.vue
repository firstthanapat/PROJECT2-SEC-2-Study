<script setup>
import { ref } from "vue";
import { PhWarning } from "@phosphor-icons/vue";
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


const error = ref("");

const validateForm = () => {
  error.value = "";
  if (data.value.username.trim() === "") {
    error.value = "Username is required";
    return false;
  }
  if (data.value.password.trim() === "") {
    error.value = "Password is required";
    return false;
  }
  return true;
};

</script>

<template>
  <form @submit.prevent="validateForm() ? props.onSignIn(data) : null">
    <div class="flex flex-col items-center justify-center">
      <div class="flex flex-col space-y-4 items-center justify-center">
        <div class="form-control w-full max-w-xs">
          <label class="label">
            <span class="label-text">Username</span>
          </label>
          <input
            type="text"
            v-model="data.username"
            class="input input-bordered w-full max-w-xs"
          />
        </div>
        <div class="form-control w-full max-w-xs">
          <label class="label">
            <span class="label-text">Password</span>
          </label>
          <input
            type="password"
            v-model="data.password"
            class="input input-bordered w-full max-w-xs"
          />
        </div>
        <div v-if="error" class="w-full max-w-xs alert alert-error alert-soft mt-4">
          <PhWarning class="w-6 h-6 shrink-0 stroke-current" />
          <span>{{ error }}</span>
        </div>
        <button class="btn btn-primary w-full max-w-xs" type="submit">
          Sign In
        </button>
      </div>
    </div>
  </form>
</template>
