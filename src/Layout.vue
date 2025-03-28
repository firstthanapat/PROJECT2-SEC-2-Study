<script setup>
import { ref } from 'vue';
import { RouterView } from 'vue-router';
import NavBar from './components/NavBar.vue';
import { AuthenDialog } from './components/dialogs';
import SideBar from './components/SideBar.vue';

const baseTheme = ref(localStorage.getItem('theme') || 'light')

const handleThemeChange = (Theme) => {
    baseTheme.value = Theme
    localStorage.setItem('theme',Theme)
    console.log('Theme changed to:', Theme)
    console.log(baseTheme.value)
}
</script>

<template>
    <div :data-theme="baseTheme">
        <AuthenDialog />
        <div class="flex h-screen">
            <!-- Sidebar ด้านซ้าย -->
            <SideBar @sendThemeEventToLayout="handleThemeChange" class="w-16 shrink-0" />
            <div class="flex flex-col flex-grow">
                <!-- Navbar ด้านบน -->
                <NavBar class="w-full" />
                <!-- Content  -->
                <main class="flex-grow p-6 ">
                    <RouterView />
                </main>
            </div>
        </div>
    </div>
</template>
