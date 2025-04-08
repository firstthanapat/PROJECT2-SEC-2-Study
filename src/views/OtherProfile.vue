<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRoute } from 'vue-router';
import { Fetcher } from "@/libs";
import Profile from '@/components/profile/Profile.vue';
import { useAuthDataStore } from '@/stores';
import BackPage from '@/components/BackPage.vue';

const route = useRoute();
const authStore = useAuthDataStore();
const user = ref(null);
const isLoading = ref(true);
const error = ref(null);
const showLoginMessage = ref(false);

// Computed property to check if current user is following the profile
const isFollowing = computed(() => {
  if (!authStore.user || !user.value) return false;
  return user.value.followers.includes(authStore.user.id);
});

onMounted(async () => {
  try {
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

const handleFollow = async () => {
  if (!authStore.user) {
    showLoginMessage.value = true;
    setTimeout(() => {
      showLoginMessage.value = false;
    }, 3000);
    return;
  }
  
  try {
    // Get current user data
    const currentUserResponse = await Fetcher.user.get(authStore.user.id);
    if (!currentUserResponse.ok) {
      console.error('Failed to fetch current user:', await currentUserResponse.text());
      throw new Error('Failed to fetch current user');
    }
    const currentUser = await currentUserResponse.json();
    
    // Get profile user data
    const profileUserResponse = await Fetcher.user.get(user.value.id);
    if (!profileUserResponse.ok) {
      console.error('Failed to fetch profile user:', await profileUserResponse.text());
      throw new Error('Failed to fetch profile user');
    }
    const profileUser = await profileUserResponse.json();
    
    if (isFollowing.value) {
      // Unfollow
      currentUser.following = currentUser.following.filter(id => id !== profileUser.id);
      profileUser.followers = profileUser.followers.filter(id => id !== currentUser.id);
    } else {
      // Follow
      if (profileUser.isPrivate) {
        // For private profiles, add to pending followers
        if (!profileUser.pendingFollowers) {
          profileUser.pendingFollowers = [];
        }
        if (!profileUser.pendingFollowers.includes(currentUser.id)) {
          profileUser.pendingFollowers.push(currentUser.id);
          console.log('Creating follow request notification...');
          try {
            await Fetcher.notification.create('follow-request', currentUser.id, profileUser.id);
            console.log('Follow request notification created successfully');
          } catch (notifError) {
            console.error('Failed to create follow request notification:', notifError);
          }
        }
      } else {
        // For public profiles, follow directly
        if (!currentUser.following.includes(profileUser.id)) {
          currentUser.following.push(profileUser.id);
          console.log('Creating follow notification...');
          try {
            await Fetcher.notification.create('followed', currentUser.id, profileUser.id);
            console.log('Follow notification created successfully');
          } catch (notifError) {
            console.error('Failed to create follow notification:', notifError);
          }
        }
        if (!profileUser.followers.includes(currentUser.id)) {
          profileUser.followers.push(currentUser.id);
        }
      }
    }
    
    // Save changes
    const updateCurrentUserResponse = await Fetcher.user.patch(currentUser.id, currentUser);
    if (!updateCurrentUserResponse.ok) {
      console.error('Failed to update current user:', await updateCurrentUserResponse.text());
      throw new Error('Failed to update current user');
    }
    
    const updateProfileUserResponse = await Fetcher.user.patch(profileUser.id, profileUser);
    if (!updateProfileUserResponse.ok) {
      console.error('Failed to update profile user:', await updateProfileUserResponse.text());
      throw new Error('Failed to update profile user');
    }

    // Update local user data
    user.value = profileUser;
  } catch (error) {
    console.error('Error following/unfollowing user:', error);
  }
};

</script>

<template>
  <div>
    <BackPage />
    <div v-if="isLoading" class="flex justify-center items-center h-screen">
      <div class="text-2xl font-bold">Loading...</div>
    </div>
    <div v-else-if="error" class="text-center py-8">
      <div class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
        {{ error }}
      </div>
    </div>
    <div v-else>
      <Profile
        :user="user"
        :isOwner="false"
        :isFollowing="isFollowing"
        @follow="handleFollow"
      />
      <div
        v-if="showLoginMessage"
        class="fixed bottom-4 right-4 bg-red-500 text-white px-6 py-3 rounded-lg shadow-lg"
      >
        Please login to follow users
      </div>
    </div>
  </div>
</template>

<style scoped>
  
</style>