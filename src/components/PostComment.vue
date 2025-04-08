<script setup>
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import { getPostById, getComment, addComment, editComment, deleteComment } from "../libs/Fetch.js";
import CommentModal from "./CommentModal.vue";
import CommentItem from "./CommentItem.vue";
import { useAuthDataStore } from "@/stores/auth-data";
import BackPage from "@/components/BackPage.vue";

const authStore = useAuthDataStore();
const route = useRoute();
const post = ref(null);
const comments = ref([]);
const showCommentModal = ref(false);
const selectedComment = ref(null);
onMounted(async () => {
  try {
    const id = route.params.id;
    post.value = await getPostById(`${import.meta.env.VITE_API_URL}/posts/${id}`);
    comments.value = await getComment(`${import.meta.env.VITE_API_URL}/comments`, post.value.id);
  } catch (error) {
    console.error(error);
  }
});



const openModal = (comment = null) => {
  selectedComment.value = comment || { id: '', text: '', timestamp: null };
  showCommentModal.value = true; 
};
const closeModal = () => {
  showCommentModal.value = false;
};

const addNewComment = async (comment) => {
  try {
    const commentWithPostId = { ...comment, postId: post.value.id }; 
    const addedItem = await addComment(`${import.meta.env.VITE_API_URL}/comments`, commentWithPostId);
    comments.value.push(addedItem);
    comments.value = comments.value.filter(comment => comment.postId === post.value.id);
    showCommentModal.value = false;
  } catch (error) {
    console.error(error);
  }
};

const updateComment = async (comment) => {
  try {
    const editedItem = await editComment(`${import.meta.env.VITE_API_URL}/comments`, comment.id, comment);
    const index = comments.value.findIndex((item) => item.id === editedItem.id);
    if (index !== -1) {
      comments.value.splice(index, 1, editedItem);
    }
    comments.value = comments.value.filter(comment => comment.postId === post.value.id);
    showCommentModal.value = false;
  } catch (error) {
    console.error(error);
  }
};


const removeComment = async (id) => {
  try {
    await deleteComment(`${import.meta.env.VITE_API_URL}/comments`, id);
    comments.value = comments.value.filter((c) => c.id !== id);
  } catch (error) {
    console.error(error);
  }
};

const handleSubmit = (comment) => {
  if (comment.id) {
    updateComment(comment);
  } else {
    addNewComment(comment);
  }
};

function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleString();
}
</script>

<template>
    <BackPage />
    <div class="w-screen flex justify-center mt-4">
      <div class="max-w-2xl w-full bg-white shadow-lg rounded-xl p-6">
        <div v-if="post">
          <!-- Header -->
          <div class="flex items-center space-x-4 mb-4">
            <img
              v-if="post.avatar"
              :src="`/images/avatars/${post.avatar}`"
              alt="avatar"
              class="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <h2 class="text-lg font-semibold">{{ post.username }}</h2>
              <p class="text-gray-500 text-sm">{{ formatDate(post.timestamp) }}</p>
            </div>
          </div>
  
          <!-- Post Content -->
          <div class="text-base text-gray-800 whitespace-pre-line mb-6">
            {{ post.content }}
          </div>
  
          <!-- Comment Button -->
          <div class="flex justify-end">
            <button
              @click="openModal()"
              class="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
            >
              Comment
            </button>
          </div>
  
          <!-- Comment List -->
          <div v-for="comment in comments" :key="comment.id">
            <CommentItem
              :comment="comment"
              @edit="openModal"
              @delete="removeComment"
            />
          </div>
  
          <!-- Modal -->
          <CommentModal
            v-if="showCommentModal"
            @close="closeModal"
            @submit="handleSubmit"
            :selectedComment="selectedComment"
          />
        </div>
        <div v-else class="text-gray-500 text-center">Loading...</div>
      </div>
    </div>
  </template>
  
