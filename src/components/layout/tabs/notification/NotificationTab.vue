<script setup>
import { ref, watch, computed } from "vue";
import { useAuthDataStore } from "@/stores";
import { Fetcher } from "@/libs";
import { NOTIFICATION_TYPES } from "@/constants";
import Sheet from "@/components/shared/Sheet.vue";
const authDataStore = useAuthDataStore();
const tabs = ref(["All", ...Object.values(NOTIFICATION_TYPES)]);
const activeTab = ref(tabs.value[0]);
const notifications = ref([]);

const sortedNotifications = computed(() => {
  return notifications.value.sort((a, b) => {
    return new Date(b.createdAt) - new Date(a.createdAt);
  });
});

const props = defineProps({
  isOpen: {
    type: Boolean,
    required: true,
  },
  onClose: {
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
      return `<strong>${username}</strong> accepted your follow request.<br><span class="text-xs text-gray-400">${timeAgo}</span>`;
    case NOTIFICATION_TYPES.Followed:
      return `<strong>${username}</strong> started following you.<br><span class="text-xs text-gray-400">${timeAgo}</span>`;
    case NOTIFICATION_TYPES.ReplyComment:
      return `<strong>${username}</strong> replied to your comment.<br><span class="text-xs text-gray-400">${timeAgo}</span>`;
    default:
      return `<strong>${username}</strong> did something.<br><span class="text-xs text-gray-400">${timeAgo}</span>`;
  }
};

const handleTabChange = (tab) => {
  activeTab.value = tab;
  fetchNotifications();
};

watch(
  props,
  (newVal) => {
    if (newVal.isOpen) {
      fetchNotifications();
    }
  },
  { deep: true }
);

async function fetchNotifications() {
  try {
    const response = await Fetcher.notification.getByUsername(
      authDataStore?.user?.username,
      activeTab.value === "All" ? null : activeTab.value
    );
    if (!response.ok) {
      throw new Error("Failed to fetch notifications");
    }
    const data = await response.json();
    notifications.value = data;
  } catch (error) {
    console.error("Error fetching notifications:", error);
  }
}
</script>

<template>
  <Sheet title="Notifications" :onClose="onClose" :isOpen="isOpen">
    <div>
      <div class="w-full overflow-x-auto">
        <div
          role="tablist"
          class="tabs tabs-bordered flex-nowrap whitespace-nowrap"
        >
          <a
            role="tab"
            class="tab"
            :class="{ 'tab-active': activeTab === tab }"
            v-for="tab in tabs"
            :key="tab"
            @click="handleTabChange(tab)"
          >
            {{ tab }}
          </a>
        </div>
      </div>

      <!-- All Notifications -->
      <div v-if="sortedNotifications.length" class="space-y-2">
        <div
          v-for="n in sortedNotifications"
          :key="n.id"
          class="rounded-lg p-3 transition-colors duration-200 hover:bg-base-200"
          v-html="renderMessage(n)"
        />
      </div>

      <!-- Empty State -->
      <div
        v-else
        class="flex flex-col items-center justify-center h-64 opacity-70"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          class="h-12 w-12 mb-2"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
          />
        </svg>
        <p class="text-center">No new notifications</p>
      </div>
    </div>
  </Sheet>
</template>
