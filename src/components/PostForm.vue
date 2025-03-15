<script setup>
import { ref, defineProps, defineEmits } from "vue";
import {
    PhX,
    PhBookmarksSimple
} from "@phosphor-icons/vue";

const emit = defineEmits(["close", "post"]);

const name = ref(""); 
const content = ref(""); 

const submitPost = () => {
  if (!content.value.trim()) return; 
  const currentTime = new Date().toISOString(); 
  emit("post", {
    name: name.value || "Anonymous", 
    content: content.value,
    timestamp: currentTime, 
    likes: 0,
    isLiked: false,
  });
  content.value = ""; 
  emit("close"); 
};

const closeForm = () => {
  emit("close"); 
};
</script>

<template>
    <div class="fixed inset-0 flex justify-center items-center">
      <div class="absolute inset-0 bg-black opacity-75"></div>
  
      <div class="relative bg-white p-6 rounded-xl shadow-lg w-140 z-10">
        <div class="flex justify-between items-center mb-5">
        <h2 class="text-xl font-bold ">Create Post</h2>
        <div class="flex justify-center ">
            <div class="cursor-pointer">
            <PhBookmarksSimple :size="25" weight="bold" class="mr-5 "/>
            </div>
            <div class="cursor-pointer">
            <PhX :size="25" weight="bold" @click="closeForm"/>
            </div>
        </div>
    </div>
        <textarea v-model="content" class="w-full h-32 p-2 border border-gray-200 rounded-md" placeholder="Write your post..."></textarea>
        <div class="flex justify-end mt-4">
          <button @click="submitPost" class=" text-back px-3 py-2 font-bold rounded-md border border-gray-300">Post</button>
        </div>
      </div>
    </div>
  </template>
