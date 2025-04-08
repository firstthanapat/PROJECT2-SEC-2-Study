import { defineStore } from "pinia";
import { ref } from "vue";

export const usePostFormModalStore = defineStore("postFormModal", () => {
  const isOpen = ref(false);
  const initialPost = ref(null);

  const open = (post = null) => {
    isOpen.value = true;
    initialPost.value = post;
  };

  const close = () => {
    isOpen.value = false;
    initialPost.value = null;
  };

  return { isOpen, initialPost, open, close };
});
