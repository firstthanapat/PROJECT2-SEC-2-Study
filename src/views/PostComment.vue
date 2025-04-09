<script setup>
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import { getPostById, getComment, addComment, editComment, deleteComment } from "@/libs/Fetch.js";
import CommentModal from "@/components/shared/post/comments/CommentModal.vue";
import CommentItem from "@/components/shared/post/comments/CommentItem.vue";
import { useAuthDataStore, useAuthenModalStore } from "@/stores";
import BackPage from "@/components/shared/BackPage.vue";
import { NOTIFICATION_TYPES } from "@/constants";
import { Fetcher } from "@/libs";

const authStore = useAuthDataStore();
const authenModalStore = useAuthenModalStore();
const route = useRoute();
const post = ref(null);
const comments = ref([]);
const showCommentModal = ref(false);
const selectedComment = ref(null);

onMounted(async () => {
  try {
    const id = route.params.id;
    post.value = await getPostById(`${import.meta.env.VITE_API_URL}/posts/${id}`);
    const allComments = await getComment(`${import.meta.env.VITE_API_URL}/comments`, post.value.id);
    
    // Organize comments and replies
    comments.value = allComments.filter(comment => !comment.parentId);
    const replies = allComments.filter(comment => comment.parentId);
    
    // Attach replies to their parent comments
    comments.value.forEach(comment => {
      comment.replies = replies.filter(reply => reply.parentId === comment.id);
    });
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
    if (addedItem.parentId) {
      // If it's a reply, add it to the parent comment's replies
      const parentComment = comments.value.find(c => c.id === addedItem.parentId);
      if (parentComment) {
        if (!parentComment.replies) parentComment.replies = [];
        parentComment.replies.push(addedItem);
      }
    } else {
      // If it's a new comment, add it to the main comments list
      addedItem.replies = [];
      comments.value.push(addedItem);
    }
    showCommentModal.value = false;
    
    if (authStore.user.id !== post.value.userId) {
      await Fetcher.notification.post({
        type: NOTIFICATION_TYPES.Commented,
        postId: post.value.id,
        commentId: addedItem.id,
        fromUsername: authStore.user.username,
        toUsername: post.value.username,
        createdAt: new Date().toISOString(),
        isRead: false
      });
    }
  } catch (error) {
    console.error(error);
  }
};

const updateComment = async (comment) => {
  try {
    const editedItem = await editComment(`${import.meta.env.VITE_API_URL}/comments`, comment.id, comment);
    if (editedItem.parentId) {
      // Update reply in parent comment's replies
      const parentComment = comments.value.find(c => c.id === editedItem.parentId);
      if (parentComment && parentComment.replies) {
        const replyIndex = parentComment.replies.findIndex(r => r.id === editedItem.id);
        if (replyIndex !== -1) {
          parentComment.replies.splice(replyIndex, 1, editedItem);
        }
      }
    } else {
      // Update main comment
      const index = comments.value.findIndex((item) => item.id === editedItem.id);
      if (index !== -1) {
        comments.value.splice(index, 1, editedItem);
      }
    }
    showCommentModal.value = false;
  } catch (error) {
    console.error(error);
  }
};

const removeComment = async (id) => {
  try {
    await deleteComment(`${import.meta.env.VITE_API_URL}/comments`, id);
    // Remove from main comments or replies
    comments.value = comments.value.filter(comment => {
      if (comment.id === id) return false;
      if (comment.replies) {
        comment.replies = comment.replies.filter(reply => reply.id !== id);
      }
      return true;
    });
  } catch (error) {
    console.error(error);
  }
};

const handleReply = async (replyData) => {
  try {
    // Add the reply to the database
    const addedReply = await addComment(`${import.meta.env.VITE_API_URL}/comments`, {
      ...replyData,
      parentId: replyData.parentId,
      postId: post.value.id
    });

    // Update the parent comment's replies array
    const parentComment = comments.value.find(c => c.id === replyData.parentId);
    if (parentComment) {
      if (!parentComment.replies) {
        parentComment.replies = [];
      }
      parentComment.replies.push(addedReply);
    }

    // Update the comment in the database to include the reply
    await editComment(`${import.meta.env.VITE_API_URL}/comments`, replyData.parentId, {
      ...parentComment,
      replies: parentComment.replies
    });

    await Fetcher.notification.post({
      type: NOTIFICATION_TYPES.ReplyComment,
      postId: post.value.id,
      commentId: replyData.parentId,
      fromUsername: authStore.user.username,
      toUsername: parentComment.username,
      createdAt: new Date().toISOString(),
      isRead: false
    });
  } catch (error) {
    console.error(error);
  }
};

const handleEditReply = async (replyData) => {
  try {
    // Update the reply in the database
    const editedReply = await editComment(`${import.meta.env.VITE_API_URL}/comments`, replyData.id, replyData);

    // Update the reply in the parent comment's replies array
    const parentComment = comments.value.find(c => c.id === replyData.parentId);
    if (parentComment && parentComment.replies) {
      const replyIndex = parentComment.replies.findIndex(r => r.id === replyData.id);
      if (replyIndex !== -1) {
        parentComment.replies.splice(replyIndex, 1, editedReply);
      }
    }
  } catch (error) {
    console.error(error);
  }
};

const handleDeleteReply = async (replyId) => {
  try {
    // Delete the reply from the database
    await deleteComment(`${import.meta.env.VITE_API_URL}/comments`, replyId);

    // Remove the reply from the parent comment's replies array
    comments.value.forEach(comment => {
      if (comment.replies) {
        comment.replies = comment.replies.filter(reply => reply.id !== replyId);
      }
    });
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
  <BackPage class="hidden md:block" />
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
            <h2 class="text-lg font-semibold">{{ post?.username }}</h2>
            <p class="text-gray-500 text-sm">{{ formatDate(post?.timestamp) }}</p>
          </div>
        </div>

        <!-- Post Content -->
        <div class="text-base text-gray-800 whitespace-pre-line mb-6">
          {{ post.content }}
        </div>

        <!-- Comment Button -->
        <div class="flex justify-end">
          <button
            @click="authStore.user ? openModal() : authenModalStore.open()"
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
            @reply="handleReply"
            @editReply="handleEditReply"
            @deleteReply="handleDeleteReply"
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
  
