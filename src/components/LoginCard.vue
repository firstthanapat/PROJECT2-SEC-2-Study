<script setup>
import { useAuthenDialogStore } from "@/stores";
import { PhArrowRight } from "@phosphor-icons/vue";

const handleLogin = () => {
  authenDialogStore.open("signIn");
};

const authenDialogStore = useAuthenDialogStore();

</script>

<template>
  <div class="card bg-white/80 backdrop-blur-sm shadow-sm hover:shadow-md transition-all duration-300">
    <div class="card-body">
      <h2 class="card-title text-2xl mb-4">Join the conversation</h2>
      <p class="text-gray-600 mb-6">
        Share your thoughts, connect with others, and explore what's happening
        right now.
      </p>
      <div class="flex flex-col gap-4">
        <button @click="handleLogin" class="btn btn-primary btn-lg w-full">
          Log in
          <PhArrowRight :size="20" />
        </button>
        <button
          @click="() => authenDialogStore.open('signUp')"
          class="btn btn-outline btn-lg w-full"
        >
          Create account
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
