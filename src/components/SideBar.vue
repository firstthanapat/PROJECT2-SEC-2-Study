<script setup>
import { ref } from 'vue'
import MainMenu from './MainMenu.vue'
import { useAuthDataStore, useAuthenDialogStore } from '@/stores';
import Notification from './Notification.vue';
import { useRouter } from 'vue-router';
import { PhHouse, PhMagnifyingGlass, PhPlus, PhSignOut, PhHeart } from '@phosphor-icons/vue';

const router = useRouter();
const openNotification = ref(false)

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
  router.push(path);
};

const handleLogin = () => {
  authenDialogStore.open('signIn');
};

const handleSignUp = () => {
  authenDialogStore.open('signUp');
};

const handleLogout = () => {
  authDataStore.dropUser();
  router.push('/');
};
</script>

<template>
  <Notification :openNoti="openNotification"/>
  <aside class="flex flex-col h-screen w-20 p-4 fixed left-0 top-0 bg-white shadow-lg z-50">
    <!-- Logo -->
    <div class="flex justify-center mb-8">
      <div class="text-2xl font-bold text-primary cursor-pointer" @click="navigateTo('/')">🚀</div>
    </div>

    <!-- Main Navigation -->
    <div class="flex flex-col items-center justify-center flex-grow space-y-6">
      <!-- Home -->
      <button 
        @click="navigateTo('/')"
        class="p-3 rounded-xl hover:bg-gray-100 transition-colors duration-200 group"
        :class="{ 'bg-gray-100': $route.path === '/' }"
      >
      <PhHouse :size="24" />
      </button>

      <!-- Search -->
      <button 
        @click="navigateTo('/search')"
        class="p-3 rounded-xl hover:bg-gray-100 transition-colors duration-200 group"
        :class="{ 'bg-gray-100': $route.path === '/search' }"
      >
      <PhMagnifyingGlass :size="24" />
      </button>

      <!-- New Post -->
       
      <button
        @click="navigateTo('/create-post')"
        class="p-3 rounded-xl hover:bg-gray-100 transition-colors duration-200 group"
        :class="{ 'bg-gray-100': $route.path === '/create-post' }"
      >
      <PhPlus :size="24" />
      </button>

      <!-- Notifications -->
      <button 
        v-if="user"
        @click="toggleNotification" 
        class="p-3 rounded-xl hover:bg-gray-100 transition-colors duration-200 group"
        :class="{ 'bg-gray-100': openNotification }"
      >
      <PhHeart :size="24" />
      </button>

      <!-- Profile -->
      <button 
        v-if="user"
        @click="navigateTo('/my-profile')"
        class="p-3 rounded-xl hover:bg-gray-100 transition-colors duration-200 group"
        :class="{ 'bg-gray-100': $route.path === '/my-profile' }"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor"
          stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user-round group-hover:text-primary">
          <circle cx="12" cy="8" r="5" />
          <path d="M20 21a8 8 0 0 0-16 0" />
        </svg>
      </button>

      <!-- Login -->
      <button 
        v-if="!user"
        @click="handleLogin"
        class="p-3 rounded-xl hover:bg-gray-100 transition-colors duration-200 group"
        :class="{ 'bg-gray-100': $route.path === '/login' }"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor"
          stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-log-in group-hover:text-primary">
          <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
          <polyline points="10 17 15 12 10 7" />
          <line x1="15" y1="12" x2="3" y2="12" />
        </svg>
      </button>

      <!-- Logout -->
      <button 
        v-if="user"
        @click="handleLogout"
        class="p-3 rounded-xl hover:bg-gray-100 transition-colors duration-200 group"
      >
      <PhSignOut :size="24" />    
      </button>
    </div>

    <!-- Theme Menu -->
    <div class="mt-auto">
      <MainMenu @sendThemeEvent="sendThemeFromSideBar"/>
    </div>
  </aside>
</template>

<style scoped>
aside {
  width: 5rem; /* 80px */
  min-width: 5rem;
  max-width: 5rem;
  border-right: 1px solid rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
  background-color: rgba(255, 255, 255, 0.9);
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
