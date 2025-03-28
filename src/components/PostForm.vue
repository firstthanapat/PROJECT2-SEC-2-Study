<script setup>
import { ref, computed, defineProps, defineEmits, watch } from "vue";
import { PhX, PhBookmarksSimple, PhUserCircle } from "@phosphor-icons/vue";

const props = defineProps({
  activeProduct: {
    type: Object,
  },
  allpost: {
    type: Array,
    default: () => [] 
  }
});

const emit = defineEmits(["close", "post", "addNewProduct", "addNewHashtag", "editPost"]);

const selectedTags = ref([]);
const searchTag = ref("");
const allPost = ref(props.allpost || []); 
const postedit = ref(props.activeProduct || {}); 


const newProduct = ref({
  id: '',
  content: "",
  timestamp: null,
  hashtags: [],
});

const closeForm = () => { 
  console.log("Closing form...", postedit.value, newProduct.value);
  emit("close");
};

const addPost = () => {
  if (newProduct.value.content.trim() === "") return;

  newProduct.value.id = String(allPost.value.length + 1);
  newProduct.value.hashtags = [...selectedTags.value];
  newProduct.value.timestamp = new Date().toISOString();

  console.log("New post created:", newProduct.value);

  allPost.value.push({ ...newProduct.value });

  emit("addNewProduct", { ...newProduct.value });

};

// ฟังก์ชันแก้ไขโพสต์
const editPost = () => {
  if (newProduct.value.content.trim() === "") return;

  newProduct.value.hashtags = [...selectedTags.value];
  newProduct.value.timestamp = new Date().toISOString();
  newProduct.value.id = postedit.value.id;

  if (postedit.value.id) {
    emit("editPost", { ...newProduct.value });
  } else {
    console.log("Cannot edit post without an ID.");
  }
};

const searchTagInput = computed({
  get: () => selectedTags.value.join(" "), 
  set: (val) => {
    selectedTags.value = val
      .split(/\s+/)
      .map(tag => tag.trim())
      .filter(tag => tag)
      .map(tag => (tag.startsWith("#") ? tag : `#${tag}`));
  }
});

watch(searchTag, (newVal) => {
  if (!newVal.startsWith("#")) {
    searchTag.value = `#${newVal.replace(/^#/, "")}`;
  }
});

watch(postedit, (newVal) => {
  console.log("postedit changed:", newVal);
  
  if (!newVal.id) {
  } else {

    newProduct.value = {
      id: newVal.id,
      content: newVal.content || "",
      hashtags: newVal.hashtags || [],
      timestamp: newVal.timestamp || null,
    };
  
    selectedTags.value = newVal.hashtags?.map(tag => (tag.startsWith("#") ? tag : `#${tag}`)) || [];
  }
  
  console.log("postedit no id:", newVal);

}, { immediate: true });
</script>

<template>
  <div class="fixed inset-0 flex justify-center items-center bg-opacity-50 p-4">
    <div class="absolute inset-0 bg-black opacity-75" @click="closeForm"></div>

    <div class="relative bg-white p-6 rounded-xl shadow-xl w-96 h-100 max-w-full">
      <div class="flex justify-between items-center mb-4">
        <h2 class="text-xl font-bold text-gray-800">
          {{ postedit.id === undefined ? 'Create Post' : 'Edit Post' }}
        </h2>
        <div class="flex space-x-3">
          <PhBookmarksSimple
            :size="24"
            class="text-gray-500 cursor-pointer hover:text-gray-700"
          />
          <PhX
            :size="24"
            class="text-gray-500 cursor-pointer hover:text-red-500"
            @click="closeForm"
          />
        </div>
      </div>

      <div class="flex items-center space-x-2 mb-4">
        <PhUserCircle :size="45" />
        <p class="w-full h-10 p-2 rounded-md">Thanawat Caunukul</p>
      </div>

      <form @submit.prevent="postedit.id === undefined ? addPost() : editPost()">
        <input
          v-model="newProduct.content"
          type="text"
          placeholder="What's new?"
          class="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />

        <div class="mt-4">
          <label class="block text-gray-700 font-medium mb-2">Hashtags:</label>
          <input
            v-model="searchTagInput"
            type="text"
            placeholder="hashtags..."
            class="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
        </div>

        <div class="flex justify-end mt-4">
          <button v-if="postedit.id === undefined"
            type="submit"
            class="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
          >
            Post
          </button>
          <button v-if="postedit.id !== undefined"
            type="submit"
            class="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
          >
            Edit Post
          </button>
        </div>
      </form>
    </div>
  </div>
</template>