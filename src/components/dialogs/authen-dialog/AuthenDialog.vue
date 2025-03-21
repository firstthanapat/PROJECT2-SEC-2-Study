<script setup>
import SignInTab from "./tabs/SignInTab.vue";
import SignUpTab from "./tabs/SignUpTab.vue";
import { useAuthenDialogStore } from "../../../stores/authen-dialog";
const authenDialogStore = useAuthenDialogStore();

</script>

<template>
  <dialog class="modal" :open="authenDialogStore.isOpen">
    <div class="modal-box">
      <div class="tabs tabs-box max-w-fit mb-4">
        <button
          class="tab"
          :class="{ 'tab-active': authenDialogStore.currentTab === 'signIn' }"
          @click="authenDialogStore.currentTab = 'signIn'"
        >
          Sign In
        </button>
        <button
          class="tab"
          :class="{ 'tab-active': authenDialogStore.currentTab === 'signUp' }"
          @click="authenDialogStore.currentTab = 'signUp'"
        >
          Sign Up
        </button>
      </div>
      <div v-if="authenDialogStore.currentTab === 'signIn'">
        <SignInTab />
      </div>
      <div v-if="authenDialogStore.currentTab === 'signUp'">
        <SignUpTab />
      </div>
    </div>
  </dialog>

  <input type="checkbox" class="modal-toggle" />
</template>
