<script setup>
import { ref, onMounted } from "vue";
import { PhChat } from "@phosphor-icons/vue";
import CommentModal from "./CommentModal.vue";
import CommentItem from "./CommentItem.vue";
import { getComment, addComment, editComment, deleteComment } from "../../../libs/Fetch.js";
import { NOTIFICATION_TYPES } from "@/constants";
import { Fetcher } from "@/libs";

const showCommentModal = ref(false);
const comments = ref([]);
const selectedComment = ref(null);

onMounted(async () => {
  try {
    comments.value = await getComment(`${import.meta.env.VITE_API_URL}/comments`);
  } catch (error) {
    console.error(error);
  }
});

const addNewComment = async (comment) => {
  try {
    const addedItem = await addComment(`${import.meta.env.VITE_API_URL}/comments`, comment);
    comments.value.push(addedItem);
    showCommentModal.value = false;

zd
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
    showCommentModal.value = false;
  } catch (error) {
    console.error(error);
  }
};

const removeComment = async (comment) => {
  try {
    await deleteComment(`${import.meta.env.VITE_API_URL}/comments`, comment.id);
    comments.value = comments.value.filter((c) => c.id !== comment.id);
  } catch (error) {
    console.error(error);
  }
};

const openModal = (comment = null) => {
  selectedComment.value = comment || { id: null, text: "", timestamp: null };  
  showCommentModal.value = true;
};

const closeModal = () => {
  showCommentModal.value = false;
};

const handleSubmit = (comment) => {
  if (comment.id) {
    updateComment(comment);
  } else {
    addNewComment(comment);
  }
};
</script>


<template>
  <div class="max-w-3xl mx-auto p-6">
    <button @click="openModal()" class="cursor-pointer">
      <PhChat size="20px" />
    </button>

    <CommentItem
      v-for="comment in comments"
      :key="comment.id"
      :comment="comment"
      @edit="openModal"
      @delete="removeComment"
    />
    <CommentModal
      v-if="showCommentModal"
      @close="closeModal"
      @submit="handleSubmit"
      :selectedComment="selectedComment"
    />
  </div>
</template>
<style scoped></style>
