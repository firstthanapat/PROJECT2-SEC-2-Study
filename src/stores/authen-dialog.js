import { defineStore } from "pinia";

export const useAuthenDialogStore = defineStore("authenDialog", {
  state: () => ({
    isOpen: false,
    currentTab: "signIn",
  }),
  actions: {
    open(tab = "signIn") {
      this.isOpen = true;
      this.currentTab = tab;
    },
    close() {
      this.isOpen = false;
    },
  },
});
