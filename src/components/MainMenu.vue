<script setup>
import { ref } from 'vue'


const isMenuOpen = ref(false)
const isAppearanceOpen = ref(false)
const isSettingOpen = ref(false)
const isPrivateProfile = ref(false)


// Toggle MainMenu
const toggleMenu = () => {
  if (isAppearanceOpen.value) isAppearanceOpen.value = false
  if (isSettingOpen.value) isSettingOpen.value = false
  isMenuOpen.value = !isMenuOpen.value
}

// Open/Close Theme Menu
const openAppearance = () => {
  isMenuOpen.value = false
  isAppearanceOpen.value = true
}
const closeAppearance = () => {
  isAppearanceOpen.value = false
  isMenuOpen.value = true
}

// Open/Close Setting
const openSetting = () => {
  isMenuOpen.value = false
  isSettingOpen.value = true
}
const closeSetting = () => {
  isSettingOpen.value = false
  isMenuOpen.value = true
}

// emit
const emit = defineEmits(['sendThemeEvent'])

const sendLightTheme = () => {
  emit('sendThemeEvent', 'light')
  console.log('mainmenu success') 
}


const sendDarkTheme = () => {
  emit('sendThemeEvent', 'dark')
  console.log('mainmenu success') 
}
</script>

<template>
  <div class="relative">
    <!-- Menu Button -->
    <button @click="toggleMenu" class="text-black p-2 rounded-md  hover:bg-gray-300">
      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2"
        stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-table-of-contents">
        <path d="M16 12H3" />
        <path d="M16 18H3" />
        <path d="M16 6H3" />
        <path d="M21 12h.01" />
        <path d="M21 18h.01" />
        <path d="M21 6h.01" />
      </svg>
    </button>

    <!-- Main Menu -->
    <transition enter-active-class="transition ease-out duration-100 transform" enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100" leave-active-class="transition ease-in duration-75 transform"
      leave-from-class="opacity-100 scale-100" leave-to-class="opacity-0 scale-95">
      <div v-if="isMenuOpen"
        class="absolute left-0 bottom-full mb-2 w-40 bg-white shadow-lg rounded-md border border-gray-200">
        <button @click="openAppearance"
          class="block w-full text-left px-4 py-2 text-sm text-gray-800 hover:bg-gray-100">
          Theme Selection
        </button>
        <button @click="openSetting" class="block w-full text-left px-4 py-2 text-sm text-gray-800 hover:bg-gray-100">
          Privacy Setting
        </button>
        <button class="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100">
          Logout
        </button>
      </div>
    </transition>

    <!-- Appearance Menu -->
    <transition enter-active-class="transition ease-out duration-100 transform" enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100" leave-active-class="transition ease-in duration-75 transform"
      leave-from-class="opacity-100 scale-100" leave-to-class="opacity-0 scale-95">
      <div v-if="isAppearanceOpen"
        class="absolute bottom-full mb-2 left-0 w-72 bg-white rounded-lg shadow-lg p-4 border border-gray-200">
        <!-- Header -->
        <div class="flex items-center space-x-3 mb-3">
          <button @click="closeAppearance" class="p-2 rounded-full hover:bg-gray-100">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor"
              stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-left">
              <path d="M19 12H5" />
              <path d="M12 19l-7-7 7-7" />
            </svg>
          </button>
          <h2 class="text-lg font-semibold">Appearance</h2>
        </div>
        <!-- Theme Selection -->
        <div class="flex bg-gray-100 p-1 rounded-lg">
          <button @click="sendLightTheme" class="flex-1 p-3 rounded-lg bg-white shadow border border-gray-300">
            🌞
          </button>
          <button @click="sendDarkTheme" class="flex-1 p-3 mx-1 rounded-lg text-gray-400">
            🌙
          </button>
        </div>
      </div>
    </transition>

    <!-- Privacy Setting -->
    <transition enter-active-class="transition ease-out duration-100 transform" enter-from-class="opacity-0 scale-95"
      enter-to-class="opacity-100 scale-100" leave-active-class="transition ease-in duration-75 transform"
      leave-from-class="opacity-100 scale-100" leave-to-class="opacity-0 scale-95">
      <div v-if="isSettingOpen"
        class="absolute bottom-full mb-2 left-0 w-72 bg-white rounded-lg shadow-lg p-4 border border-gray-200">
        <!-- Header -->
        <div class="flex items-center space-x-3 mb-3">
          <button @click="closeSetting" class="p-2 rounded-full hover:bg-gray-100">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" stroke="currentColor"
              stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-arrow-left">
              <path d="M19 12H5" />
              <path d="M12 19l-7-7 7-7" />
            </svg>
          </button>
          <h2 class="text-lg font-semibold">Privacy Setting</h2>
        </div>
        <!-- Private Profile Toggle -->
        <div class="mt-6 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2"
              stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            <span class="font-medium">Private profile</span>
          </div>
          <input type="checkbox" class="toggle toggle-lg bg-black" :checked="isPrivateProfile"
            @change="isPrivateProfile = !isPrivateProfile" />
        </div>
      </div>
    </transition>
  </div>
</template>
