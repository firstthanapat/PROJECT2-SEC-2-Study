<script setup>
import { ref, computed } from 'vue';

const props = defineProps({
  openNoti : Boolean
})

const notifications = ref([
  { type: 'followed', user: 'Kan', time: '30m ago' },
  { type: 'like', user: 'Oak', time: '2m ago' },
  { type: 'comment', user: 'First', time: '5m ago' },
  { type: 'follow-request', user: 'Aungkarn', time: '10m ago' },
  { type: 'follow-accept', user: 'Kandill', time: '20m ago' },
  { type: 'replycomment', user: 'HandSomeFirst', time: '20m ago' },
]);

const thisWeek = computed(() => notifications.value.filter(n => n.time.includes('m ago') || n.time.includes('h ago')))
const thisMonth = computed(() => notifications.value.filter(n => n.time.includes('h ago') && parseInt(n.time) <= 60)) 
const earlier = computed(() => notifications.value.filter(n => n.time.includes('m ago') && parseInt(n.time) > 60))
</script>

<template>
 <div v-if="openNoti === true" class="absolute left-16 top-0 bottom-0 w-80 bg-white shadow-xl rounded-lg p-4 z-10 text-black">
  <h2 class="text-lg font-bold mb-3">Notifications</h2>

  <div class="h-[calc(100vh-50px)] overflow-y-auto"> 
 
    <div v-if="thisWeek.length" class="mb-3">
      <h3 class="text-sm text-gray-500 mb-1">This Week</h3>
      <div v-for="(n, i) in thisWeek" :key="'week' + i" class="border-b py-2">
        <div v-if="n.type === 'like'">
          <strong>{{ n.user }}</strong> liked your post.
        </div>
        <div v-else-if="n.type === 'comment'">
          <strong>{{ n.user }}</strong> commented on your post.
        </div>
        <div v-else-if="n.type === 'follow-request'">
          <strong>{{ n.user }}</strong> sent you a follow request.
        </div>
        <div v-else-if="n.type === 'follow-accept'">
          <strong>{{ n.user }}</strong> accepted your follow request.
        </div>
        <div v-else-if="n.type === 'followed'">
          <strong>{{ n.user }}</strong> started following you.
        </div>
        <div v-else-if="n.type === 'replycomment'">
          <strong>{{ n.user }}</strong> replied to your comment.
        </div>
        <p class="text-xs text-gray-400">{{ n.time }}</p>
      </div>
    </div>
    
    <div v-if="thisMonth.length" class="mb-3">
      <h3 class="text-sm text-gray-500 mb-1">This Month</h3>
      <div v-for="(n, i) in thisMonth" :key="'month' + i" class="border-b py-2">
        <div v-if="n.type === 'like'">
          <strong>{{ n.user }}</strong> liked your post.
        </div>
        <div v-else-if="n.type === 'comment'">
          <strong>{{ n.user }}</strong> commented on your post.
        </div>
        <div v-else-if="n.type === 'follow-request'">
          <strong>{{ n.user }}</strong> sent you a follow request.
        </div>
        <div v-else-if="n.type === 'follow-accept'">
          <strong>{{ n.user }}</strong> accepted your follow request.
        </div>
        <div v-else-if="n.type === 'followed'">
          <strong>{{ n.user }}</strong> started following you.
        </div>
        <div v-else-if="n.type === 'replycomment'">
          <strong>{{ n.user }}</strong> replied to your comment.
        </div>
        <p class="text-xs text-gray-400">{{ n.time }}</p>
      </div>
    </div>
    <div v-if="earlier.length">
      <h3 class="text-sm text-gray-500 mb-1">Earlier</h3>
      <div v-for="(n, i) in earlier" :key="'earlier' + i" class="border-b py-2">
        <div v-if="n.type === 'like'">
          <strong>{{ n.user }}</strong> liked your post.
        </div>
        <div v-else-if="n.type === 'comment'">
          <strong>{{ n.user }}</strong> commented on your post.
        </div>
        <div v-else-if="n.type === 'follow-request'">
          <strong>{{ n.user }}</strong> sent you a follow request.
        </div>
        <div v-else-if="n.type === 'follow-accept'">
          <strong>{{ n.user }}</strong> accepted your follow request.
        </div>
        <div v-else-if="n.type === 'followed'">
          <strong>{{ n.user }}</strong> started following you.
        </div>
        <div v-else-if="n.type === 'replycomment'">
          <strong>{{ n.user }}</strong> replied to your comment.
        </div>
        <p class="text-xs text-gray-400">{{ n.time }}</p>
      </div>
    </div>
  </div>
</div>

</template>






<style scoped>

</style>
