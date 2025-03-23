<script setup>
import { ref } from 'vue'


const isMenuOpen = ref(false)

const menuY = ref(900)

const toggleMenu = () => {
  isMenuOpen.value = !isMenuOpen.value
}
</script>

<template>
  <!-- Sidebar -->
  <aside class="flex flex-col h-screen w-16 bg-white p-4 border-r relative">
    <!-- Study LOGO -->
    <div>
      <img src="https://via.placeholder.com/40" alt="Logo" class="w-8 h-8 mx-auto mb-4" />
    </div>

    <!-- เครื่องมือหลัก -->
    <div class="flex flex-col items-center justify-center flex-grow space-y-6">
      <!-- Home -->
      <button class="text-gray-700 hover:text-blue-500">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor"
          stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-house">
          <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8" />
          <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        </svg>
      </button>

      <!-- Search -->
      <button class="text-gray-700 hover:text-blue-500">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 mx-auto" fill="none" viewBox="0 0 24 24"
          stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </button>

      <!-- New Post -->
      <button class="text-gray-700 hover:text-blue-500">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 mx-auto" fill="none" viewBox="0 0 24 24"
          stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
        </svg>
      </button>

      <!--  Notifications -->
      <button class="text-gray-700 hover:text-blue-500">
        <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 mx-auto" fill="none" viewBox="0 0 24 24"
          stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M4.318 6.318a4.5 4.5 0 016.364 0L12 7.636l1.318-1.318a4.5 4.5 0 116.364 6.364L12 21.682 4.318 12.682a4.5 4.5 0 010-6.364z" />
        </svg>
      </button>

      <!-- Profile -->
      <button class="text-gray-700 hover:text-blue-500">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor"
          stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user-round">
          <circle cx="12" cy="8" r="5" />
          <path d="M20 21a8 8 0 0 0-16 0" />
        </svg>
      </button>
    </div>

    <!-- Settings -->
    <div class="relative">
      <button ref="settingsBtnRef" class="text-gray-700 hover:text-blue-500" @click="toggleMenu">
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor"
          stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-table-of-contents">
          <path d="M16 12H3" />
          <path d="M16 18H3" />
          <path d="M16 6H3" />
          <path d="M21 12h.01" />
          <path d="M21 18h.01" />
          <path d="M21 6h.01" />
        </svg>
      </button>
    </div>
  </aside>
  <transition enter-active-class="transition ease-out duration-100 transform"
              enter-from-class="opacity-0 scale-95"
              enter-to-class="opacity-100 scale-100"
              leave-active-class="transition ease-in duration-75 transform"
              leave-from-class="opacity-100 scale-100"
              leave-to-class="opacity-0 scale-95">
    <div v-if="isMenuOpen" class="fixed z-50 bg-white border border-gray-200 rounded shadow-lg w-40 py-2"
         :style="{ top: menuY + 'px', left: '3px', transform: 'translateY(-110%)' }">
      <button class="block w-full text-left px-4 py-2 text-sm text-black hover:bg-gray-100">
        Appearance
      </button>
      <button class="block w-full text-left px-4 py-2 text-sm text-black hover:bg-gray-100">
        Settings
      </button>
      <button class="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100">
        Logout
      </button>
    </div>
  </transition>
</template>
