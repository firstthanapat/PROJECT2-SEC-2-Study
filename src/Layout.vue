<script setup>
import { ref, computed } from "vue";
import { RouterView } from "vue-router";
import { AuthenDialog } from "./components/dialogs";
import SideBar from "./components/SideBar.vue";

const baseTheme = ref(localStorage.getItem("theme") || "light");
const bgColor = ref(localStorage.getItem("bgColor") || "white");

const bgClass = computed(() => `bg-${bgColor.value}`);

const handleThemeChange = (Theme) => {
  baseTheme.value = Theme;
  if(Theme === "light"){
    bgColor.value = "white"
  }else{
    bgColor.value = "1f2937"
  }
  localStorage.setItem("theme", Theme);
  localStorage.setItem("bgColor",bgColor.value);
  console.log("Theme changed to:", Theme);
  console.log(baseTheme.value);
};
</script>

<template>
  <div :data-theme="baseTheme" :class="bgClass" class="overflow-x-hidden">
    <AuthenDialog :AuthenTheme="baseTheme" />
<<<<<<< HEAD
    <div class="flex h-screen ml-20">
=======
    <div class="flex h-full">
>>>>>>> 6f6dcc90651dc5a9cad7aa8749a179aac5d76820
      <!-- Sidebar ด้านซ้าย -->
      <SideBar
        @sendThemeEventToLayout="handleThemeChange"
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