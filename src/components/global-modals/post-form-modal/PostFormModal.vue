<script setup>
import { ref, computed, watch } from "vue";
import { PhX, PhBookmarksSimple } from "@phosphor-icons/vue";
import { useAuthDataStore, usePostFormModalStore } from "@/stores";
import { Fetcher } from "@/libs";
import DraftModal from "./sub-modals/DraftModal.vue";
import ConfirmModal from "./sub-modals/ConfirmModal.vue";
import Avatar from "@/components/shared/Avatar.vue";
import { useRouter } from "vue-router";

const router = useRouter();

const isConfirmModalOpen = ref(false);
const isDraftModalOpen = ref(false);

const selectedTags = ref([]);
const drafts = ref([]);

const authStore = useAuthDataStore();
const createPostModalStore = usePostFormModalStore();

const searchTag = ref("");

const newPost = ref({
  content: "",
  hashtags: [],
});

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

const onClickOutside = (e) => {
  if (e.target.id === "post-form-modal" && !isConfirmModalOpen.value) {
    if (
      (newPost.value.content.trim() === "" &&
      selectedTags.value.length === 0) ||
      newPost.value.isDraft ||
      newPost.value.id
    ) {
      createPostModalStore.close();
      newPost.value = {
        content: "",
        hashtags: [],
      };
      selectedTags.value = [];
    } else {
      isConfirmModalOpen.value = true;
    }
  }
};

const closeConfirmModal = () => {
  isConfirmModalOpen.value = false;
};

const closeDraft = () => {
  isDraftModalOpen.value = false;
};

const initPost = (post) => {
  return {
    ...post,
    hashtags: selectedTags.value,
    timestamp: new Date().toISOString(),
    likes: 0,
    likedBy: [],
    isLiked: false,
    userId: authStore.user.id,
    username: authStore.user?.username || "anonymous",
    avatar: authStore.user.avatar,
  };
};

const addPost = async () => {
  if (newPost.value.content.trim() === "") return;

  newPost.value = initPost(newPost.value);

  try {
    if (newPost.value.isDraft) {
      delete newPost.value.isDraft;
    };

    const response = await Fetcher.post.post(newPost.value);
    const data = await response.json();

    const draftId = newPost.value.id;
    const isFromDraft = drafts.value.some((d) => d.id === draftId);

    if (isFromDraft) {
      const response = await Fetcher.draft.delete(draftId);
      console.log(response);
    }

    router.push(`/post/${data.id}`); 
  } catch (error) {
    console.error(error);
  } finally {
    createPostModalStore.close();
    newPost.value = {
      content: "",
      hashtags: [],
    };
    selectedTags.value = [];
  }
};

const editPost = async () => {
  if (newPost.value.content.trim() === "") return;

  const payload = {
    content: newPost.value.content,
    hashtags: selectedTags.value,
    timestamp: new Date().toISOString(),
  };

  try {
    await Fetcher.post.patch(newPost.value.id, payload);
  } catch (error) {
    console.error(error);
  } finally {
    createPostModalStore.close();
    newPost.value = {
      content: "",
      hashtags: [],
    };
    selectedTags.value = [];
  }
};

const confirmClose = () => {
  if ((newPost.value.content.trim() === "" && selectedTags.value.length === 0) || newPost.value.isDraft || newPost.value.id) {
    createPostModalStore.close();
    newPost.value = {
      content: "",
      hashtags: [],
    };
    selectedTags.value = [];
  } else {
    isConfirmModalOpen.value = true;
  }
};

const saveToDraft = async () => {
  if (newPost.value.content.trim() === "") return;

  newPost.value.hashtags = [...selectedTags.value];
  newPost.value.timestamp = new Date().toISOString();
  newPost.value.likes = 0;
  newPost.value.likedBy = [];
  newPost.value.isLiked = false;
  newPost.value.userId = authStore.user.id;
  newPost.value.username = authStore.user?.username || "anonymous";

  try {
    console.log(newPost.value.id);
    const response = await Fetcher.draft.post(newPost.value);
    console.log(response);
  } catch (error) {
    console.error(error);
  }

  isConfirmModalOpen.value = false;
  createPostModalStore.close();
};

const dontSave = () => {
  isConfirmModalOpen.value = false;
  createPostModalStore.close();
  newPost.value = {
    content: "",
    hashtags: [],
  };
  selectedTags.value = [];
};

const cancelClose = () => {
  isConfirmModalOpen.value = false;
};

const openDraft = () => {
  isDraftModalOpen.value = true;
};

const setDraft = (draft) => {
  newPost.value = {
    id: draft.id,
    content: draft.content || "",
    hashtags: draft.hashtags || [],
    timestamp: draft.timestamp || null,
    isDraft: true,
  };

  selectedTags.value =
    draft.hashtags?.map((tag) => (tag.startsWith("#") ? tag : `#${tag}`)) || [];
  closeDraft();
};

watch(searchTag, (newVal) => {
  if (!newVal.startsWith("#")) {
    searchTag.value = `#${newVal.replace(/^#/, "")}`;
  }
});

watch(isDraftModalOpen, async () => {
  try {
    if (isDraftModalOpen.value) {
      const response = await Fetcher.draft.getByUserId(authStore.user.id);
      const data = await response.json();
      drafts.value = data;
    }
  } catch (error) {
    console.error(error);
  }
});

watch(createPostModalStore, (newVal) => {
  const isOpen = newVal.isOpen;
  const initialPost = newVal.initialPost;
  if (isOpen && initialPost) {
    newPost.value = initialPost;
    selectedTags.value = initialPost.hashtags;
  }
}, { deep: true });

</script>

<template>
  <dialog
    id="post-form-modal"
    class="modal modal-bottom sm:modal-middle bg-white/30 backdrop-invert backdrop-opacity-10"
    :open="createPostModalStore.isOpen"
    @click="onClickOutside"
  >
    <div class="modal-box">
      <div>
        <div class="flex justify-between items-center mb-8">
          <h2 class="text-xl font-bold text-gray-800">
            {{ (newPost?.id === undefined || newPost?.isDraft === true) ? "Create Post" : "Edit Post" }}
          </h2>
          <div class="flex space-x-3">
            <PhBookmarksSimple
              :size="24"
              class="text-gray-500 cursor-pointer hover:text-gray-700"
              @click="openDraft"
            />
            <PhX
              :size="24"
              class="text-gray-500 cursor-pointer hover:text-red-500"
              @click="confirmClose"
            />
          </div>
        </div>

        <div class="flex items-center space-x-2 mb-6">
          <Avatar :avatar="authStore.user?.avatar" class="w-14 h-14 rounded-full" />
          <p class="w-full h-10 p-2 rounded-md" v-if="authStore.user != null">
            {{ authStore.user.username }}
          </p>
        </div>

        <form
          @submit.prevent="(newPost.id === undefined || newPost.isDraft === true) ? addPost() : editPost()"
          class="text-shadow-lg"
        >
          <input
            v-model="newPost.content"
            type="text"
            placeholder="What's new?"
            class="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <div class="mt-4">
            <label class="block text-gray-700 font-medium mb-2"
              >Hashtags:</label
            >
            <input
              v-model="searchTagInput"
              type="text"
              placeholder="hashtags..."
              class="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </div>

          <div class="flex justify-end mt-10">
            <button
              v-if="newPost.id === undefined || newPost.isDraft === true"
              type="submit"
              class="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
              :class="
                newPost.content.length === 0 ? 'bg-gray-400 ' : 'bg-blue-500'
              "
            >
              Post
            </button>
            <button
              v-if="newPost.id !== undefined && !newPost.isDraft"
              type="submit"
              class="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
            >
              Edit Post
            </button>
          </div>
        </form>
      </div>
    </div>
  </dialog>

  <Teleport to="body">
    <ConfirmModal
      :is-open="isConfirmModalOpen"
      :on-close="closeConfirmModal"
      :on-save-to-draft="saveToDraft"
      :on-dont-save="dontSave"
      :on-cancel-close="cancelClose"
  />
  <DraftModal
      :is-open="isDraftModalOpen"
      :on-close="closeDraft"
      :on-select-draft="setDraft"
      :drafts="drafts"
    />
  </Teleport>
</template>
