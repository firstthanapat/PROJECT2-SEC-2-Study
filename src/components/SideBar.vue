<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import MainMenu from './MainMenu.vue'
import { useAuthDataStore, useAuthenDialogStore } from '@/stores';
import Notification from './Notification.vue';
import { useRouter } from 'vue-router';
import { PhHouse, PhMagnifyingGlass, PhPlus, PhSignOut, PhHeart, PhUser } from '@phosphor-icons/vue';

const router = useRouter();
const openNotification = ref(false)
const notificationRef = ref(null)

const emit = defineEmits(['sendThemeEventToLayout'])

const sendThemeFromSideBar = (Theme) => {
  emit('sendThemeEventToLayout', Theme) 
}

const toggleNotification = () => {
  openNotification.value = !openNotification.value
}

const authDataStore = useAuthDataStore();
const authenDialogStore = useAuthenDialogStore();
const user = authDataStore.user;

const navigateTo = (path) => {
  openNotification.value = false // Close notification when navigating
  router.push(path);
};

const handleLogin = () => {
  openNotification.value = false // Close notification when opening login dialog
  authenDialogStore.open('signIn');
};

const handleLogout = () => {
  openNotification.value = false // Close notification when logging out
  authDataStore.dropUser();
  router.push('/');
};

// Close notification when clicking outside
const handleClickOutside = (event) => {
  if (notificationRef.value && !notificationRef.value.contains(event.target)) {
    openNotification.value = false;
  }
};

// Add and remove event listener
onMounted(() => {
  window.addEventListener('click', handleClickOutside);
});

onUnmounted(() => {
  window.removeEventListener('click', handleClickOutside);
});
</script>

<template>
  <div ref="notificationRef">
    <Notification :openNoti="openNotification"/>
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
          @click="navigateTo('/search')"
          class="w-12 h-12 flex items-center justify-center rounded-xl hover:bg-gray-100 transition-colors duration-200 group"
          :class="{ 'bg-gray-100': $route.path === '/search' }"
        >
          <PhMagnifyingGlass :size="24" />
        </button>

        <!-- New Post -->
        <button 
          @click="user ? navigateTo('/create-post') : handleLogin()"
          class="w-12 h-12 flex items-center justify-center rounded-xl hover:bg-gray-100 transition-colors duration-200 group"
          :class="{ 'bg-gray-100': $route.path === '/create-post' }"
        >
          <PhPlus :size="24" />
        </button>

        <!-- Notifications -->
        <button 
          @click="user ? toggleNotification() : handleLogin()"
          class="w-12 h-12 flex items-center justify-center rounded-xl hover:bg-gray-100 transition-colors duration-200 group"
          :class="{ 'bg-gray-100': openNotification }"
        >
          <PhHeart :size="24" />
        </button>

        <!-- Profile -->
        <button 
          @click="user ? navigateTo('/my-profile') : handleLogin()"
          class="w-12 h-12 flex items-center justify-center rounded-xl hover:bg-gray-100 transition-colors duration-200 group"
          :class="{ 'bg-gray-100': $route.path === '/my-profile' }"
        >
          <PhUser :size="24" />
        </button>

        <!-- Logout -->
        <button 
          v-if="user"
          @click="handleLogout"
          class="w-12 h-12 flex items-center justify-center rounded-xl hover:bg-gray-100 transition-colors duration-200 group"
        >
          <PhSignOut :size="24" />
        </button>
      </div>

      <!-- Theme Menu -->
      <div class="mt-auto">
        <MainMenu @sendThemeEvent="sendThemeFromSideBar"/>
      </div>
    </aside>
  </div>
</template>

<style scoped>
aside {
  width: 5rem; /* 80px */
  min-width: 5rem;
  max-width: 5rem;
  border-right: 1px solid rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
}

/* Add margin to main content to prevent overlap */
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
