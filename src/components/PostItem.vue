<script setup>
import { ref } from "vue";
import { useAuthDataStore } from "@/stores/auth-data";

import {
  PhHeart,
  PhChat,
  PhDotsThreeVertical,
  PhWarning,
  PhBookmarkSimple,
  PhTrash,
  PhPen
} from "@phosphor-icons/vue";

const swithdot = ref(false);
const authStore = useAuthDataStore();
 
const props = defineProps({
  post: {
    type: Object,
    required: true,
  }
});

console.log(props.post);

const emit = defineEmits(["updateLikes", "edit","openedit","delete"]);

// ฟังก์ชันในการกดไลค์
function toggleLike() {
  const newIsLiked = !props.post.isLiked;
  const newLikes = newIsLiked ? props.post.likes + 1 : props.post.likes - 1;

  // ส่งข้อมูลกลับไปที่ PostList เพื่ออัพเดต likes
  emit("updateLikes", props.post.index, newLikes, newIsLiked);
}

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

  
  console.log(props.post);
};

</script>

<template>
  <div class="flex flex-col" >
    <div class="flex ">
      <div class="mr-3">
        <img :src="`images/avatars/${authStore.user.avatar}`" alt="Avatar" class="w-10 h-10 rounded-full" />
      </div>
      <div class="w-150">
        <div class="flex flex-row justify-between w-full">
          <div class="flex items-center mb-2">
            <h2 class="font-bold mr-2">{{ post.username }}</h2>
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
              <li class=" " @click="$emit('edit',props.post)" v-if="authStore.user.username === post.username">
                <a class="flex justify-between" ><p class="text-sm">Edit</p>
                <PhPen :size="18" weight="bold"/> </a>
              </li>
              <li>
                <a class="text-sm flex justify-between mt-2"
                  ><p>Save</p>
                  <PhBookmarkSimple :size="18" weight="bold"
                /></a>
              </li>
              <li class=" mt-2">
                <a class="flex justify-between"
                  ><p class="text-sm">Report</p>
                  <PhWarning :size="18" weight="bold"
                /></a>
              </li>
              <li class="text-red-600 mt-2" @click="$emit('delete',props.post)" v-if="authStore.user.username === post.username">
                <a class="flex justify-between"
                  ><p class="text-sm">Delete</p>
                  <PhTrash :size="18" weight="bold"
                /></a>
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
        <div class="pt-5 flex flex-row items-center space-x-3">
          <div class="flex flex-row items-center w-15" @click="toggleLike">
            <PhHeart
              :size="28"
              color="#b42b5d"
              weight="fill"
              v-if="post.isLiked"
              class="text-red-500 cursor-pointer"
            />
            <PhHeart :size="28" weight="bold" v-else class="cursor-pointer" />
            <p class="ml-2">{{ post.likes }}</p>
          </div>
          <div class="flex flex-row items-center flex-shrink-0">
            <PhChat :size="28" weight="bold" class="cursor-pointer" />
            <p class="ml-2">1</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
