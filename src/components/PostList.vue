<script setup>
import { ref, onMounted, computed } from "vue";
import PostItem from "./PostItem.vue";
import PostForm from "./PostForm.vue";
import { getPost, addPost, editPost, deletePost, getDraft, addDraft, deleteDraft, getlike, updateLike, getComment } from "../libs/Fetch";
import { useAuthDataStore, useAuthenModalStore } from "@/stores";
import { PhUserCircle } from "@phosphor-icons/vue";

const posts = ref([]);
const hashtag = ref([]);
const isPopupOpen = ref(false);
const selectedPost = ref(null);
const allpost = ref(null);
const draft = ref([])
const authStore = useAuthDataStore();
const authenModalStore = useAuthenModalStore();
const comment = ref([])

onMounted(async () => {
  try {
    if (!authStore.user) {
      posts.value = await getPost(`${import.meta.env.VITE_API_URL}/posts`);
      allpost.value = posts;
    }
    posts.value = await getPost(`${import.meta.env.VITE_API_URL}/posts`);
    draft.value = await getDraft(`${import.meta.env.VITE_API_URL}/draft`);
    allpost.value = posts;
  } catch (error) {
    console.log("Error fetching data:",error);
  }
});


const handleUpdateLikes = async (postId, newLikes, newIsLiked) => {
  const post = posts.value.find((p) => p.id === postId);
  if (post) {
    post.likes = newLikes;
    post.isLiked = newIsLiked;

    const currentUser = authStore.user.id; 
    if (newIsLiked) {
      if (!post.likedBy.includes(currentUser)) {
        post.likedBy.push(currentUser);
      }
    } else {
      post.likedBy = post.likedBy.filter((user) => user !== currentUser);
    }

    const updatedPost = await updateLike(`${import.meta.env.VITE_API_URL}`, postId, post);

  }
};


  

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

    const updatedIndex = posts.value.findIndex(
      (item) => String(item.id) === String(post.id)
    );

    if (updatedIndex !== -1) {
      posts.value.splice(updatedIndex, 1);
    }
  } catch (error) {
    console.error(error.message);
  }
};

const addToDraft = async (post)=>{
  try {
    const draft = await addDraft(
      `${import.meta.env.VITE_API_URL}/draft`,
      post
    );
  } catch (error) {
    console.log(error);
  }
}

const removeDraft = async (id) => {
  try {    
    const result = await deleteDraft(
      `${import.meta.env.VITE_API_URL}/draft`,
      id
    );
    draft.value = draft.value.filter(d => d.id !== id);

  } catch (error) {
    console.error(error.message);
  }
}


const shuffledPosts = computed(() => {
  return posts.value.sort(() => Math.random() - 0.5);
});

const handleLogin = () => {
  // openNotification.value = false
  authenModalStore.open('signIn');
};
</script>

<template>
  <div class="w-screen h-auto flex justify-center">
    <div
      class="max-w-3xl rounded-xl overflow-hidden mt-5 bg-white shadow-lg border border-gray-300"
    >
      <div class="max-w-180 m-auto bg-white border border-gray-200 p-6">
        <div class="h-10 w-full flex justify-between items-center">
          <div class="flex justify-center items-center">
            <div class="mr-3">
              <div v-if="authStore.user !== null">
              <img  :src="`images/avatars/${authStore.user.avatar}`" alt="Avatar" class="w-10 h-10 rounded-full" />
            </div>
            <div v-else>
              <PhUserCircle :size="45"></PhUserCircle>
            </div>
            </div>
            <div @click="authStore.user ? setEditPost() : handleLogin()" class="w-130 h-10 flex items-center cursor-text" >
              <span
                type="text"
                class="rounded-md text-gray-400 pointer-events-none ml-4  "
                
              >input a text</span>
            </div>
          </div>
          <div class="mr-5 border border-gray-200 py-1 px-2 rounded-md" @click="authStore.user ? setEditPost() : handleLogin()"
          >
            <button >Post</button>
          </div>
        </div>
      </div>
      <div
        class="max-w-180 m-auto  bg-white border border-gray-200 p-6 h-53 flex items-center"
        v-for="(post, index) in shuffledPosts"
        :key="index"
      >
        <PostItem
          :post="post"
          @updateLikes="handleUpdateLikes"
          @edit="setEditPost"
          @delete="removePost"
          :comments="comment"
        />
      </div>
      <PostForm
        v-if="isPopupOpen"
        @close="isPopupOpen = false"
        @post="addProduct"
        :hashtag="hashtag"
        :activeProduct="selectedPost || {}"
        :allpost="allpost"
        :alldraft="draft"
        @add-new-product="addProduct"
        @add-new-hashtag="addHashtag"
        @edit-post="updateProduct"
        @add-to-draft="addToDraft"
        @remove-draft="removeDraft"
      />
    </div>
  </div>
</template>
