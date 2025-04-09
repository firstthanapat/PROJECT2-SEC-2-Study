<script setup>
import { ref, watch } from "vue";
import { useRouter } from "vue-router";
import { storeToRefs } from "pinia";
import { Fetcher, Auth } from "@/libs";
import SignInTab from "./tabs/SignInTab.vue";
import SignUpTab from "./tabs/SignUpTab.vue";
import { PhWarning } from "@phosphor-icons/vue";
import { avatars } from "@/data/avatar-list";
import { useAuthenModalStore, useAuthDataStore } from "@/stores";

const authenModalStore = useAuthenModalStore();
const authDataStore = useAuthDataStore();
const router = useRouter();
const { currentTab } = storeToRefs(authenModalStore);

const error = ref(null);

const onClickOutside = (e) => {
  if (e.target.id === "authen-modal") {
    authenModalStore.close();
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
    const response = await Fetcher.user.post(user);

    if (!response.ok) { 
      error.value = "Failed to sign up";
      return;
    }

    const data = await response.json();
    authDataStore.setUser(data);
    authenModalStore.close();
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
    authenModalStore.close();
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
      id="authen-modal"
      class="modal modal-bottom sm:modal-middle bg-white/30 backdrop-invert backdrop-opacity-10"
      :open="authenModalStore.isOpen"
      @click="onClickOutside"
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
