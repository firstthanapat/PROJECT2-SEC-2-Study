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
    <div class="flex h-full">
      <!-- Sidebar ด้านซ้าย -->
      <SideBar
        @sendThemeEventToLayout="handleThemeChange"
        class="w-16 shrink-0"
      />
      <div class="flex flex-col flex-grow">
        <!-- Navbar ด้านบน -->
        <NavBar class="w-full" />
        <!-- Content  -->
        <main class="flex-grow p-6">
          <RouterView />
        </main>
      </div>
    </div>
  </div>
</template>