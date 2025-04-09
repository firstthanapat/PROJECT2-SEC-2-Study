<script setup>
import { ref } from 'vue';
import { useAuthDataStore } from "@/stores/auth-data";

const authStore = useAuthDataStore();
const props = defineProps({
  isOpen: {
    type: Boolean,
    required: true,
  },
  onClose: {
    type: Function,
    required: true,
  },
  user: {
    type: Object,
    required: true,
  }
});

const emit = defineEmits(['submit', 'close']);

const reportTypes = [
  'Inappropriate Content',
  'Inappropriate Username',
  'Harassment',
  'Other'
];

const selectedType = ref('');
const otherReason = ref('');

const handleSubmit = () => {
  if (!authStore.user) {
    emit('close');
    return;
  }
  
  const reportData = {
    userId: props.user.id,
    reporterId: authStore.user.id,
    reporterName: authStore.user.username,
    reportType: selectedType.value,
    additionalInfo: selectedType.value === 'Other' ? otherReason.value : '',
    timestamp: new Date().toISOString(),
    status: 'pending',
    user: props.user
  };
  
  emit('submit', reportData);
};
</script>

<template>
  <div v-if="isOpen" class="fixed inset-0 flex justify-center items-center bg-opacity-50 p-4 z-100">
    <div class="absolute inset-0 bg-black opacity-75" @click="onClose"></div>

    <div class="relative bg-white p-6 rounded-xl shadow-xl w-96 max-w-full">
      <div class="flex justify-between items-center mb-8">
        <h2 class="text-xl font-bold text-gray-800">Report User</h2>
        <button 
          @click="onClose"
          class="text-gray-500 hover:text-gray-700"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      
      <div class="space-y-4">
        <div v-for="type in reportTypes" :key="type" class="flex items-center">
          <input
            type="radio"
            :id="type"
            :value="type"
            v-model="selectedType"
            class="mr-2"
          />
          <label :for="type">{{ type }}</label>
        </div>

        <div v-if="selectedType === 'Other'" class="mt-4">
          <textarea
            v-model="otherReason"
            placeholder="Please specify the reason..."
            class="w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
            rows="3"
          ></textarea>
        </div>
      </div>

      <div class="flex justify-end space-x-2 mt-6">
        <button
          @click="onClose"
          class="px-4 py-2 border rounded-md hover:bg-gray-100"
        >
          Cancel
        </button>
        <button
          @click="handleSubmit"
          class="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600"
          :disabled="!selectedType || (selectedType === 'Other' && !otherReason)"
        >
          Report
        </button>
      </div>
    </div>
  </div>
</template> 