<script setup>
import { defineProps, defineEmits, ref, watch } from "vue";
import { PhX, PhUserCircle } from "@phosphor-icons/vue";

const props = defineProps({ selectedComment: Object });
const emit = defineEmits(["submit", "close"]);

const commentData = ref({
  id: props.selectedComment?.id || null,
  text: props.selectedComment?.text || "",
  timestamp: props.selectedComment?.timestamp
    ? new Date(props.selectedComment.timestamp).toISOString()
    : new Date().toISOString(),
});

watch(() => props.selectedComment, (newValue) => {
  commentData.value = {
    id: newValue?.id || null,
    text: newValue?.text || "",
    timestamp: newValue?.timestamp
      ? new Date(newValue.timestamp).toISOString()
      : new Date().toISOString(),
  };
});

const submitComment = () => {
  if (commentData.value.text.trim()) {
    // ถ้า id เป็น null หมายความว่าเป็นการเพิ่มคอมเมนต์ใหม่
    emit("submit", {
      // ส่ง id ไปเป็น null หรือปล่อยให้ JSON Server สร้าง id ใหม่
      id: commentData.value.id || undefined,
      text: commentData.value.text.trim(),
      timestamp: new Date().toISOString(),
    });

    commentData.value.text = ""; // ล้างข้อความหลังจากโพสต์
  }
};
</script>


<template>
  <div class="fixed inset-0 flex justify-center items-center bg-opacity-50 p-4">
    <div class="absolute inset-0 bg-black opacity-75" @click="$emit('close')"></div>

    <div class="relative bg-white p-6 rounded-xl shadow-xl w-96 max-w-full">
      <div class="flex justify-between items-center mb-4">
        <h2 class="text-xl font-bold text-gray-800">
          {{ selectedComment?.id ? "Edit Comment" : "Add a Comment" }}
        </h2>
        <PhX :size="24" class="text-gray-500 cursor-pointer hover:text-red-500" @click="$emit('close')" />
      </div>

      <div class="flex items-center space-x-2 mb-4">
        <PhUserCircle :size="45" />
        <p class="w-full h-10 p-2 rounded-md">Kandil Reemtohsun</p>
      </div>

      <textarea
        v-model="commentData.text"
        rows="4"
        placeholder="Write your comment..."
        class="w-full p-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
      ></textarea>

      <div class="flex justify-end gap-2 mt-4">
        <button @click="submitComment" class="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">
          {{ selectedComment?.id ? "Update" : "Post" }}
        </button>
        <button @click="$emit('close')" class="bg-gray-200 px-4 py-2 rounded-md hover:bg-gray-300">Cancel</button>
      </div>
    </div>
  </div>
</template>

<style scoped></style>
