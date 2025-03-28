<script setup>
import { ref, onMounted } from "vue";
import PostItem from "./PostItem.vue";
import PostForm from "./PostForm.vue";
import { getPost, addPost, editPost, deletePost } from "../libs/Fetch";

import { PhUserCircle } from "@phosphor-icons/vue";

const posts = ref([]);
const hashtag = ref([]);
const isPopupOpen = ref(false);
const selectedPost = ref(null);
const allpost = ref(null);

onMounted(async () => {
  try {
    posts.value = await getPost(`${import.meta.env.VITE_API_URL}/posts`);
    allpost.value = posts;
  } catch (error) {
    console.log(error);
  }
});

function updateLikes(postIndex, newLikes, newIsLiked) {
  posts.value[postIndex].likes = newLikes;
  posts.value[postIndex].isLiked = newIsLiked;
  localStorage.setItem("posts", JSON.stringify(posts.value));
}

const addProduct = async (post) => {
  try {
    const addedItem = await addPost(
      `${import.meta.env.VITE_API_URL}/posts`,
      post
    );
    posts.value.push(addedItem);
  } catch (error) {
    console.log(error);
  }
};

const setEditPost = async (post) => {
  isPopupOpen.value = true;
  selectedPost.value = post;
};

const updateProduct = async (post) => {
  console.log("test update");
  console.log(post);

  post.id = String(post.id);

  const editedItem = await editPost(
    `${import.meta.env.VITE_API_URL}/posts`,
    post.id,
    post
  );
  const updatedIndex = posts.value.findIndex(
    (item) => String(item.id) === editedItem.id
  );

  if (updatedIndex !== -1) {
    posts.value.splice(updatedIndex, 1, editedItem);
  }

  isPopupOpen.value = false;
};

const removePost = async (post) => {
  try {
    const result = await deletePost(
      `${import.meta.env.VITE_API_URL}/posts`,
      post.id
    );

    // ค้นหา index ของโพสต์ที่จะลบ
    const updatedIndex = posts.value.findIndex(
      (item) => String(item.id) === String(post.id)
    );

    if (updatedIndex !== -1) {
      posts.value.splice(updatedIndex, 1);
    }

    console.log(result.message);
  } catch (error) {
    console.error(error.message);
  }
};
</script>

<template>
  <div class="bg-gray-200 w-screen h-auto flex justify-center">
    <div
      class="max-w-3xl rounded-xl overflow-hidden mt-5 bg-white shadow-lg border border-gray-300"
    >
      <div class="max-w-180 m-auto bg-white border border-gray-200 p-6">
        <div class="h-10 w-full flex justify-between items-center">
          <div class="flex justify-center items-center">
            <div class="mr-3">
              <PhUserCircle :size="45" weight="bold"></PhUserCircle>
            </div>
            <div>
              <input
                type="text"
                class="rounded-md py-1 px-2 w-120 h-15"
                placeholder="input a text"
                @click="setEditPost"
              />
            </div>
          </div>
          <div class="mr-5 border border-gray-200 py-1 px-2 rounded-md">
            <button @click="setEditPost">Post</button>
          </div>
        </div>
      </div>
      <div
        class="max-w-180 m-auto  bg-white border border-gray-200 p-6 h-55 flex items-center"
        v-for="(post, index) in posts"
        :key="index"
      >
        <PostItem
          :post="post"
          @updateLikes="updateLikes"
          @edit="setEditPost"
          @delete="removePost"
        />
      </div>
      <PostForm
        v-if="isPopupOpen"
        @close="isPopupOpen = false"
        @post="addProduct"
        :hashtag="hashtag"
        :activeProduct="selectedPost || {}"
        :allpost="allpost"
        @add-new-product="addProduct"
        @add-new-hashtag="addHashtag"
        @edit-post="updateProduct"
      />
    </div>
  </div>
</template>
