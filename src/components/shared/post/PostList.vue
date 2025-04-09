<script setup>
import { ref, computed } from "vue";
import PostItem from "./PostItem.vue";
import {
  useAuthDataStore,
  useAuthenModalStore,
  usePostFormModalStore,
} from "@/stores";
import { PhUserCircle } from "@phosphor-icons/vue";
import { Fetcher } from "@/libs";
import { NOTIFICATION_TYPES } from "@/constants";
const authStore = useAuthDataStore();
const authenModalStore = useAuthenModalStore();
const createPostModalStore = usePostFormModalStore();

const props = defineProps({
  posts: {
    type: Array,
    required: true,
  },
  hideInput: {
    type: Boolean,
    default: false
  },
  fetchPosts: {
    type: Function,
    required: true,
  }
});

const comment = ref([]);

const handleUpdateLikes = async (postId, { likes, likedBy }) => {
  const post = props.posts.find((p) => p.id === postId);
  if (post) {
    post.likes = likes;
    post.likedBy = likedBy;
  }

  try {
    const response = await Fetcher.post.patch(postId, {
      likes: likes,
      likedBy: likedBy,
    });
    if (response.ok) {
      if (post.userId !== authStore.user.id) {
        await Fetcher.notification.post({
          type: NOTIFICATION_TYPES.Liked,
          postId: postId,
          fromUsername: authStore.user.username,
          toUsername: post.username,
          commentId: null,
          createdAt: new Date().toISOString(),
          isRead: false,
        });
      }
    } else {
      console.error("Failed to update likes");
    }
  } catch (error) {
    console.error(error.message);
  }
};

const handleDeletePost = async (postId) => {
  try {
    const response = await Fetcher.post.delete(postId);

    if (response.ok) {
      props.fetchPosts();
    }
  } catch (error) {
    console.error(error.message);
  }
};

const handleEditPost = async (post) => {
  createPostModalStore.open(post);
};

const shuffledPosts = computed(() => {
  return props.posts.sort(() => Math.random() - 0.5);
});

const handleLogin = () => {
  // openNotification.value = false
  authenModalStore.open("signIn");
};
</script>

<template>
  <div class="w-[90%] md:w-screen h-auto flex justify-center ml-auto mr-auto">
    <div
      class="max-w-3xl rounded-xl overflow-hidden mt-5 bg-white shadow-lg border border-gray-300"
    >
      <div v-if="!hideInput" class="max-w-180 m-auto bg-white border border-gray-200 p-6">
        <div class="h-10 w-full flex justify-between items-center">
          <div class="flex justify-center items-center">
            <div class="mr-3">
              <div v-if="authStore.user !== null">
                <img
                  :src="`images/avatars/${authStore.user.avatar}`"
                  alt="Avatar"
                  class="w-10 h-10 rounded-full"
                />
              </div>
              <div v-else>
                <PhUserCircle :size="45"></PhUserCircle>
              </div>
            </div>
            <div
              @click="
                authStore.user ? createPostModalStore.open() : handleLogin()
              "
              class="w-130 h-10 flex items-center cursor-text"
            >
              <span
                type="text"
                class="rounded-md text-gray-400 pointer-events-none ml-4"
                >input a text</span
              >
            </div>
          </div>
          <div
            class="mr-5 border border-gray-200 py-1 px-2 rounded-md"
            @click="
              authStore.user ? createPostModalStore.open() : handleLogin()
            "
          >
            <button>Post</button>
          </div>
        </div>
      </div>
      <div
        class="max-w-180 m-auto bg-white border border-gray-200 px-6 py-4 flex items-center"
        v-for="(post, index) in shuffledPosts"
        :key="index"
      >
        <PostItem
          :post="post"
          @onLikes="handleUpdateLikes"
          @onUnlikes="handleUpdateLikes"
          @onEdit="handleEditPost"
          @onDelete="handleDeletePost"
          :comments="comment"
        />
      </div>
    </div>
  </div>
</template>
