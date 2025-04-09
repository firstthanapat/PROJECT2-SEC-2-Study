<script setup>
import ReportModal from "./ReportModal.vue";
import { addReport } from "@/libs/Fetch";
import { ref, onMounted } from "vue";
import { getComment } from "@/libs/Fetch";
import { useAuthDataStore, useAuthenModalStore } from "@/stores";
import {
  PhHeart,
  PhChat,
  PhDotsThreeVertical,
  PhWarning,
  PhTrash,
  PhPen,
} from "@phosphor-icons/vue";
import Avatar from "@/components/shared/Avatar.vue";
import { useRouter } from "vue-router";
const swithdot = ref(false);
const authStore = useAuthDataStore();
const showReportModal = ref(false);

const emit = defineEmits(["onLikes","onUnlikes", "onEdit", "onDelete"]);
const props = defineProps({
  post: {
    type: Object,
    required: true,
  },
  comments: {
    type: Object,
  },
});

const authenModalStore = useAuthenModalStore();
const comment = ref(props.comments);
const postt = ref(props.post);
const countComment = ref(0);
const router = useRouter();

const checkIfUserLiked = (likedBy, userId) => {
  return likedBy.includes(userId);
};

onMounted(async () => {
  if (authStore.user && postt.value) {
    postt.value.isLiked = checkIfUserLiked(
      postt.value?.likedBy,
      authStore.user?.id
    );
    comment.value = await getComment(
      `${import.meta.env.VITE_API_URL}/comments`,
      postt.value?.id
    );
    countComment.value = comment.value.length;
  } else {
    postt.value.isLiked = false;
    comment.value = await getComment(
      `${import.meta.env.VITE_API_URL}/comments`,
      postt.value?.id
    );
    countComment.value = comment.value.length;
  }
});

const toggleLike = (post) => {
  const newIsLiked = !post.isLiked;
  const newLikes = newIsLiked ? post.likes + 1 : post.likes - 1;

  post.isLiked = newIsLiked;
  post.likes = newLikes;

  if (newIsLiked) {
    if (!post.likedBy.includes(authStore.user.id)) {
      post.likedBy.push(authStore.user.id);
    }
    emit("onLikes", post.id, {likes: newLikes, likedBy: post.likedBy});
  } else {
    post.likedBy = post.likedBy.filter((userId) => userId !== authStore.user.id);
    emit("onUnlikes", post.id, {likes: newLikes, likedBy: post.likedBy});
  }

};

const formatTime = (timestamp) => {
  const timestampInMilliseconds =
    typeof timestamp === "string" ? Date.parse(timestamp) : timestamp;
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
  console.log(props.post.avatar);
};

const handleReport = async (reportData) => {
  try {
    await addReport(`${import.meta.env.VITE_API_URL}/reports`, {
      ...reportData,
      timestamp: new Date().toISOString(),
      status: "pending",
    });

    showReportModal.value = false;
    swithdot.value = false;
  } catch (error) {
    console.error("Error submitting report:", error);
  }
};

const handleLogin = () => {
  // openNotification.value = false
  authenModalStore.open("signIn");
};
</script>

<template>
  <div class="flex flex-col">
    <div class="flex">
      <div class="mr-3">
        <router-link :to="{ name: 'otherProfile', params: { id: post.userId } }">
          <Avatar :avatar="post.avatar"  class="w-16 h-16" />
        </router-link>
      </div>
      <div class="w-150">
        <div class="flex flex-row justify-between w-full">
          <div class="flex items-center mb-2">
            <router-link :to="{ name: 'otherProfile', params: { id: post.userId } }" class="mr-2">
              <h2 class="font-bold">{{ post.username }}</h2>
            </router-link>
            <p class="text-gray-400">
              {{ formatTime(post.timestamp) }}
            </p>
          </div>
          <div class="p-auto relative" @click="ShowPageDot">
            <PhDotsThreeVertical
              :size="20"
              weight="bold"
              class="cursor-pointer"
            />
            <ul
              v-if="swithdot"
              class="absolute right-0 botton-0 mt-1 menu menu-xs bg-base-200 rounded-box w-40 shadow-lg"
            >
              <li
                class=" "
                @click="$emit('onEdit', props.post)"
                v-if="authStore.user?.username === post?.username"
              >
                <a class="flex justify-between">
                  <p class="text-sm">Edit</p>
                  <PhPen :size="18" weight="bold" />
                </a>
              </li>
              <li class="mt-2">
                <a class="flex justify-between" @click="showReportModal = true">
                  <p class="text-sm">Report</p>
                  <PhWarning :size="18" weight="bold" />
                </a>
              </li>
              <li
                class="text-red-600 mt-2"
                @click="$emit('onDelete', props.post?.id)"
                v-if="authStore.user?.username === post?.username"
              >
                <a class="flex justify-between">
                  <p class="text-sm">Delete</p>
                  <PhTrash :size="18" weight="bold" />
                </a>
              </li>
            </ul>
          </div>
        </div>
        <p class="max-w-120 whitespace-pre-wrap">
          {{ post.content }}
        </p>
        <div class="flex flex-row w-20 mt-2">
          <div v-for="hashtag in post.hashtags" class="mr-2">
            <p class="font-bold flex">{{ hashtag }}</p>
          </div>
        </div>
        <div class="pt-5 flex flex-row items-center">
          <button
            type="button"
            class="flex flex-row items-center w-15"
            @click="authStore.user ? toggleLike(post) : handleLogin()"
          >
            <PhHeart
              :size="24"
              color="#b42b5d"
              weight="fill"
              v-if="post.isLiked && authStore.user"
              class="text-red-500 cursor-pointer"
            />

            <PhHeart :size="24" weight="bold" v-else class="cursor-pointer" />

            <p class="ml-2">{{ post.likes }}</p>
          </button>
          <div class="flex flex-row items-center flex-shrink-0">
            <router-link :to="{ name: 'postComment', params: { id: post.id } }">
              <PhChat :size="24" weight="bold" class="cursor-pointer" />
            </router-link>
            <p class="ml-2">{{ countComment }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>

  <Teleport to="body">
    <ReportModal
      v-if="showReportModal"
      :post="post"
      @close="showReportModal = false"
      @submit="handleReport"
    />
  </Teleport>
</template>
