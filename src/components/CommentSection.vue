<script setup>
import { ref } from 'vue';
import { PhChat } from "@phosphor-icons/vue"
import CommentModal from './CommentModal.vue'
import CommentItem from './CommentItem.vue'

const showCommentModal = ref(false)
const newComment = ref('')
const comments = ref([]);
const openModal = () => {
  showCommentModal.value = true
}

const closeModal = () => {
  showCommentModal.value = false
};

const addComment = () => {
  if (newComment.value.trim()) {
    comments.value.push({
      text: newComment.value,
      likes: 0,
      dislikes: 0,
    });
    newComment.value = '';
    closeModal();
  }
};
const likeComment = (index) => {
  comments.value[index].likes++;
};


const dislikeComment = (index) => {
  comments.value[index].dislikes++;
};

</script>
 
<template>
<div class="max-w-3xl mx-auto p-6">
  <button @click="openModal" class="cursor-pointer ">
      <PhChat  size="20px"/>
    </button>
    <CommentModal
  v-if="showCommentModal"
  :newComment="newComment"
  @update:newComment="newComment = $event"
  @submit="addComment"
  @close="closeModal"
/>
<CommentItem
      v-for="(comment, index) in comments"
      :key="index"
      :comment="comment"
      @like="likeComment(index)"
      @dislike="dislikeComment(index)"
      @reply="replyToComment(index)"
      @report="reportComment(index)"
    />
</div>
</template>
 
<style scoped>

</style>