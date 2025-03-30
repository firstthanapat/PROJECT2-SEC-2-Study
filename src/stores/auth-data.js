import { defineStore } from "pinia";
import { ref } from "vue";

export const useAuthDataStore = defineStore("authData", () => {
  const user = ref(null);

  if (localStorage.getItem("user")) {
    user.value = JSON.parse(localStorage.getItem("user"));
  }

  const setUser = (data) => {
    user.value = data;
    localStorage.setItem("user", JSON.stringify(data));
  };

  const dropUser = () => {
    user.value = null;
    localStorage.removeItem("user");
    window.location.reload();
  };

  return { user, setUser, dropUser };
});
