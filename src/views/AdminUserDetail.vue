<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { Fetcher } from "@/libs";
import Profile from '@/components/profile/Profile.vue';
import { PhEye, PhEyeSlash } from "@phosphor-icons/vue";

const route = useRoute();
const router = useRouter();
const user = ref(null);
const isLoading = ref(true);
const error = ref(null);
const isEditing = ref(false);
const editedUser = ref(null);
const showPassword = ref(false);

// Check admin authentication
onMounted(() => {
  const isAdmin = sessionStorage.getItem('isAdmin');
  if (!isAdmin) {
    router.push('/admin/login');
    return;
  }
  fetchUser();
});

const fetchUser = async () => {
  try {
    const userId = route.params.id;
    const response = await Fetcher.user.get(userId);
    if (!response.ok) throw new Error('Failed to fetch user');
    user.value = await response.json();
    editedUser.value = { ...user.value };
  } catch (err) {
    error.value = 'Failed to load user';
    console.error(err);
  } finally {
    isLoading.value = false;
  }
};

const handleSave = async () => {
  try {
    const response = await Fetcher.user.patch(user.value.id, editedUser.value);
    if (!response.ok) throw new Error('Failed to update user');
    user.value = { ...editedUser.value };
    isEditing.value = false;
  } catch (err) {
    error.value = 'Failed to update user';
    console.error(err);
  }
};

const handleDelete = async () => {
  if (!confirm('Are you sure you want to delete this user?')) return;
  
  try {
    const response = await Fetcher.user.delete(user.value.id);
    if (!response.ok) throw new Error('Failed to delete user');
    router.push('/admin/dashboard');
  } catch (err) {
    error.value = 'Failed to delete user';
    console.error(err);
  }
};

const togglePasswordVisibility = () => {
  showPassword.value = !showPassword.value;
};
</script>

<template>
  <div class="container mx-auto px-4 py-8">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold">User Details</h1>
      <div class="space-x-2">
        <button
          @click="router.push('/admin/dashboard')"
          class="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600"
        >
          Back to Dashboard
        </button>
        <button
          v-if="!isEditing"
          @click="isEditing = true"
          class="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary/90"
        >
          Edit User
        </button>
        <button
          v-else
          @click="handleSave"
          class="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
        >
          Save Changes
        </button>
        <button
          @click="handleDelete"
          class="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600"
        >
          Delete User
        </button>
      </div>
    </div>

    <!-- Loading State -->
    <div v-if="isLoading" class="text-center py-8">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
      <p class="mt-4 text-gray-600">Loading user details...</p>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="text-center py-8">
      <div class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
        {{ error }}
      </div>
    </div>

    <!-- User Details -->
    <div v-else-if="user" class="max-w-4xl mx-auto">
      <div class="bg-white/50 backdrop-blur-lg rounded-lg shadow-md border border-white/40 p-6">
        <Profile :user="user" :isOwner="false" :isAdmin="true" />
        
        <!-- Edit Form -->
        <div v-if="isEditing" class="mt-6 space-y-4">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">First Name</label>
              <input
                v-model="editedUser.firstName"
                type="text"
                class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
            
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
              <input
                v-model="editedUser.lastName"
                type="text"
                class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Username</label>
            <input
              v-model="editedUser.username"
              type="text"
              class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              v-model="editedUser.email"
              type="email"
              class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>

          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <div class="relative">
              <input
                v-model="editedUser.password"
                :type="showPassword ? 'text' : 'password'"
                class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent pr-10"
              />
              <button
                type="button"
                @click="togglePasswordVisibility"
                class="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-primary transition-colors p-1 rounded-full hover:bg-gray-100"
                :title="showPassword ? 'Hide password' : 'Show password'"
              >
                <PhEye v-if="!showPassword" class="w-5 h-5" />
                <PhEyeSlash v-else class="w-5 h-5" />
              </button>
            </div>
          </div>
          
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Bio</label>
            <textarea
              v-model="editedUser.bio"
              rows="3"
              class="w-full px-4 py-2 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-transparent"
            ></textarea>
          </div>

          <div class="flex items-center">
            <input
              type="checkbox"
              v-model="editedUser.isPrivate"
              class="h-4 w-4 text-primary focus:ring-primary border-gray-300 rounded"
            />
            <label class="ml-2 block text-sm text-gray-700">
              Private Account
            </label>
          </div>
        </div>
      </div>
    </div>

    <!-- Not Found State -->
    <div v-else class="text-center py-8">
      <div class="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded">
        User not found
      </div>
    </div>
  </div>
</template> 