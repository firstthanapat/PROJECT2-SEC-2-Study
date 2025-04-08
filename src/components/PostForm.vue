<script setup>
import { ref, computed, defineProps, defineEmits, watch } from "vue";
import { PhX, PhBookmarksSimple, PhUserCircle } from "@phosphor-icons/vue";
import { useAuthDataStore } from "@/stores/auth-data";

const props = defineProps({
  activeProduct: {
    type: Object,
  },
  allpost: {
    type: Array,
    default: () => [],
  },
  alldraft: {
    type: Array,
  },
});

const emit = defineEmits([
  "close",
  "post",
  "addNewProduct",
  "addNewHashtag",
  "editPost",
  "sentDraft",
]);

const selectedTags = ref([]);
const searchTag = ref("");
const allPost = ref(props.allpost || []);
const postedit = ref(props.activeProduct || {});
const authStore = useAuthDataStore();
const drafts = ref(props.alldraft || []);

const newProduct = ref({
  id: "",
  content: "",
  timestamp: null,
  hashtags: [],
});

const closeForm = () => {
  emit("close");
};
const generateNewId = () => {
  const usedIds = new Set([
    ...allPost.value.map((p) => p.id),
    ...drafts.value.map((d) => d.id),
  ]);

  let id = 1;
  while (usedIds.has(String(id))) {
    id++;
  }
  return String(id);
};

const addPost = () => {
  if (newProduct.value.content.trim() === "") return;

  if (!newProduct.value.id || newProduct.value.id.trim() === "") {
    newProduct.value.id = generateNewId();
  }

  newProduct.value.hashtags = [...selectedTags.value];
  newProduct.value.timestamp = new Date().toISOString();
  newProduct.value.likes = 0;
  newProduct.value.likedBy = []
  newProduct.value.isLiked = false;
  newProduct.value.userid = authStore.user.id;
  newProduct.value.username = authStore.user?.username || "anonymous";
  newProduct.value.avatar = authStore.user.avatar;

  allPost.value.push({ ...newProduct.value });
  emit("addNewProduct", { ...newProduct.value });

  const draftId = newProduct.value.id;
  const isFromDraft = drafts.value.some((d) => d.id === draftId);
  if (isFromDraft) {
    emit("removeDraft", draftId);
  }
};

const editPost = () => {
  if (newProduct.value.content.trim() === "") return;

  if (!newProduct.value.id || newProduct.value.id.trim() === "") {
    newProduct.value.id = generateNewId();
  }
  newProduct.value.hashtags = [...selectedTags.value];
  newProduct.value.timestamp = new Date().toISOString();
  newProduct.value.likes = newProduct.value.likes || 0;
  newProduct.value.likedBy = newProduct.value.likedBy || []
  newProduct.value.isLiked = newProduct.value.isLiked || false;
  newProduct.value.userid = authStore.user.id;
  newProduct.value.username = authStore.user?.username || "anonymous";
  newProduct.value.avatar = authStore.user.avatar;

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
      .map((tag) => tag.trim())
      .filter((tag) => tag)
      .map((tag) => (tag.startsWith("#") ? tag : `#${tag}`));
  },
});

watch(searchTag, (newVal) => {
  if (!newVal.startsWith("#")) {
    searchTag.value = `#${newVal.replace(/^#/, "")}`;
  }
});

watch(
  postedit,
  (newVal) => {
    if (!newVal.id) {
    } else {
      newProduct.value = {
        id: newVal.id,
        content: newVal.content || "",
        hashtags: newVal.hashtags || [],
        timestamp: newVal.timestamp || null,
      };

      selectedTags.value =
        newVal.hashtags?.map((tag) =>
          tag.startsWith("#") ? tag : `#${tag}`
        ) || [];
    }
  },
  { immediate: true }
);

const showConfirmPopup = ref(false);

const confirmClose = () => {
  if (
    newProduct.value.content.trim() === "" &&
    selectedTags.value.length === 0
  ) {
    closeForm();
  } else {
    showConfirmPopup.value = true;
  }
};

const saveToDraft = () => {
  if (newProduct.value.content.trim() === "") return;

  newProduct.value.id = String(allPost.value.length + drafts.value.length + 1);
  newProduct.value.hashtags = [...selectedTags.value];
  newProduct.value.timestamp = new Date().toISOString();
  newProduct.value.likes = 0;
  newProduct.value.likedBy = []
  newProduct.value.isLiked = false;
  newProduct.value.userid = authStore.user.id;
  newProduct.value.username = authStore.user?.username || "anonymous";

  emit("AddToDraft", { ...newProduct.value });
  showConfirmPopup.value = false;
  closeForm();
};

const dontSave = () => {
  showConfirmPopup.value = false;
  closeForm();
};

const cancelClose = () => {
  showConfirmPopup.value = false;
};

const showdraft = ref(false);

const opendraft = () => {
  showdraft.value = true;
};
const closedraft = () => {
  showdraft.value = false;
};

const setdraft = (draft) => {
  newProduct.value = {
    id: draft.id,
    content: draft.content || "",
    hashtags: draft.hashtags || [],
    timestamp: draft.timestamp || null,
  };

  selectedTags.value =
    draft.hashtags?.map((tag) => (tag.startsWith("#") ? tag : `#${tag}`)) || [];
  closedraft();
};

const userDrafts = computed(
  () => drafts.value?.filter((d) => d && d.userid === authStore.user.id) || []
);
</script>

<template>
  <div class="fixed inset-0 flex justify-center items-center bg-opacity-50 p-4 z-100">
    <div class="absolute inset-0 bg-black opacity-75 " @click="closeForm"></div>

    <div
      class="relative bg-white p-6 rounded-xl shadow-xl w-96 h-100 max-w-full"
    >
      <div class="flex justify-between items-center mb-8">
        <h2 class="text-xl font-bold text-gray-800">
          {{ postedit.id === undefined ? "Create Post" : "Edit Post" }}
        </h2>
        <div class="flex space-x-3">
          <PhBookmarksSimple
            :size="24"
            class="text-gray-500 cursor-pointer hover:text-gray-700"
            @click="opendraft"
          />
          <PhX
            :size="24"
            class="text-gray-500 cursor-pointer hover:text-red-500"
            @click="confirmClose"
          />
        </div>
      </div>

      <div class="flex items-center space-x-2 mb-6">
        <img
          :src="`images/avatars/${authStore.user.avatar}`"
          alt="Avatar"
          class="w-10 h-10 rounded-full"
        />
        <p class="w-full h-10 p-2 rounded-md" v-if="authStore.user != null" >{{ authStore.user.username }}</p>
      </div>

      <form
        @submit.prevent="postedit.id === undefined ? addPost() : editPost()" class="text-shadow-lg"
      >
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

        <div class="flex justify-end mt-10">
          <button
            v-if="postedit.id === undefined"
            type="submit"
            class="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
            :class="
              newProduct.content.length === 0 ? 'bg-gray-400 ' : 'bg-blue-500'
            "
          >
            Post
          </button>
          <button
            v-if="postedit.id !== undefined"
            type="submit"
            class="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
          >
            Edit Post
          </button>
        </div>
      </form>
      <div
        v-if="showConfirmPopup"
        class="fixed inset-0 flex items-center justify-center bg-opacity-50 z-50"
      >
        <div
          class="absolute inset-0 bg-black opacity-75"
          @click="cancelClose"
        ></div>

        <div class="relative bg-white p-6 rounded-xl shadow-xl w-80">
          <div class="flex justify-end flex-col">
            <div class="flex flex-col rounded-md mb-4">
              <button
                @click="saveToDraft"
                class="bg-gray-300 text-blue-500 px-4 py-2 rounded-md hover:bg-gray-200 mb-1"
              >
                Save to Drafts
              </button>
              <button
                @click="dontSave"
                class="bg-gray-300 text-red-500 px-4 py-2 rounded-md hover:bg-gray-200"
              >
                Don't Save
              </button>
            </div>
            <button
              @click="cancelClose"
              class="bg-gray-300 text-blue-500 px-4 py-2 rounded-md hover:bg-gray-200"
            >
              Keep editing
            </button>
          </div>
        </div>
      </div>
      <div
        v-if="showdraft"
        class="fixed inset-0 flex items-center justify-center bg-opacity-50 z-50"
      >
        <div
          class="absolute inset-0 bg-black opacity-75"
          @click="closedraft"
        ></div>

        <div
          class="relative bg-white rounded-xl shadow-xl w-95 overflow-hidden overflow-y-auto h-100"
        >
          <div
            class="sticky top-0 bg-white z-10 p-4 border-b flex items-center justify-between mb-4"
          >
            <button
              @click="closedraft"
              class="rounded-md p-2 hover:bg-gray-200"
            >
              Cancel
            </button>
            <div class="absolute left-1/2 transform -translate-x-1/2">
              <p class="text-center font-semibold">Drafts</p>
            </div>
          </div>

          <div class="px-4 py-1" v-for="draft in userDrafts" :key="draft.id">
            <div
              v-if="authStore.user.id === draft.userid"
              class="mb-3 py-3 px-2 rounded-md hover:bg-gray-300 cursor-pointer"
              @click="setdraft(draft)"
            >
              <div class="flex">
                <div class="mr-3">
                  <PhUserCircle :size="35" weight="bold" />
                </div>
                <div class="w-150">
                  <p class="max-w-120 whitespace-pre-wrap">
                    {{ draft.content }}
                  </p>
                  <div class="flex flex-row w-20 mt-ๅ">
                    <div v-for="hashtag in draft.hashtags" class="mr-2">
                      <p class="font-bold flex">{{ hashtag }}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
