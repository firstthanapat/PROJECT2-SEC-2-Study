<script setup>
import { ref} from 'vue'
import MainMenu from './MainMenu.vue'
import { useAuthDataStore, useAuthenModalStore } from '@/stores';
import Notification from './Notification.vue';
import { useRouter } from 'vue-router';
import { PhHouse, PhMagnifyingGlass, PhPlus, PhHeart, PhUser } from '@phosphor-icons/vue';
import PostForm from './PostForm.vue';
import SearchTab from './modals/search-modals/tabs/SearchTab.vue';

const router = useRouter();
const openNotification = ref(false)
const notificationRef = ref(null)
const toggleform = ref(false)
const openSearch = ref(false)
const authDataStore = useAuthDataStore();
const authenModalStore = useAuthenModalStore();

const toggleNotification = () => {
  openNotification.value = !openNotification.value
}

const navigateTo = (path) => {
  openNotification.value = false
  router.push(path);
};

const togglePostform = () => {
  toggleform.value = !toggleform.value
}

const handleLogin = () => {
  openNotification.value = false
  authenModalStore.open('signIn');
};

const toggleSearch = () => {
  openSearch.value = !openSearch.value
}
</script>

<template>
  <div ref="notificationRef">
    <Notification :openNoti="openNotification"/>
    <PostForm v-if="toggleform" @close="toggleform = false"></PostForm>
    <SearchTab v-if="openSearch" @close="openSearch = false" />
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
          @click="toggleSearch"
          class="w-12 h-12 flex items-center justify-center rounded-xl hover:bg-gray-100 transition-colors duration-200 group"
          :class="{ 'bg-gray-100': openSearch }"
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
          @click="authDataStore.user ? toggleNotification() : handleLogin()"
          class="w-12 h-12 flex items-center justify-center rounded-xl hover:bg-gray-100 transition-colors duration-200 group"
          :class="{ 'bg-gray-100': openNotification }"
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

      <!-- Main Menu -->
      <div class="mt-auto">
        <MainMenu />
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
