<script setup>

import { ref } from 'vue';

const notifications = ref([
{ type: 'followed', user: 'Kan' ,time:'30m ago'},
{ type: 'like', user: 'Oak' , time: '2m ago' },
{ type: 'comment', user: 'First', time: '5m ago' },
{ type: 'follow-request', user:'Aungkarn' , time: '10m ago' },
{ type: 'follow-accept', user: 'Kandill' ,time: '20m ago' },
{ type: 'replycomment', user: 'HandSomeFirst' ,time: '20m ago' }

]);

</script>

<template>
    <div class="text-black max-w-md mx-auto p-4 bg-white shadow-lg rounded-lg">
      <h2 class="text-lg text-center font-semibold mb-4">Notification</h2>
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
            <span v-else-if="notification.type === 'followed'">
              <strong>{{ notification.user }}</strong> started following you.
            </span>
            <span v-else-if="notification.type === 'replycomment'">
              <strong>{{ notification.user }}</strong> replied to your comment.
            </span>
            <p class="text-gray-500 text-xs">{{ notification.time }}</p>
          </div>
        </li>
      </ul>
    </div>
  </template>
  

 
  