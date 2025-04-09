<script setup>
import { ref, onMounted, computed, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { Fetcher } from "@/libs";
import Profile from '@/components/profile/Profile.vue';
import { useAuthDataStore } from '@/stores';
import BackPage from '@/components/shared/BackPage.vue';
import { addReport } from '@/libs/Fetch';
import { FOLLOW_ACTION_TYPES, NOTIFICATION_TYPES } from '@/constants';

const route = useRoute();
const router = useRouter();
const authStore = useAuthDataStore();
const user = ref(null);
const isLoading = ref(true);
const error = ref(null);
const showLoginMessage = ref(false);

const isFollowing = computed(() => {
  if (!authStore.user || !user.value) return false;
  return user.value.followers.includes(authStore.user.id);
});

const followType = computed(() => {
  if (isFollowing.value) {
    return FOLLOW_ACTION_TYPES.Unfollow;
  }
  if (user.value?.isPrivate && !user.value?.pendingFollowers?.includes(authStore.user?.id)) {
    return FOLLOW_ACTION_TYPES.FollowRequest;
  }
  if (user.value?.isPrivate && user.value?.pendingFollowers?.includes(authStore.user?.id)) {
    return FOLLOW_ACTION_TYPES.UnfollowRequest;
  }
  return FOLLOW_ACTION_TYPES.Follow;
});

onMounted(async () => {
  try {
    if (route.params.id === authStore.user.id) {
      router.replace({ name: 'my-profile' });
    }
    const userId = route.params.id;
    const response = await Fetcher.user.get(userId);
    if (!response.ok) throw new Error('Failed to fetch user');
    user.value = await response.json();
  } catch (err) {
    error.value = 'Failed to load user profile';
    console.error(err);
  } finally {
    isLoading.value = false;
  }
});

watch(route, async (newValue) => {
  if (newValue.params.id === authStore.user.id) {
    router.replace({ name: 'my-profile' });
  }
  const userId = newValue.params.id;
  const response = await Fetcher.user.get(userId);
  if (!response.ok) throw new Error('Failed to fetch user');
  user.value = await response.json();
}, { deep: true });

const handleFollow = async () => {
  if (!authStore.user) {
    showLoginMessage.value = true;
    setTimeout(() => {
      showLoginMessage.value = false;
    }, 3000);
    return;
  }

  if (authStore.user.id === user.value.id) {
    error.value = 'You cannot follow yourself';
    setTimeout(() => {
      error.value = null;
    }, 3000);
    return;
  }
  
  try {
    const currentUserResponse = await Fetcher.user.get(authStore.user.id);
    if (!currentUserResponse.ok) {
      throw new Error('Failed to fetch current user');
    }
    const currentUser = await currentUserResponse.json();
    
    const profileUserResponse = await Fetcher.user.get(user.value.id);
    if (!profileUserResponse.ok) {
      throw new Error('Failed to fetch profile user');
    }
    const profileUser = await profileUserResponse.json();
    
    if (followType.value === FOLLOW_ACTION_TYPES.Follow) {
      currentUser.following.push(profileUser.id);
      profileUser.followers.push(currentUser.id);

      await Fetcher.notification.post({
        type: NOTIFICATION_TYPES.Followed,
        fromUsername: currentUser.username,
        toUsername: profileUser.username,
        createdAt: new Date().toISOString(),
        isRead: false,
        postId: null,
        commentId: null
      });

    } else if (followType.value === FOLLOW_ACTION_TYPES.Unfollow) {
      currentUser.following = currentUser.following.filter(id => id !== profileUser.id);
      profileUser.followers = profileUser.followers.filter(id => id !== currentUser.id);
    } else if (followType.value === FOLLOW_ACTION_TYPES.FollowRequest) {
      if (!profileUser.pendingFollowers) {
        profileUser.pendingFollowers = [];
      }
      profileUser.pendingFollowers.push(currentUser.id);

      await Fetcher.notification.post({
        type: NOTIFICATION_TYPES.FollowRequest,
        fromUsername: currentUser.username,
        toUsername: profileUser.username,
        createdAt: new Date().toISOString(),
        requestBy: currentUser.id,
        isRead: false,
        postId: null,
        commentId: null
      });
    } else if (followType.value === FOLLOW_ACTION_TYPES.UnfollowRequest) {
      if (!profileUser.pendingFollowers) {
        profileUser.pendingFollowers = [];
      }
      profileUser.pendingFollowers = profileUser.pendingFollowers.filter(id => id !== currentUser.id);

      const response = await Fetcher.notification.getByFromUsername(currentUser.username, NOTIFICATION_TYPES.FollowRequest);
      if (!response.ok) {
        throw new Error('Failed to fetch notification');
      }
      const notification = await response.json();
      await Fetcher.notification.delete(notification[0].id);
    }
    
    const updateCurrentUserResponse = await Fetcher.user.patch(currentUser.id, { following: currentUser.following });
    if (!updateCurrentUserResponse.ok) {
      throw new Error('Failed to update current user');
    }
    
    const updateProfileUserResponse = await Fetcher.user.patch(profileUser.id, { followers: profileUser.followers, pendingFollowers: profileUser.pendingFollowers });
    if (!updateProfileUserResponse.ok) {
      throw new Error('Failed to update profile user');
    }
    
    user.value = profileUser;
    authStore.setUser(currentUser);
  } catch (err) {
    console.error('Error updating follow status:', err);
    error.value = err.message || 'Failed to update follow status';
  }
};

const handleReport = async (reportData) => {
  if (!authStore.user) {
    showLoginMessage.value = true;
    setTimeout(() => {
      showLoginMessage.value = false;
    }, 3000);
    return;
  }

  try {
    await addReport(`${import.meta.env.VITE_API_URL}/reports`, reportData);
    // Show success message
    const successMessage = ref('Report submitted successfully');
    setTimeout(() => {
      successMessage.value = null;
    }, 3000);
  } catch (err) {
    console.error('Error submitting report:', err);
    error.value = 'Failed to submit report';
    setTimeout(() => {
      error.value = null;
    }, 3000);
  }
};
</script>

<template>
  <div class="container mx-auto px-4 py-8">
    <div class="flex items-center gap-2">
      <BackPage class="hidden md:block" />
    </div>
  </div>
  <div>
    <!-- Login Message -->
    <div v-if="showLoginMessage" class="fixed top-4 right-4 bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded z-50">
      Please login to follow users
    </div>

    <!-- Loading State -->
    <div v-if="isLoading" class="flex justify-center items-center h-screen">
      <div class="text-2xl font-bold">
        Loading...
      </div>
    </div>

    <!-- Error State -->
    <div v-else-if="error" class="fixed top-4 right-4 bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded z-50">
      {{ error }}
    </div>

    <!-- Success Message -->
    <div v-if="successMessage" class="fixed top-4 right-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded z-50">
      {{ successMessage }}
    </div>

    <!-- Profile Content -->
    <Profile 
      v-else-if="user" 
      :user="user" 
      :isOwner="false"
      :isFollowing="isFollowing"
      :onFollow="handleFollow"
      :onReport="handleReport"
      :followType="followType"
    />

    <!-- Not Found State -->
    <div v-else class="flex justify-center items-center h-screen">
      <div class="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded">
        User not found
      </div>
    </div>
  </div>
</template>

<style scoped>
  
</style>