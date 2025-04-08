<script setup>
import { PhFileDashed } from "@phosphor-icons/vue";

defineProps({
  isOpen: {
    type: Boolean,
    required: true,
  },
  onClose: {
    type: Function,
    required: true,
  },
  onSelectDraft: {
    type: Function,
    required: true,
  },
  drafts: {
    type: Array,
    required: true,
  },
});

</script>

<template>
  <dialog
    id="draft-modal"
    class="modal"
    :open="isOpen"
    @click="onClose"
  >
    <div class="modal-box min-h-96">
      <div
        class="sticky top-0 bg-white z-10 p-4 border-b flex items-center justify-between mb-4"
      >
        <button @click="closeDraft" class="rounded-md p-2 hover:bg-gray-200">
          Cancel
        </button>
        <div class="absolute left-1/2 transform -translate-x-1/2">
          <p class="text-center font-semibold">Drafts</p>
        </div>
      </div>

      <div class="px-4 py-1" v-for="draft in drafts" :key="draft.id">
        <div
          class="mb-3 py-3 px-2 rounded-md hover:bg-gray-300 cursor-pointer"
          @click="onSelectDraft(draft)"
        >
          <div class="flex items-center">
            <div class="mr-3">
              <PhFileDashed :size="35" weight="bold" />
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
              <p class="text-sm text-gray-500">
                {{ new Date(draft.timestamp).toLocaleString() }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </dialog>
</template>
