<script setup>
import { ref} from 'vue'
import Setting from './Setting.vue'
import { useAuthDataStore, useAuthenModalStore, usePostFormModalStore } from '@/stores';
import { useRouter } from 'vue-router';
import { PhHouse, PhMagnifyingGlass, PhPlus, PhHeart, PhUser } from '@phosphor-icons/vue';
// import PostForm from './PostForm.vue';
import SearchTab from './tabs/search/SearchTab.vue';
import NotificationTab from './tabs/notification/NotificationTab.vue';
const isSearchTabOpen = ref(false)
const isNotificationTabOpen = ref(false)

const router = useRouter();
const openNotification = ref(false)
const notificationRef = ref(null)
const authDataStore = useAuthDataStore();
const authenModalStore = useAuthenModalStore();
const createPostModalStore = usePostFormModalStore();

const navigateTo = (path) => {
  openNotification.value = false
  router.push(path);
};

const togglePostform = () => {
  createPostModalStore.open();
}

const handleLogin = () => {
  openNotification.value = false
  authenModalStore.open('signIn');
};

const toggleSearchTab = () => {
  isSearchTabOpen.value = !isSearchTabOpen.value
  isNotificationTabOpen.value = false
}

const toggleNotificationTab = () => {
  isNotificationTabOpen.value = !isNotificationTabOpen.value
  isSearchTabOpen.value = false
}
</script>

<template>
  <div ref="notificationRef">
    <NotificationTab :isOpen="isNotificationTabOpen" :onClose="toggleNotificationTab" />
    <SearchTab :onClose="toggleSearchTab" :isOpen="isSearchTabOpen" />
    <aside class="flex flex-col h-screen w-20 p-4 fixed left-0 top-0  shadow-lg z-50">
      <!-- Logo -->
      <div class="flex justify-center mb-8">
        <div class="text-2xl font-bold text-primary cursor-pointer" @click="navigateTo('/')">🚀</div>
      </div>

      <!-- Main Navigation -->
      <div class="flex flex-col items-center justify-center flex-grow space-y-6">
        <!-- Home -->
        <button 
          @click="navigateTo('/')"
          class="w-12 h-12 flex items-center justify-center rounded-xl hover:bg-gray-100 transition-colors duration-200 group"
          :class="{ 'bg-gray-100': $route.path === '/' }"
        >
          <PhHouse :size="24" />
        </button>

        <!-- Search -->
        <button 
          @click="toggleSearchTab"
          class="w-12 h-12 flex items-center justify-center rounded-xl hover:bg-gray-100 transition-colors duration-200 group"
          :class="{ 'bg-gray-100': isSearchTabOpen }"
        >
          <PhMagnifyingGlass :size="24" />
        </button>

        <!-- New Post -->
        <button 
          @click="authDataStore.user ? togglePostform() : handleLogin()"
          class="w-12 h-12 flex items-center justify-center rounded-xl hover:bg-gray-100 transition-colors duration-200 group"
          :class="{ 'bg-gray-100': $route.path === '/create-post' }"
        >
          <PhPlus :size="24" />
        </button>

        <!-- Notifications -->
        <button 
          @click="authDataStore.user ? toggleNotificationTab() : handleLogin()"
          class="w-12 h-12 flex items-center justify-center rounded-xl hover:bg-gray-100 transition-colors duration-200 group"
          :class="{ 'bg-gray-100': isNotificationTabOpen }"
        >
          <PhHeart :size="24" />
        </button>

        <!-- Profile -->
        <button 
          @click="authDataStore.user ? navigateTo('/my-profile') : handleLogin()"
          class="w-12 h-12 flex items-center justify-center rounded-xl hover:bg-gray-100 transition-colors duration-200 group"
          :class="{ 'bg-gray-100': $route.path === '/my-profile' }"
        >
          <PhUser :size="24" />
        </button>
      </div>

      <!-- Setting -->
      <div class="mt-auto" v-if="authDataStore.user">
        <Setting />
      </div>
    </aside>
  </div>
</template>

<style scoped>
aside {
  width: 5rem;
  min-width: 5rem;
  max-width: 5rem;
  border-right: 1px solid rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
}

:deep(main) {
  margin-left: 5rem;
}

button {
  position: relative;
  overflow: hidden;
}

button::after {
  content: '';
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
</style>
