<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import { Fetcher } from "@/libs";
import SearchUserCard from '@/components/layout/tabs/search/SearchUserCard.vue';

const router = useRouter();
const users = ref([]);
const isLoading = ref(true);
const error = ref(null);
const searchQuery = ref('');

// Check admin authentication
onMounted(() => {
  const isAdmin = sessionStorage.getItem('isAdmin');
  if (!isAdmin) {
    router.push('/admin/login');
    return;
  }
  fetchUsers();
});

const fetchUsers = async () => {
  try {
    const response = await Fetcher.user.get();
    if (!response.ok) throw new Error('Failed to fetch users');
    users.value = await response.json();
  } catch (err) {
    error.value = 'Failed to load users';
    console.error(err);
  } finally {
    isLoading.value = false;
  }
};

const handleDeleteUser = async (userId) => {
  if (!confirm('Are you sure you want to delete this user?')) return;
  
  try {
    const response = await Fetcher.user.delete(userId);
    if (!response.ok) throw new Error('Failed to delete user');
    users.value = users.value.filter(user => user.id !== userId);
  } catch (err) {
    error.value = 'Failed to delete user';
    console.error(err);
  }
};

const handleAdminLogout = () => {
  sessionStorage.removeItem('isAdmin');
  router.push('/admin/login');
};

const filteredUsers = computed(() => {
  if (!searchQuery.value) return users.value;
  const query = searchQuery.value.toLowerCase();
  return users.value.filter(user => 
    user.username.toLowerCase().includes(query) ||
    user.email.toLowerCase().includes(query)
  );
});
</script>

<template>
  <div class="container mx-auto px-4 py-8">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold">Admin Dashboard</h1>
      <div class="flex space-x-4">
        <button
          @click="router.push('/admin/reports')"
          class="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600"
        >
          Manage Reports
        </button>
        <button
          @click="handleAdminLogout"
          class="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </div>


    <div class="mb-6">
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search users..."
        class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent"
      />
    </div>


    <div v-if="isLoading" class="text-center py-8">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
      <p class="mt-4 text-gray-600">Loading users...</p>
    </div>

    <div v-else-if="error" class="text-center py-8">
      <div class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
        {{ error }}
      </div>
    </div>

    <div v-else class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <div v-for="user in filteredUsers" :key="user.id" class="bg-white/50 backdrop-blur-lg rounded-lg shadow-md border border-white/40 p-6">
        <SearchUserCard :user="user" size="lg" />
        
        <div class="mt-4 flex justify-end space-x-2">
          <button
            @click="router.push(`/admin/user/${user.id}`)"
            class="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90"
          >
            View Details
          </button>
          <button
            @click="handleDeleteUser(user.id)"
            class="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
          >
            Delete
          </button>
        </div>
      </div>
    </div>

    <div v-if="!isLoading && !error && filteredUsers.length === 0" class="text-center py-8">
      <p class="text-gray-600">No users found</p>
    </div>
  </div>
</template> 