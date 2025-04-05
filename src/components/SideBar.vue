<script setup>
import { ref } from 'vue'
import MainMenu from './MainMenu.vue'
import { useAuthDataStore } from '@/stores';
import Notification from './Notification.vue';

const openNotification = ref(false)

const emit = defineEmits(['sendThemeEventToLayout'])

const sendThemeFromSideBar = (Theme) => {
  emit('sendThemeEventToLayout', Theme) 
  console.log('sidebar success',Theme)// ส่ง event ไปยัง layout
}

const toggleNotification = () => {
  console.log('togglenoti success')
  openNotification.value = !openNotification.value
  console.log(openNotification.value)
}

const authDataStore = useAuthDataStore();
const user = authDataStore.user;
</script>

<template>
  <!-- Sidebar -->
   <Notification :openNoti="openNotification"/>
  <aside class="flex flex-col  h-screen w-16  p-4 relative">
    <Notification/>
    <!-- Study LOGO -->
    <!-- <div>
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
        stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"
        class="lucide lucide-graduation-cap text-black">
        <path
          d="M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z" />
        <path d="M22 10v6" />
        <path d="M6 12.5V16a6 3 0 0 0 12 0v-3.5" />
      </svg>
    </div> -->

    <!-- เครื่องมือหลัก -->
    <div class="flex flex-col items-center flex-grow space-y-6 ">
      <!-- Home -->
      <button class="text-gray-700 p-2 rounded-md hover:bg-gray-300">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor"
          stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-house">
          <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
          <path
            d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        </svg>
      </button>

      <!-- Search -->
       
      <button class="text-gray-700 p-2 rounded-md hover:bg-gray-300">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 mx-auto" fill="none" viewBox="0 0 24 24"
          stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </button>

      <!-- New Post -->
      <button class="text-gray-700 p-2 rounded-md hover:bg-gray-300">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 mx-auto" fill="none" viewBox="0 0 24 24"
          stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
      </button>

      <!--  Notifications -->
   
      <button @click="toggleNotification" class="text-gray-700 p-2 rounded-md hover:bg-gray-300">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 mx-auto" fill="none" viewBox="0 0 24 24"
          stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 21.682 4.318 12.682a4.5 4.5 0 010-6.364z" />
        </svg>
      </button>
   

      <!-- Profile -->
      <router-link to ='my-profile' v-if="user">
        <button class="text-gray-700 p-2 rounded-md hover:bg-gray-300">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor"
            stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user-round">
            <circle cx="12" cy="8" r="5" />
            <path d="M20 21a8 8 0 0 0-16 0" />
          </svg>
        </button>
      </router-link>
    </div>
    <MainMenu @sendThemeEvent="sendThemeFromSideBar"/>
  </aside>
 
</template>
