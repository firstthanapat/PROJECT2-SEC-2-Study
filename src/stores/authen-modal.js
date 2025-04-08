import { defineStore } from "pinia";
import { ref } from "vue";

export const useAuthenModalStore = defineStore("authenModal", () => {
  const isOpen = ref(false);
  const currentTab = ref("signIn");

  const open = (tab = "signIn") => {
    isOpen.value = true;
    currentTab.value = tab;
  };

  const close = () => {
    isOpen.value = false;
  };

  return { isOpen, currentTab, open, close };
});
