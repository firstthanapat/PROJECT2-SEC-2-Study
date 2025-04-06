<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthDataStore } from '@/stores'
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
    class="absolute left-16 top-0 bottom-0 w-80 shadow-xl rounded-lg p-4 z-10"
  >
    <h2 class="text-lg font-bold mb-3">Notifications</h2>

    <div class="h-[calc(100vh-50px)] overflow-y-auto">
      <!-- This Week -->
      <div v-if="thisWeek.length" class="mb-3">
        <h3 class="text-sm text-gray-500 mb-1">This Week</h3>
        <div
          v-for="(n, i) in thisWeek"
          :key="'week' + i"
          class="border-b py-2"
          v-html="renderMessage(n)"
        />
      </div>

      <!-- This Month -->
      <div v-if="thisMonth.length" class="mb-3">
        <h3 class="text-sm text-gray-500 mb-1">This Month</h3>
        <div
          v-for="(n, i) in thisMonth"
          :key="'month' + i"
          class="border-b py-2"
          v-html="renderMessage(n)"
        />
      </div>

      <!-- Earlier -->
      <div v-if="earlier.length">
        <h3 class="text-sm text-gray-500 mb-1">Earlier</h3>
        <div
          v-for="(n, i) in earlier"
          :key="'earlier' + i"
          class="border-b py-2"
          v-html="renderMessage(n)"
        />
      </div>
    </div>
  </div>
</template>


<style scoped></style>