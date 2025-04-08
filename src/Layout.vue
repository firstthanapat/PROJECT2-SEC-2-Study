<script setup>
import { RouterView } from "vue-router";
import { AuthenModal, PostFormModal } from "./components/global-modals";
import SideBar from "./components/layout/SideBar.vue";
import MobileBottomBar from "./components/layout/MobileBottomBar.vue";
</script>

<template>
  <div class="overflow-x-hidden">
    <!-- Authen Modal -->
    <Teleport to="body">
      <AuthenModal />
    </Teleport>
    <!-- Create Post Modal -->
    <Teleport to="body">
      <PostFormModal />
    </Teleport>

    <div class="flex h-full">
      <!-- Desktop Sidebar (hidden on mobile) -->
      <SideBar
        class="w-16 shrink-0 hidden md:block"
      />
      <div class="flex flex-col flex-grow w-full">
        <main class="flex-grow pb-16 md:pb-0 md:ml-16">
          <RouterView />
        </main>
      </div>
    </div>
    
    <!-- Mobile Bottom Bar (hidden on desktop) -->
    <MobileBottomBar class="md:hidden" />
  </div>
</template>