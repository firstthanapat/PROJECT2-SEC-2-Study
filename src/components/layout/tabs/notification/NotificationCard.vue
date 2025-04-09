<script setup>
import { NOTIFICATION_TYPES } from "@/constants";
import Avatar from "@/components/shared/Avatar.vue";
import { PhDotsThreeVertical, PhCheck, PhX } from "@phosphor-icons/vue";
const props = defineProps({
  notification: {
    type: Object,
    required: true,
  },
  onAccept: {
    type: Function,
    required: true,
  },
  onDecline: {
    type: Function,
    required: true,
  },
});
const getTimeAgo = (createdAt) => {
  const now = new Date();
  const created = new Date(createdAt);
  const diffMs = now - created;
  const diffMins = Math.floor(diffMs / 1000 / 60);

  if (diffMins < 60) return `${diffMins}m ago`;
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  const diffDays = Math.floor(diffHours / 24);
  return `${diffDays}d ago`;
};

const renderMessage = (notification) => {
  const username = notification.fromUsername;
  const timeAgo = getTimeAgo(notification.createdAt);

  switch (notification.type) {
    case NOTIFICATION_TYPES.Liked:
      return `<strong>${username}</strong> liked your post.<br><span class="text-xs text-gray-400">${timeAgo}</span>`;
    case NOTIFICATION_TYPES.Commented:
      return `<strong>${username}</strong> commented on your post.<br><span class="text-xs text-gray-400">${timeAgo}</span>`;
    case NOTIFICATION_TYPES.FollowRequest:
      return `<strong>${username}</strong> sent you a follow request.<br><span class="text-xs text-gray-400">${timeAgo}</span>`;
    case NOTIFICATION_TYPES.FollowAccept:
      return `<strong>${username}</strong> accepted your follow request 🎉.<br><span class="text-xs text-gray-400">${timeAgo}</span>`;
    case NOTIFICATION_TYPES.FollowDecline:
      return `<strong>${username}</strong> declined your follow request 😔.<br><span class="text-xs text-gray-400">${timeAgo}</span>`;
    case NOTIFICATION_TYPES.Followed:
      return `<strong>${username}</strong> started following you.<br><span class="text-xs text-gray-400">${timeAgo}</span>`;
    case NOTIFICATION_TYPES.ReplyComment:
      return `<strong>${username}</strong> replied to your comment.<br><span class="text-xs text-gray-400">${timeAgo}</span>`;
    default:
      return `<strong>${username}</strong> did something.<br><span class="text-xs text-gray-400">${timeAgo}</span>`;
  }
};
</script>

<template>
  <div class="flex items-center gap-2">
    <div class="flex items-center">
      <Avatar :avatar="props.notification.avatar" class="w-10 h-10" />
    </div>
    <div class="flex items-center">
      <p v-html="renderMessage(props.notification)"></p>
    </div>

    <div v-if="props.notification.type === NOTIFICATION_TYPES.FollowRequest">
      <details class="dropdown">
        <summary class="btn btn-square m-1">
          <PhDotsThreeVertical class="w-4 h-4" />
        </summary>
        <ul
          v-if="!props.notification.isRead"
          class="absolute right-0 menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
        >
          <li>
            <a
              class="flex items-center gap-2 text-success"
              @click="props.onAccept(props.notification)"
            >
              <PhCheck class="w-4 h-4" />
              Accept
            </a>
          </li>
          <li>
            <a
              class="flex items-center gap-2 text-error"
              @click="props.onDecline(props.notification)"
            >
              <PhX class="w-4 h-4" />
              Decline
            </a>
          </li>
        </ul>
      </details>
    </div>
  </div>
</template>
