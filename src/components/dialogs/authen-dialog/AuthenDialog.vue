<script setup>
import { ref, watch } from "vue";
import { useRouter } from "vue-router";
import { storeToRefs } from "pinia";
import { Fetcher, Auth } from "@/libs";
import SignInTab from "./tabs/SignInTab.vue";
import SignUpTab from "./tabs/SignUpTab.vue";
import { PhWarning } from "@phosphor-icons/vue";
import { avatars } from "@/data/avatar-list";

import { useAuthenDialogStore, useAuthDataStore } from "@/stores";
const authenDialogStore = useAuthenDialogStore();
const authDataStore = useAuthDataStore();
const router = useRouter();
const { currentTab } = storeToRefs(authenDialogStore);

const error = ref(null);

const closeDialog = (e) => {
  if (e.target.id === "authen-dialog") {
    authenDialogStore.close();
  }
};

const initUser = (user) => {
  const randomAvatar = avatars[Math.floor(Math.random() * avatars.length)];
  const createdAt = new Date();
  const followers = [];
  const following = [];
  return {
    ...user,
    avatar: randomAvatar,
    createdAt: createdAt,
    followers: followers,
    following: following,
    isPrivate: false,
  };
};

const signUp = async (user) => {
  try {
    user = initUser(user);
    await Fetcher.user.post(user);
    authDataStore.setUser(user);
    authenDialogStore.close();
    error.value = null;

    router.push('/');
  } catch (e) {
    error.value = e.message;
  }
};

const signIn = async ({ username, password }) => {
  try {
    const user = await Auth.signIn(username, password);
    authDataStore.setUser(user);
    authenDialogStore.close();
    error.value = null;

    router.push('/');
  } catch (e) {
    error.value = e.message;
  }
};

watch(currentTab, () => {
  error.value = null;
});  

</script>

<template>
    <dialog
      id="authen-dialog"
      class="modal"
      :open="authenDialogStore.isOpen"
      @click="closeDialog"
    >
      <div class="modal-box">
        <div class="tabs tabs-box max-w-fit mb-4">
          <button
            class="tab"
            :class="{ 'tab-active': currentTab === 'signIn' }"
            @click="currentTab = 'signIn'"
          >
            Sign In
          </button>
          <button
            class="tab"
            :class="{ 'tab-active': currentTab === 'signUp' }"
            @click="currentTab = 'signUp'"
          >
            Sign Up
          </button>
        </div>
        <div v-if="currentTab === 'signIn'">
          <SignInTab :onSignIn="signIn" />
        </div>
        <div v-if="currentTab === 'signUp'">
          <SignUpTab :onSignUp="signUp" />
        </div>
        <div v-if="error" class="alert alert-error mt-4">
          <PhWarning class="w-6 h-6" />
          {{ error }}
        </div>
      </div>
    </dialog>

</template>
