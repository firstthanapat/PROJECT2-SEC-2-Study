<script setup>
import { RouterView } from "vue-router";
import { AuthenModal, PostFormModal } from "./components/global-modals";
import SideBar from "./components/layout/SideBar.vue";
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

    <div class="flex h-full ml-4">
      <SideBar
        class="w-16 shrink-0"
      />
      <div class="flex flex-col flex-grow">
        <main class="flex-grow">
          <RouterView />
        </main>
      </div>
    </div>
  </div>
</template>