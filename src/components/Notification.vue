<script setup>
const showLikeNotification = { value: false };
const showCommentNotification = { value: false };
const showFollowRequestNotification = { value: false };
const showFollowAcceptNotification = { value: false };
import { ref } from 'vue';

const triggerLikeNotification = () => {
  showLikeNotification.value = true;
  setTimeout(() => { showLikeNotification.value = false; }, 3000);
};

const triggerCommentNotification = () => {
  showCommentNotification.value = true;
  setTimeout(() => { showCommentNotification.value = false; }, 3000);
};

const triggerFollowRequestNotification = () => {
  showFollowRequestNotification.value = true;
  setTimeout(() => { showFollowRequestNotification.value = false; }, 3000);
};

const triggerFollowAcceptNotification = () => {
  showFollowAcceptNotification.value = true;
  setTimeout(() => { showFollowAcceptNotification.value = false; }, 3000);
};

const notifications = ref([
  { type: 'like', user: 'Oak' , time: '2m ago' },
  { type: 'comment', user: 'First', time: '5m ago' },
  { type: 'follow-request', user:'Aungkarn' , time: '10m ago' },
  { type: 'follow-accept', user: 'David' ,time: '20m ago' }
]);
</script>

<template>
  <div class="flex justify-center items-center min-h-screen bg-gray-900">
    <div class="bg-white p-4 rounded-lg shadow-lg max-w-sm w-full">
      <h2 class="text-lg font-semibold mb-3 text-black">Notifications</h2>
      <ul>
        <li v-for="(notification, index) in notifications" :key="index" class="flex items-center gap-3 p-3 border-b last:border-b-0 text-sm text-black">
          <div>
            <span v-if="notification.type === 'like'">
              <strong>{{ notification.user }}</strong> liked your post.
            </span>
            <span v-else-if="notification.type === 'comment'">
              <strong>{{ notification.user }}</strong> commented on your post.
            </span>
            <span v-else-if="notification.type === 'follow-request'">
              <strong>{{ notification.user }}</strong> sent you a follow request.
            </span>
            <span v-else-if="notification.type === 'follow-accept'">
              <strong>{{ notification.user }}</strong> accepted your follow request.
            </span>
            <p class="text-gray-500 text-xs">{{ notification.time }}</p>
          </div>
        </li>
      </ul>
    </div>
  </div>
</template>
