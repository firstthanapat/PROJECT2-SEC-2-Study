<script setup>
import { RouterView } from 'vue-router';
import NavBar from './components/NavBar.vue';
import { AuthenDialog } from './components/dialogs';
import StickyNavigationBar from './components/StickyNavigationBar.vue'

</script>

<template>
    <div class="flex flex-col h-screen">
        <!-- <NavBar />
        <RouterView />
        <AuthenDialog /> -->
        <StickyNavigationBar/>
    </div>
</template>
