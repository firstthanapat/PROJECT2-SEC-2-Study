<script setup>
import { ref, onMounted } from "vue";
import { useRouter } from "vue-router";
import { useAuthDataStore } from "@/stores";
import { Fetcher } from "@/libs";

const router = useRouter();
const authStore = useAuthDataStore();

const isMenuOpen = ref(false);
const isSettingOpen = ref(false);
const isPrivateProfile = ref(authStore.user.isPrivate || false);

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
  const response = await Fetcher.user.patch(authStore.user.id, { isPrivate: !isPrivateProfile.value });
  if (response.ok) {
    isPrivateProfile.value = !isPrivateProfile.value;
  }
};

const fetchUserPrivacy = async () => {
  const response = await Fetcher.user.get(authStore.user.id);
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
    <!-- Menu Button -->
    <button
      @click="toggleMenu"
      class="text-gray-700 p-2 rounded-md hover:bg-gray-300 z-50"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
        class="lucide lucide-table-of-contents"
      >
        <path d="M16 12H3" />
        <path d="M16 18H3" />
        <path d="M16 6H3" />
        <path d="M21 12h.01" />
        <path d="M21 18h.01" />
        <path d="M21 6h.01" />
      </svg>
    </button>

    <!-- Main Menu -->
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
        class="absolute left-0 bottom-full mb-2 w-40 shadow-lg rounded-md border border-gray-200 z-40"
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
        class="absolute bottom-full mb-2 left-0 w-72 rounded-lg shadow-lg p-4 border border-gray-200 z-20"
      >
        <!-- Header -->
        <div class="flex items-center space-x-3 mb-3">
          <button
            @click="closeSetting"
            class="p-2 rounded-md hover:bg-gray-300"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
              class="lucide lucide-arrow-left"
            >
              <path d="M19 12H5" />
              <path d="M12 19l-7-7 7-7" />
            </svg>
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
