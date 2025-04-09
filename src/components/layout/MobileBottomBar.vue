<script setup>
import { ref } from "vue";
import {
  useAuthDataStore,
  useAuthenModalStore,
  usePostFormModalStore,
} from "@/stores";
import { useRouter } from "vue-router";
import {
  PhHouse,
  PhMagnifyingGlass,
  PhPlus,
  PhHeart,
  PhUser,
  PhSlidersHorizontal
} from "@phosphor-icons/vue";
import SearchTab from "./tabs/search/SearchTab.vue";
import NotificationTab from "./tabs/notification/NotificationTab.vue";
import Setting from "./Setting.vue";

const isSearchTabOpen = ref(false);
const isNotificationTabOpen = ref(false);

const router = useRouter();
const authDataStore = useAuthDataStore();
const authenModalStore = useAuthenModalStore();
const createPostModalStore = usePostFormModalStore();

const navigateTo = (path) => {
  isNotificationTabOpen.value = false;
  isSearchTabOpen.value = false;
  router.push(path);
};

const togglePostform = () => {
  createPostModalStore.open();
};

const handleLogin = () => {
  authenModalStore.open("signIn");
};

const toggleSearchTab = () => {
  isSearchTabOpen.value = !isSearchTabOpen.value;
  isNotificationTabOpen.value = false;
};

const toggleNotificationTab = () => {
  isNotificationTabOpen.value = !isNotificationTabOpen.value;
  isSearchTabOpen.value = false;
};
</script>

<template>
  <div>
    <!-- Tabs -->
    <NotificationTab
      :isOpen="isNotificationTabOpen"
      :onClose="toggleNotificationTab"
    />
    <SearchTab :onClose="toggleSearchTab" :isOpen="isSearchTabOpen" />

    <!-- Mobile Bottom Bar -->
    <nav
      class="fixed bottom-0 left-0 right-0 h-16 bg-white shadow-lg z-50 border-t border-gray-200"
    >
      <div class="flex items-center justify-around h-full">
        <!-- Home -->
        <button
          @click="navigateTo('/')"
          class="flex-1 h-full flex flex-col items-center justify-center hover:bg-gray-100 transition-colors duration-200"
          :class="{ 'bg-gray-100': $route.path === '/' }"
        >
          <PhHouse :size="22" />
          <span class="text-xs mt-1">Home</span>
        </button>

        <!-- Search -->
        <button
          @click="toggleSearchTab"
          class="flex-1 h-full flex flex-col items-center justify-center hover:bg-gray-100 transition-colors duration-200"
          :class="{ 'bg-gray-100': isSearchTabOpen }"
        >
          <PhMagnifyingGlass :size="22" />
          <span class="text-xs mt-1">Search</span>
        </button>

        <!-- New Post -->
        <button
          @click="authDataStore.user ? togglePostform() : handleLogin()"
          class="flex-1 h-full flex flex-col items-center justify-center hover:bg-gray-100 transition-colors duration-200"
        >
          <div
            class="flex items-center justify-center w-12 h-12 bg-primary rounded-full"
          >
            <PhPlus :size="22" color="white" />
          </div>
        </button>

        <!-- Notifications -->
        <button
          @click="authDataStore.user ? toggleNotificationTab() : handleLogin()"
          class="flex-1 h-full flex flex-col items-center justify-center hover:bg-gray-100 transition-colors duration-200"
          :class="{ 'bg-gray-100': isNotificationTabOpen }"
        >
          <PhHeart :size="22" />
          <span class="text-xs mt-1">Activity</span>
        </button>

        <!-- Profile -->
        <button
          @click="
            authDataStore.user ? navigateTo('/my-profile') : handleLogin()
          "
          class="flex-1 h-full flex flex-col items-center justify-center hover:bg-gray-100 transition-colors duration-200"
          :class="{ 'bg-gray-100': $route.path === '/my-profile' }"
        >
          <PhUser :size="22" />
          <span class="text-xs mt-1">Profile</span>
        </button>
      </div>
    </nav>
  </div>
</template>

<style scoped>
button {
  position: relative;
  overflow: hidden;
}

button::after {
  content: "";
  position: absolute;
  top: 50%;
  left: 50%;
  width: 0;
  height: 0;
  background: rgba(0, 0, 0, 0.1);
  border-radius: 50%;
  transform: translate(-50%, -50%);
  transition: width 0.3s, height 0.3s;
}

button:active::after {
  width: 100px;
  height: 100px;
}

nav {
  padding-bottom: env(safe-area-inset-bottom, 0);
}
</style>
