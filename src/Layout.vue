<script setup>
import { RouterView } from 'vue-router';
import NavBar from './components/NavBar.vue';
import { AuthenDialog } from './components/dialogs';
import StickyNavigationBar from './components/StickyNavigationBar.vue'

</script>

<!-- <template>
    <div class="flex flex-col h-screen">
        <NavBar />
        <RouterView />
        <StickyNavigationBar/>
    </div>

    
    
</template> -->
<template>
    <div>
        <AuthenDialog />
        <div class="flex h-screen">
            <!-- Sidebar ด้านซ้าย -->
            <StickyNavigationBar class="w-16 shrink-0" />
            <div class="flex flex-col flex-grow">
                <!-- Navbar ด้านบน -->
                <NavBar class="w-full" />
                <!-- Content  -->
                <main class="flex-grow p-6 bg-gray-100">
                    <RouterView />
                </main>
            </div>
        </div>
    </div>
</template>
