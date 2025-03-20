<script setup>
import { ref, computed, defineEmits, watch } from "vue";
import { PhX, PhBookmarksSimple, PhUserCircle } from "@phosphor-icons/vue";

const props = defineProps({
  hashtag: {
    type: Object,
    required: true,
  },
  activeProduct: {
    type: Object,
  },
});

const emit = defineEmits(["close", "post", "addNewProduct", "addNewHashtag"]);
const selectedTags = ref([]);
const searchTag = ref("#");

const newProduct = ref({
  ...props.activeProduct,
  content: "",
  timestamp: null,
  hashtags: [],
});

const closeForm = () => {
  emit("close");
};

const addPost = () => {
  if (searchTag.value && searchTag.value !== "#" && !selectedTags.value.includes(searchTag.value)) {
    const newHashtag = {
      id: props.hashtag.length + 1,
      tag: searchTag.value,
    };
    selectedTags.value.push(newHashtag.tag);
    emit("addNewHashtag", newHashtag);
  }
  if(newProduct.value.content.trim() === ""){
    return
  }
  newProduct.value.hashtags = selectedTags.value;
  newProduct.value.timestamp = new Date().toISOString();
  emit("addNewProduct", newProduct.value);
};

const toggleTag = (tag) => {
  

  const index = selectedTags.value.indexOf(tag);
  if (index === -1) {    
    selectedTags.value.push(tag.tag);
  } else {
    selectedTags.value.splice(index, 1);
  }
};

const filteredHashtags = computed(() => {
  return props.hashtag.filter(
    (item) =>
      item &&
      item.tag &&
      item.tag.toLowerCase().includes(searchTag.value.toLowerCase())
  );
});

watch(searchTag, (newVal, oldVal) => {
  if (!newVal.startsWith("#")) {
    searchTag.value = "#" + newVal.replace(/^#/, "");
  }
});
</script>

<template>
  <div class="fixed inset-0 flex justify-center items-center bg-opacity-50 p-4">
    <div class="absolute inset-0 bg-black opacity-75" @click="closeForm"></div>

    <div
      class="relative bg-white p-6 rounded-xl shadow-xl w-96 h-140 max-w-full"
    >
      <div class="flex justify-between items-center mb-4">
        <h2 class="text-xl font-bold text-gray-800">Create Post</h2>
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
        <p></p>
      </div>

      <div class="flex items-center space-x-2 mb-4">
        <PhUserCircle :size="45" />
        <p class="w-full h-10 p-2 rounded-md">Thanawat Caunukul</p>
      </div>

      <textarea
        v-model="newProduct.content"
        rows="4"
        placeholder="What's on your mind?"
        class="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
      ></textarea>

      <!-- Input สำหรับค้นหา hashtag -->
      <div class="mt-4">
        <label class="block text-gray-700 font-medium mb-2"
          >Search hashtags:</label
        >
        <input
          v-model="searchTag"
          type="text"
          placeholder="Search for hashtags..."
          class="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <div class="mt-2">
        <div
          class="flex flex-col gap-2 max-h-[120px] overflow-x-auto p-2 rounded-md"
        >
          <button
            v-for="tag in filteredHashtags"
            :key="tag.id"
            @click="toggleTag(tag)"
            class="px-2 py-1 text-left rounded-md border transition-colors text-base"
            :class="
              selectedTags.includes(tag.tag)
                ? 'bg-blue-500 text-white'
                : 'bg-gray-200 hover:bg-gray-300'
            "
          >
            {{ tag.tag }}
          </button>
        </div>
      </div>

      <div class="flex justify-end mt-4">
        <button
          @click="addPost"
          class="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
        >
          Post
        </button>
      </div>
    </div>
  </div>
</template>
