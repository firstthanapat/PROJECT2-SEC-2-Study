<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import { getReports, updateReportStatus } from '../libs/Fetch';
import { PhUser, PhNote } from "@phosphor-icons/vue";

const router = useRouter();
const reports = ref([]);
const isLoading = ref(true);

// Filter states
const statusFilter = ref('all'); // all, pending, reviewed, dismissed
const typeFilter = ref('all');
const categoryFilter = ref('all'); // all, post, profile

onMounted(() => {
  const isAdmin = sessionStorage.getItem('isAdmin');
  if (!isAdmin) {
    router.push('/admin/login');
    return;
  }
  fetchReports();
});

const fetchReports = async () => {
  try {
    reports.value = await getReports(`${import.meta.env.VITE_API_URL}/reports`);
  } catch (err) {
    console.error('Failed to fetch reports:', err);
  } finally {
    isLoading.value = false;
  }
};

const updateStatus = async (reportId, newStatus) => {
  try {
    await updateReportStatus(`${import.meta.env.VITE_API_URL}/reports`, reportId, newStatus);
    // Update local state
    const index = reports.value.findIndex(r => r.id === reportId);
    if (index !== -1) {
      reports.value[index].status = newStatus;
    }
  } catch (err) {
    console.error('Error updating report status:', err);
  }
};

const deletePost = async (postId) => {
  if (!confirm('Are you sure you want to delete this post?')) return;
  
  try {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/posts/${postId}`, {
      method: 'DELETE',
    });

    if (!response.ok) throw new Error('Failed to delete post');
    
    // Update reports that reference this post
    reports.value = reports.value.map(report => {
      if (report.postId === postId) {
        return { ...report, status: 'reviewed', post: { ...report.post, deleted: true } };
      }
      return report;
    });
  } catch (err) {
    console.error('Error deleting post:', err);
  }
};

const filteredReports = computed(() => {
  return reports.value
    .filter(report => {
      if (statusFilter.value !== 'all' && report.status !== statusFilter.value) return false;
      if (typeFilter.value !== 'all' && report.reportType !== typeFilter.value) return false;
      if (categoryFilter.value === 'post' && !report.postId) return false;
      if (categoryFilter.value === 'profile' && !report.userId) return false;
      return true;
    })
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
});

const getStatusColor = (status) => {
  switch (status) {
    case 'pending': return 'text-yellow-500';
    case 'reviewed': return 'text-green-500';
    case 'dismissed': return 'text-gray-500';
    default: return '';
  }
};
</script>

<template>
  <div class="container mx-auto px-4 py-8">
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-2xl font-bold">Report Management</h1>
      <button
        @click="router.push('/admin/dashboard')"
        class="bg-gray-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600"
      >
        Back to Dashboard
      </button>
    </div>

    <!-- Filters -->
    <div class="flex space-x-4 mb-6">
      <select
        v-model="statusFilter"
        class="px-4 py-2 rounded-lg border"
      >
        <option value="all">All Status</option>
        <option value="pending">Pending</option>
        <option value="reviewed">Reviewed</option>
        <option value="dismissed">Dismissed</option>
      </select>

      <select
        v-model="typeFilter"
        class="px-4 py-2 rounded-lg border"
      >
        <option value="all">All Types</option>
        <option value="Inappropriate Content">Inappropriate Content</option>
        <option value="Inappropriate Username">Inappropriate Username</option>
        <option value="Harassment">Harassment</option>
        <option value="Hate Speech/Racism">Hate Speech/Racism</option>
        <option value="Spam">Spam</option>
        <option value="Other">Other</option>
      </select>

      <select
        v-model="categoryFilter"
        class="px-4 py-2 rounded-lg border"
      >
        <option value="all">All Categories</option>
        <option value="post">Posts</option>
        <option value="profile">Profiles</option>
      </select>
    </div>

    <!-- Loading State -->
    <div v-if="isLoading" class="text-center py-8">
      <div class="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
      <p class="mt-4 text-gray-600">Loading reports...</p>
    </div>

    <!-- Reports List -->
    <div v-else class="space-y-4">
      <div v-for="report in filteredReports" :key="report.id" 
        class="bg-white rounded-lg shadow-md p-6 border border-gray-200">
        <div class="flex justify-between items-start mb-4">
          <div>
            <h3 class="font-semibold">Reported by: {{ report.reporterName }}</h3>
            <p class="text-sm text-gray-500">{{ new Date(report.timestamp).toLocaleString() }}</p>
          </div>
          <span :class="['font-medium', getStatusColor(report.status)]">
            {{ report.status === 'pending' ? 'Pending' : 
               report.status === 'reviewed' ? 'Reviewed' : 'Dismissed' }}
          </span>
        </div>

        <div class="mb-4">
          <div class="flex items-center gap-2">
            <span v-if="report.postId" class="flex items-center gap-1">
              <PhNote class="w-5 h-5" />
              Post Report
            </span>
            <span v-else class="flex items-center gap-1">
              <PhUser class="w-5 h-5" />
              Profile Report
            </span>
          </div>
          <p class="font-medium mt-2">Type: {{ report.reportType }}</p>
          <p v-if="report.additionalInfo" class="mt-2 text-gray-600">
            Additional Info: {{ report.additionalInfo }}
          </p>
        </div>

        <div class="bg-gray-50 p-4 rounded-lg mb-4">
          <div class="flex items-start space-x-3">
            <img 
              :src="`/images/avatars/${report.post ? report.post.avatar : report.user.avatar}`"
              class="w-10 h-10 rounded-full"
              alt="Avatar"
            />
            <div>
              <p class="font-medium">{{ report.post ? report.post.username : report.user.username }}</p>
              <p v-if="report.post" class="text-gray-600">{{ report.post.content }}</p>
              <p v-else class="text-gray-600">
                {{ report.user.firstName }} {{ report.user.lastName }}
              </p>
            </div>
          </div>
        </div>

        <div class="flex justify-end space-x-2">
          <button
            v-if="report.status === 'pending'"
            @click="updateStatus(report.id, 'dismissed')"
            class="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600"
          >
            Dismiss Report
          </button>
          <button
            v-if="report.status === 'pending' && report.postId"
            @click="deletePost(report.postId)"
            class="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
          >
            Delete Post
          </button>
          <button
            v-if="report.status === 'pending'"
            @click="updateStatus(report.id, 'reviewed')"
            class="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
          >
            Mark as Reviewed
          </button>
        </div>
      </div>
    </div>
  </div>
</template> 