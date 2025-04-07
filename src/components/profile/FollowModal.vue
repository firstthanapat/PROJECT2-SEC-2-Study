<script setup>
import { ref, onMounted, watch } from 'vue';
import { useRouter } from 'vue-router';
import UserCard from '@/components/UserCard.vue';
import { Fetcher } from "@/libs";
import { useAuthDataStore } from '@/stores';

const props = defineProps({
  isOpen: {
    type: Boolean,
    required: true
  },
  onClose: {
    type: Function,
    required: true
  },
  user: {
    type: Object,
    required: true
  },
  type: {
    type: String,
    required: true,
    validator: (value) => ['followers', 'following'].includes(value)
  }
});

const router = useRouter();
const authStore = useAuthDataStore();
const connections = ref([]);
const isLoading = ref(true);
const error = ref(null);

const fetchConnections = async () => {
  try {
    isLoading.value = true;
    error.value = null;
    
    // Get user IDs from followers/following array
    const userIds = props.type === 'followers' ? props.user.followers : props.user.following;
    
    // Fetch each user's data
    const userPromises = userIds.map(id => Fetcher.user.get(id));
    const responses = await Promise.all(userPromises);
    
    // Filter out failed responses and parse JSON
    const users = await Promise.all(
      responses
        .filter(response => response.ok)
        .map(response => response.json())
    );
    
    connections.value = users;
  } catch (err) {
    error.value = `Failed to load ${props.type}`;
    console.error(err);
  } finally {
    isLoading.value = false;
  }
};

const handleUserClick = (user) => {
  router.push(`/profile/${user.id}`);
  props.onClose();
};

// Fetch connections when modal opens
onMounted(() => {
  if (props.isOpen) {
    fetchConnections();
  }
});

// Watch for changes in isOpen prop
watch(() => props.isOpen, (newValue) => {
  if (newValue) {
    fetchConnections();
  }
});
</script>

<template>
  <div v-if="isOpen" class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
    <div class="bg-white rounded-lg shadow-xl w-full max-w-md max-h-[80vh] overflow-hidden">
      <!-- Header -->
      <div class="p-4 border-b border-gray-200 flex justify-between items-center">
        <h2 class="text-xl font-semibold">
          {{ type === 'followers' ? 'Followers' : 'Following' }}
        </h2>
        <button 
          @click="onClose"
          class="text-gray-500 hover:text-gray-700"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      
      <!-- Content -->
      <div class="p-4 overflow-y-auto max-h-[calc(80vh-4rem)]">
        <!-- Loading State -->
        <div v-if="isLoading" class="flex justify-center py-8">
          <div class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </div>
        
        <!-- Error State -->
        <div v-else-if="error" class="text-center py-8">
          <div class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            {{ error }}
          </div>
        </div>
        
        <!-- Empty State -->
        <div v-else-if="connections.length === 0" class="text-center py-8 text-gray-500">
          No {{ type }} yet
        </div>
        
        <!-- Follow List -->
        <div v-else class="space-y-4">
          <div 
            v-for="user in connections" 
            :key="user.id"
            class="p-3 hover:bg-gray-50 rounded-lg transition-colors cursor-pointer"
            @click="handleUserClick(user)"
          >
            <UserCard 
              :user="user" 
              :onUserClick="() => {}"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template> 