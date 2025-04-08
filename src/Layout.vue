<script setup>
import { RouterView } from "vue-router";
import { AuthenDialog } from "./components/dialogs";
import SideBar from "./components/SideBar.vue";
import { Teleport } from "vue";
</script>

<template>
  <div class="overflow-x-hidden">
    <Teleport to="body">
      <AuthenDialog />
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