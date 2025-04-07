<script setup>
import { defineProps, defineEmits, ref, watch } from "vue";
import { PhX } from "@phosphor-icons/vue";
import { useAuthDataStore } from "@/stores/auth-data";

const props = defineProps({ selectedComment: Object });
const emit = defineEmits(["submit", "close"]);
const authStore = useAuthDataStore();

const commentData = ref({
  id: props.selectedComment?.id || null,
  text: props.selectedComment?.text || "",
  userId: authStore.user?.id || null,
  username: authStore.user?.username || "Anonymous",
  avatar: authStore.user?.avatar || "",
  timestamp: props.selectedComment?.timestamp
    ? new Date(props.selectedComment.timestamp).toISOString()
    : new Date().toISOString(),
  postId: props.selectedComment?.postId || null,  
});


watch(() => props.selectedComment, (newValue) => {
  commentData.value = {
    id: newValue?.id || null,
    text: newValue?.text || "",
    userId: authStore.user?.id || null,
    username: authStore.user?.username || "Anonymous",
    avatar: authStore.user?.avatar || "",
    timestamp: newValue?.timestamp
      ? new Date(newValue.timestamp).toISOString()
      : new Date().toISOString(),
  };
});

const submitComment = () => {
  if (commentData.value.text.trim()) {
    emit("submit", {
      id: commentData.value.id || undefined,
      text: commentData.value.text.trim(),
      userId: commentData.value.userId,
      username: commentData.value.username,
      avatar: commentData.value.avatar,
      timestamp: new Date().toISOString(),
      postId: commentData.value.postId,
    });
    commentData.value.text = ""; 
  }
};
</script>

<template>
  <div class="fixed inset-0 flex justify-center items-center bg-opacity-50 p-4">
    <div class="absolute inset-0 bg-black opacity-75" @click="$emit('close')"></div>

    <div class="relative bg-white p-6 rounded-xl shadow-xl w-96 max-w-full">
      <div class="flex justify-between items-center mb-4">
        <h2 class="text-xl font-bold text-gray-800">
          {{ commentData.id ? "Edit Comment" : "Add a Comment" }}
        </h2>
        <PhX :size="24" class="text-gray-500 cursor-pointer hover:text-red-500" @click="$emit('close')" />
      </div>

      <div class="flex items-center space-x-2 mb-4">
    
        <img :src="`/images/avatars/${commentData.avatar}`" alt="Avatar" class="w-10 h-10 rounded-full" />
        <p class="w-full h-10 p-2 rounded-md text-gray-800">{{ commentData.username }}</p>
      </div>

      <textarea
        v-model="commentData.text"
        rows="4"
        placeholder="Write your comment..."
        class="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
      ></textarea>

      <div class="flex justify-end gap-2 mt-4">
        <button @click="submitComment" class="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">
          {{ commentData.id ? "Update" : "Post" }}
        </button>
        <button @click="$emit('close')" class="bg-gray-200 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300">
          Cancel
        </button>
      </div>
    </div>
  </div>
</template>


<style scoped>
</style>
