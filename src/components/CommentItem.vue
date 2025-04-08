<script setup>
import { ref, defineProps } from 'vue';
import { useAuthDataStore } from "@/stores/auth-data";
import { PhUserCircle, PhDotsThreeVertical, PhTrash, PhPen, PhThumbsUp, PhThumbsDown, PhArrowElbowDownRight, PhHeart, PhX } from "@phosphor-icons/vue";

const emit = defineEmits(['edit', 'delete', 'reply', 'editReply', 'deleteReply']);
const authStore = useAuthDataStore();
const props = defineProps({
  comment: {
    type: Object,
    required: true,
  },
});

const swithdot = ref(false);
const showReplyForm = ref(false);
const replyText = ref('');
const editingReply = ref(null);

const formatTime = (timestamp) => {
  const timestampInMilliseconds = typeof timestamp === 'string' ? Date.parse(timestamp) : timestamp;
  const diff = Date.now() - timestampInMilliseconds;
  const minutes = Math.floor(diff / (1000 * 60));
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (days > 0) {
    return `${days}d ago`;
  } else if (hours > 0) {
    return `${hours}hr ago`;
  } else {
    return `${minutes}min ago`;
  }
};

const ShowPageDot = () => {
  swithdot.value = !swithdot.value;
};

const handleReply = () => {
  if (replyText.value.trim()) {
    emit('reply', {
      parentId: props.comment.id,
      text: replyText.value.trim(),
      userId: authStore.user?.id,
      username: authStore.user?.username,
      avatar: authStore.user?.avatar,
      timestamp: new Date().toISOString(),
      postId: props.comment.postId
    });
    replyText.value = '';
    showReplyForm.value = false;
  }
};

const startEditReply = (reply) => {
  editingReply.value = reply;
  replyText.value = reply.text;
  showReplyForm.value = true;
};

const handleEditReply = () => {
  if (replyText.value.trim() && editingReply.value) {
    emit('editReply', {
      ...editingReply.value,
      text: replyText.value.trim(),
      timestamp: new Date().toISOString()
    });
    replyText.value = '';
    showReplyForm.value = false;
    editingReply.value = null;
  }
};

const handleDeleteReply = (replyId) => {
  emit('deleteReply', replyId);
};

const openReplyModal = () => {
  showReplyForm.value = true;
};

const closeReplyModal = () => {
  showReplyForm.value = false;
  editingReply.value = null;
  replyText.value = '';
};
</script>

<template>
  <div class="flex flex-col border border-gray-300 text-shadow-lg rounded-xl p-4 mt-4">
    <div class="flex items-start">
      <img :src="`/images/avatars/${props.comment.avatar}`" alt="Avatar" class="w-10 h-10 rounded-full" />
      <div class="w-full ml-4">
        <div class="flex justify-between items-center">
          <div class="flex items-center">
            <h2 class="font-bold mr-2">{{ comment.username }}</h2>
            <p class="text-gray-400 text-sm">{{ formatTime(comment.timestamp) }}</p>
          </div>
          <div class="relative">
            <PhDotsThreeVertical :size="20" weight="bold" class="cursor-pointer" @click="ShowPageDot" v-if="authStore.user.username === comment.username" />
            <ul v-if="swithdot" class="absolute right-0 mt-1 menu menu-xs bg-base-200 rounded-box w-40 shadow-lg">
              <li @click="$emit('edit', comment)">
                <a class="flex justify-between"><p class="text-sm">Edit</p><PhPen :size="18" /></a>
              </li>
              <li class="text-red-600 mt-2" @click="$emit('delete', comment.id)" v-if="authStore.user.username === comment.username">
                <a class="flex justify-between"><p class="text-sm">Delete</p><PhTrash :size="18" /></a>
              </li>
            </ul>
          </div>
        </div>
        <p class="text-gray-800 mt-2">{{ comment.text }}</p>
        <div class="pt-4 flex flex-row items-center space-x-3 ml-4">
          <div class="flex flex-row items-center flex-shrink-0 cursor-pointer" @click="openReplyModal()">
            <PhArrowElbowDownRight :size="28" weight="bold" />
            <p class="ml-2 text-sm">Reply</p>
          </div>
        </div>

        
        <div v-if="showReplyForm" class="fixed inset-0 flex justify-center items-center bg-opacity-50 p-4 z-50">
          <div class="absolute inset-0 bg-black opacity-75" @click="closeReplyModal"></div>

          <div class="relative bg-white p-6 rounded-xl shadow-xl w-96 max-w-full">
            <div class="flex justify-between items-center mb-4">
              <h2 class="text-xl font-bold text-gray-800">
                {{ editingReply ? "Edit Reply" : "Add a Reply" }}
              </h2>
              <PhX :size="24" class="text-gray-500 cursor-pointer hover:text-red-500" @click="closeReplyModal" />
            </div>

            <div class="flex items-center space-x-2 mb-4">
              <img :src="`/images/avatars/${authStore.user?.avatar}`" alt="Avatar" class="w-10 h-10 rounded-full" />
              <p class="w-full h-10 p-2 rounded-md text-gray-800">{{ authStore.user?.username }}</p>
            </div>

            <form @submit.prevent="editingReply ? handleEditReply() : handleReply()">
              <textarea
                v-model="replyText"
                rows="4"
                placeholder="Write your reply..."
                class="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
              ></textarea>

              <div class="flex justify-end gap-2 mt-4">
                <button type="submit" class="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">
                  {{ editingReply ? "Update" : "Reply" }}
                </button>
                <button type="button" @click="closeReplyModal" class="bg-gray-200 text-gray-800 px-4 py-2 rounded-md hover:bg-gray-300">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>

        
        <div v-if="comment.replies && comment.replies.length > 0" class="mt-4 ml-8">
          <div v-for="reply in comment.replies" :key="reply.id" class="border-l-2 border-gray-200 pl-4">
            <div class="flex items-start">
              <img :src="`/images/avatars/${reply.avatar}`" alt="Avatar" class="w-8 h-8 rounded-full" />
              <div class="ml-2 w-full">
                <div class="flex justify-between items-center">
                  <div class="flex items-center">
                    <h3 class="font-bold text-sm mr-2">{{ reply.username }}</h3>
                    <p class="text-gray-400 text-xs">{{ formatTime(reply.timestamp) }}</p>
                  </div>
                  <div class="flex gap-2" v-if="authStore.user.username === reply.username">
                    <button @click="startEditReply(reply)" class="text-blue-500 hover:text-blue-600">
                      <PhPen :size="16" />
                    </button>
                    <button @click="handleDeleteReply(reply.id)" class="text-red-500 hover:text-red-600">
                      <PhTrash :size="16" />
                    </button>
                  </div>
                </div>
                <p class="text-gray-800 text-sm">{{ reply.text }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>

</style>
