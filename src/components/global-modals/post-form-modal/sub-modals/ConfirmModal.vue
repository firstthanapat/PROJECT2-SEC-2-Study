<script setup>

defineProps({
  isOpen: {
    type: Boolean,
    required: true,
  },
  onClose: {
    type: Function,
    required: true,
  },
  onSaveToDraft: {
    type: Function,
    required: true,
  },
  onDontSave: {
    type: Function,
    required: true,
  },
  onCancelClose: {
    type: Function,
    required: true,
  },
});
</script>

<template>
  <dialog
    id="confirm-modal"
    class="modal"
    :open="isOpen"
    @click="onClose"
  >
    <div class="modal-box max-w-80 max-h-fit !py-0">
      <div class="flex items-center flex-col">
        <p class="text-gray-700 font-medium mb-2">Save your post as a draft?</p>
        <p class="text-gray-500 text-sm mb-4">
          If you don't save, your post will be lost.
        </p>
        <div class="flex flex-col rounded-md mb-4 w-full">
          <button
            @click="onSaveToDraft"
            class="border border-x-0 border-b-0 border-gray-300 text-blue-500 px-4 py-2 hover:bg-gray-200 hover:cursor-pointer"
          >
            Save to Drafts
          </button>
          <button
            @click="onDontSave"
            class="border border-x-0 border-b-0 border-gray-300 text-red-500 px-4 py-2 hover:bg-gray-200 hover:cursor-pointer"
          >
            Don't Save
          </button>
          <button
            @click="onCancelClose"
            class="border border-x-0 border-b-0 border-gray-300 text-blue-500 px-4 py-2 hover:bg-gray-200 hover:cursor-pointer"
          >
            Keep editing
          </button>
        </div>
      </div>
    </div>
  </dialog>
</template>
