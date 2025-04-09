<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useAuthDataStore } from "@/stores";
import { Fetcher } from "@/libs";
import { PhSlidersHorizontal, PhArrowLeft } from "@phosphor-icons/vue";
const router = useRouter();
const authStore = useAuthDataStore();

const isMenuOpen = ref(false);
const isSettingOpen = ref(false);
const isPrivateProfile = ref(authStore.user?.isPrivate || false);

// Toggle MainMenu
const toggleMenu = () => {
  if (isSettingOpen.value) isSettingOpen.value = false;
  isMenuOpen.value = !isMenuOpen.value;
};

// Open/Close Setting
const openSetting = () => {
  isMenuOpen.value = false;
  isSettingOpen.value = true;
};
const closeSetting = () => {
  isSettingOpen.value = false;
  router.go(0);
};

const handleLogout = async () => {
  await authStore.dropUser();
  await router.replace("/");
  router.go(0);
};

const handlePrivateProfile = async () => {
  if (!authStore.user) return;
  const response = await Fetcher.user.patch(authStore.user?.id, { isPrivate: !isPrivateProfile.value });
  if (response.ok) {
    isPrivateProfile.value = !isPrivateProfile.value;
  }
};

const fetchUserPrivacy = async () => {
  if (!authStore.user) return;
  const response = await Fetcher.user.get(authStore.user?.id);
  if (response.ok) {
    const data = await response.json();
    isPrivateProfile.value = data.isPrivate;
  }
};

onMounted(() => {
  fetchUserPrivacy();
});
</script>

<template>
  <div class="relative">
    <!-- Setting Button -->
    <button
      @click="toggleMenu"
      class="text-gray-700 p-2 rounded-md hover:bg-gray-300 z-50"
    >
      <PhSlidersHorizontal :size="24" />
    </button>

    <!-- Setting Menu -->
    <transition
      enter-active-class="transition ease-out duration-100 transform"
      enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="transition ease-in duration-75 transform"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div
        v-if="isMenuOpen"
        class="absolute right-2 md:left-0 bottom-full mb-2 w-40 shadow-lg rounded-md border border-gray-200 z-40"
      >
        <button
          @click="openSetting"
          class="block w-full text-left px-4 py-2 text-sm hover:bg-gray-300"
        >
          Privacy Setting
        </button>
        <button
          v-if="authStore.user"
          @click="handleLogout"
          class="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-300"
        >
          Logout
        </button>
      </div>
    </transition>

    <!-- Privacy Setting -->
    <transition
      enter-active-class="transition ease-out duration-100 transform"
      enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100"
      leave-active-class="transition ease-in duration-75 transform"
      leave-from-class="opacity-100 scale-100"
      leave-to-class="opacity-0 scale-95"
    >
      <div
        v-if="isSettingOpen"
        class="absolute right-2 md:left-0 bottom-full mb-2 w-72 rounded-lg shadow-lg p-4 border border-gray-200 z-20 bg-white"
      >
        <!-- Header -->
        <div class="flex items-center space-x-3 mb-3">
          <button
            @click="closeSetting"
            class="p-2 rounded-md hover:bg-gray-300"
          >
            <PhArrowLeft class="w-4 h-4" />
          </button>
          <h2 class="text-lg font-semibold">Privacy Setting</h2>
        </div>
        <!-- Private Profile Toggle -->
        <div class="mt-6 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <span class="text-xl">🔒</span>
            <span class="font-medium">Private profile</span>
          </div>
          <input
            type="checkbox"
            class="toggle toggle-lg"
            :checked="isPrivateProfile"
            @change="handlePrivateProfile"
          />
        </div>
      </div>
    </transition>
  </div>
</template>
