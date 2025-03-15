<script setup>
import { ref, onMounted } from "vue";
import PostItem from "./PostItem.vue";
import PostForm from "./PostForm.vue";

import { PhUserCircle } from "@phosphor-icons/vue";

const posts = ref([]);


function loadPostsFromLocalStorage() {
  const savedPosts = localStorage.getItem("posts");
  if (savedPosts) {
    posts.value = JSON.parse(savedPosts);
  } else {
    posts.value = []; 
  }
}

function updateLikes(postIndex, newLikes, newIsLiked) {
  posts.value[postIndex].likes = newLikes;
  posts.value[postIndex].isLiked = newIsLiked;
  localStorage.setItem("posts", JSON.stringify(posts.value));
}

onMounted(() => {
  loadPostsFromLocalStorage();
});


const isPopupOpen = ref(false);

const addPost = (newPost) => {
  posts.value.unshift(newPost); 
  localStorage.setItem("posts", JSON.stringify(posts.value)); 
  isPopupOpen.value = false; 
};
</script>

<template>
  <div class="bg-gray-200 w-screen min-h-screen flex justify-center">
    <div class="max-w-3xl rounded-xl overflow-hidden  mt-5 bg-white shadow-lg border border-gray-300">
      <div class="max-w-180 m-auto  bg-white border border-gray-200  p-6">
        <div class="h-10  w-full flex justify-between items-center">
          <div class=" flex justify-center items-center ">
            <div class="mr-3">
              <PhUserCircle :size="45" weight="bold"></PhUserCircle>
            </div>
            <div>
              <input
                type="text"
                class=" rounded-md py-1 px-2 w-120 h-15"
                placeholder="input a text"
              />
            </div>
          </div>
          <div class="mr-5 border border-gray-200 py-1 px-2 rounded-md">
            <button @click="isPopupOpen = true">Post</button>
          </div>
        </div>
      </div>
      <div
        class="max-w-180 m-auto pt-8 bg-white border border-gray-200 p-6"
        v-for="(post, index) in posts"
        :key="index"
      >
        <PostItem :post="post" @updateLikes="updateLikes" />
      </div>
      <PostForm v-if="isPopupOpen" @close="isPopupOpen = false" @post="addPost" class=""/>
    </div>
  </div>
</template>