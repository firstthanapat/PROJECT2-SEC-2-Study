<script setup>
import { RouterView } from 'vue-router';
import NavBar from './components/NavBar.vue';
import { AuthenDialog } from './components/dialogs';
import Setting from './components/SettingView.vue'

</script>

<template>
    <div class="flex flex-col h-screen">
        <!-- <NavBar />
        <RouterView />
        <AuthenDialog /> -->
        <Setting/>
    </div>
</template>
