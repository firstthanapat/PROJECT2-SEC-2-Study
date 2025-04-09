<script setup>
import { ref, watch, computed } from "vue";
import { useAuthDataStore } from "@/stores";
import { Fetcher } from "@/libs";
import { NOTIFICATION_TYPES } from "@/constants";
import Sheet from "@/components/shared/Sheet.vue";
import NotificationCard from "./NotificationCard.vue";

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

const handleTabChange = (tab) => {
  activeTab.value = tab;
  fetchNotifications();
};

async function fetchNotifications() {
  try {
    notifications.value = [];
    const response = await Fetcher.notification.getByToUsername(
      authDataStore?.user?.username,
      activeTab.value === "All" ? null : activeTab.value
    );
    if (!response.ok) {
      throw new Error("Failed to fetch notifications");
    }
    const notificationRaw = await response.json();

    for (const n of notificationRaw) {
      const response = await Fetcher.user.getByUsername(n.fromUsername);
      if (!response.ok) {
        throw new Error("Failed to fetch user");
      }
      const users = await response.json();
      notifications.value.push({
        ...n,
        avatar: users[0].avatar,
      });
    }
  } catch (error) {
    console.error("Error fetching notifications:", error);
  }
}

async function acceptFollowRequest(notification) {
  try { 
    const currentUserResponse = await Fetcher.user.getByUsername(authDataStore?.user?.username);
    if (!currentUserResponse.ok) {
      throw new Error("Failed to fetch current user");
  }
  const currentUser = (await currentUserResponse.json())[0];

  const targetUserResponse = await Fetcher.user.getByUsername(notification.fromUsername);
  if (!targetUserResponse.ok) {
    throw new Error("Failed to fetch target user");
  }
  const targetUser = (await targetUserResponse.json())[0];

  await Fetcher.user.patch(currentUser.id, {
    followers: [...currentUser.followers, targetUser.id],
    pendingFollowers: currentUser.pendingFollowers.filter(
      (follower) => follower !== targetUser.id
    ),
  });

  await Fetcher.user.patch(targetUser.id, {
    following: [...targetUser.following, currentUser.id],
  });

  await Fetcher.notification.post({
    type: NOTIFICATION_TYPES.FollowAccept,
    fromUsername: currentUser.username,
    toUsername: targetUser.username,
    createdAt: new Date().toISOString(),
    isRead: false,
  });

  await Fetcher.notification.delete(notification.id);
  props.onClose();
  } catch (error) {
    console.error("Error accepting follow request:", error);
  }
}

async function declineFollowRequest(notification) {
  try {
    const currentUserResponse = await Fetcher.user.getByUsername(
      authDataStore?.user?.username
    );
    if (!currentUserResponse.ok) {
    throw new Error("Failed to fetch current user");
  }
  const currentUser = (await currentUserResponse.json())[0];

  const targetUserResponse = await Fetcher.user.getByUsername(notification.fromUsername);
  if (!targetUserResponse.ok) {
    throw new Error("Failed to fetch target user");
  }
  const targetUser = (await targetUserResponse.json())[0];

  await Fetcher.user.patch(currentUser.id, {
    pendingFollowers: currentUser.pendingFollowers.filter(
      (follower) => follower !== targetUser.id
    ),  
  });

  await Fetcher.notification.post({
    type: NOTIFICATION_TYPES.FollowDecline,
    fromUsername: currentUser.username,
    toUsername: targetUser.username,
    createdAt: new Date().toISOString(),
    isRead: false,
  });

  await Fetcher.notification.delete(notification.id);
  props.onClose();
  } catch (error) {
    console.error("Error declining follow request:", error);
  }
}

watch(
  props,
  (newVal) => {
    if (newVal.isOpen) {
      fetchNotifications();
    }
  },
  { deep: true }
);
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
        >
          <NotificationCard
            :notification="n"
            :onAccept="acceptFollowRequest"
            :onDecline="declineFollowRequest"
          />
        </div>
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
