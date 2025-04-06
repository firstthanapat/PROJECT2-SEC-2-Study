<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthDataStore } from '@/stores'
import { createNotification } from '@/utils/notification'

const AuthDataStore = useAuthDataStore();
const user = AuthDataStore.user

const props = defineProps({
  openNoti: Boolean
})

const notifications = ref([])
const users = ref([])

function getTimeAgo(createdAt) {
  const now = new Date()
  const created = new Date(createdAt)
  const diffMs = now - created
  const diffMins = Math.floor(diffMs / 1000 / 60)

  if (diffMins < 60) return `${diffMins}m ago`
  const diffHours = Math.floor(diffMins / 60)
  if (diffHours < 24) return `${diffHours}h ago`
  const diffDays = Math.floor(diffHours / 24)
  return `${diffDays}d ago`
}

function getUsernameById(id) {
  const user = users.value.find(user => user.id === id)
  return user ? user.username : 'Unknown'
}

onMounted(async () => {
  try {
    const usersRes = await fetch('http://localhost:5000/users');  
    const usersData = await usersRes.json();
    users.value = usersData;  

    const res = await fetch('http://localhost:5000/notifications');
    const data = await res.json();

    notifications.value = data
      .filter(n => n.toUserId === user.id)  // เช็ค user login ให้แสดงแจ้งเตือนแค่ user คนนั้น
      .map(n => ({
        ...n,
        timeAgo: getTimeAgo(n.createdAt)  // 
      }));
  } catch (error) {
    console.error('Error fetching data:', error);
  }
})

const thisWeek = computed(() =>
  notifications.value.filter(n =>
    n.timeAgo.includes('m ago') || n.timeAgo.includes('h ago')
  )
)

const thisMonth = computed(() =>
  notifications.value.filter(n =>
    n.timeAgo.includes('d ago') && parseInt(n.timeAgo) <= 30
  )
)

const earlier = computed(() =>
  notifications.value.filter(n =>
    n.timeAgo.includes('d ago') && parseInt(n.timeAgo) > 30
  )
)

function renderMessage(n) {
  const username = getUsernameById(n.fromUserId);
  const timeAgo = n.timeAgo; 

  switch (n.type) {
    case 'like':
      return `<strong>${username}</strong> liked your post.<br><span class="text-xs text-gray-400">${timeAgo}</span>`;
    case 'comment':
      return `<strong>${username}</strong> commented on your post.<br><span class="text-xs text-gray-400">${timeAgo}</span>`;
    case 'follow-request':
      return `<strong>${username}</strong> sent you a follow request.<br><span class="text-xs text-gray-400">${timeAgo}</span>`;
    case 'follow-accept':
      return `<strong>${username}</strong> accepted your follow request.<br><span class="text-xs text-gray-400">${timeAgo}</span>`;
    case 'followed':
      return `<strong>${username}</strong> started following you.<br><span class="text-xs text-gray-400">${timeAgo}</span>`;
    case 'replycomment':
      return `<strong>${username}</strong> replied to your comment.<br><span class="text-xs text-gray-400">${timeAgo}</span>`;
    default:
      return `<strong>${username}</strong> did something.<br><span class="text-xs text-gray-400">${timeAgo}</span>`;
  }
}

</script>

<template>
  <div
    v-if="openNoti === true"
    class="absolute left-16 top-0 bottom-0 w-96 shadow-xl rounded-lg p-4 z-10"
    :class="{
      'bg-base-100': true
    }"
  >
    <div class="flex justify-between items-center mb-4">
      <h2 class="text-xl font-bold">Notifications</h2>
      <span class="text-sm opacity-70">{{ notifications.length }} items</span>
    </div>

    <div class="h-[calc(100vh-50px)] overflow-y-auto">
      <!-- This Week -->
      <div v-if="thisWeek.length" class="mb-6">
        <h3 class="text-sm font-semibold mb-2 px-2 opacity-70">This Week</h3>
        <div
          v-for="(n, i) in thisWeek"
          :key="'week' + i"
          class="rounded-lg p-3 mb-2 transition-colors duration-200 hover:bg-base-200"
          v-html="renderMessage(n)"
        />
      </div>

      <!-- This Month -->
      <div v-if="thisMonth.length" class="mb-6">
        <h3 class="text-sm font-semibold mb-2 px-2 opacity-70">This Month</h3>
        <div
          v-for="(n, i) in thisMonth"
          :key="'month' + i"
          class="rounded-lg p-3 mb-2 transition-colors duration-200 hover:bg-base-200"
          v-html="renderMessage(n)"
        />
      </div>

      <!-- Earlier -->
      <div v-if="earlier.length">
        <h3 class="text-sm font-semibold mb-2 px-2 opacity-70">Earlier</h3>
        <div
          v-for="(n, i) in earlier"
          :key="'earlier' + i"
          class="rounded-lg p-3 mb-2 transition-colors duration-200 hover:bg-base-200"
          v-html="renderMessage(n)"
        />
      </div>

      <!-- Empty State -->
      <div v-if="!notifications.length" class="flex flex-col items-center justify-center h-64 opacity-70">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-12 w-12 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
        </svg>
        <p class="text-center">No new notifications</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Custom scrollbar styling */
::-webkit-scrollbar {
  width: 6px;
}

::-webkit-scrollbar-track {
  background: hsl(var(--b2));
  border-radius: 3px;
}

::-webkit-scrollbar-thumb {
  background: hsl(var(--bc) / 0.3);
  border-radius: 3px;
}

::-webkit-scrollbar-thumb:hover {
  background: hsl(var(--bc) / 0.5);
}
</style>