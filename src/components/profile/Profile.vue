<script setup>
import {
  PhCalendarDots,
  PhPencilLine,
  PhLock,
  PhLockOpen,
  PhHeart,
} from "@phosphor-icons/vue";
import Avatar from "@/components/shared/Avatar.vue";
import { ref, computed } from "vue";
import { useRouter } from 'vue-router';
import FollowModal from './FollowModal.vue';

const currentTab = ref("posts");

const props = defineProps({
  user: {
    type: Object,
    required: true,
  },
  isOwner: {
    type: Boolean,
    required: true,
  },
  editProfile: {
    type: Function,
    required: false,
  },
  onEditProfile: {
    type: Function,
    required: true,
  },
  isFollowing: {
    type: Boolean,
    required: false,
    default: false
  },
  onFollow: {
    type: Function,
    required: false
  }
});

const router = useRouter();
const isConnectionsModalOpen = ref(false);
const connectionsModalType = ref('followers');

// Computed property for follow button text
const followButtonText = computed(() => {
  if (props.isFollowing) {
    return 'Unfollow';
  }
  if (props.user.isPrivate && props.user.pendingFollowers?.includes(authStore.user?.id)) {
    return 'Requested';
  }
  return 'Follow';
});

// Open connections modal
const openConnectionsModal = (type) => {
  connectionsModalType.value = type;
  isConnectionsModalOpen.value = true;
};
</script>

<template>
  <div class="flex flex-col gap-4 lg:items-center">
    <!-- Profile Header -->
    <div class="flex flex-col lg:flex-row gap-8">
      <!-- Avatar -->
      <Avatar :avatar="props.user.avatar" class="w-24 lg:w-32" />

      <!-- Profile Info -->
      <div class="flex gap-4">
        <!-- Name and Bio -->
        <div>
          <h1 class="text-2xl font-bold">
            {{ props.user.firstName }} {{ props.user.lastName }}
          </h1>
          <p class="text-sm text-gray-500">{{ `@${props.user.username}` }}</p>
          <p class="text-sm text-gray-500">{{ props.user.bio }}</p>
          <div class="mt-4">
            <div class="flex items-center gap-2">
              <PhCalendarDots class="w-4 h-4 text-gray-500" />
              <p class="text-sm text-gray-500">
                {{
                  `Joined ${new Date(props.user.createdAt).toLocaleString(
                    "en-US",
                    {
                      month: "long",
                      year: "numeric",
                    }
                  )}`
                }}
              </p>
            </div>
            <div class="flex items-center gap-2">
              <p class="text-sm text-gray-500 cursor-pointer hover:text-primary" @click="openConnectionsModal('followers')">
                {{ props.user.followers.length }} followers
              </p>
              <p class="text-sm text-gray-500 cursor-pointer hover:text-primary" @click="openConnectionsModal('following')">
                {{ props.user.following.length }} following
              </p>
            </div>
          </div>
        </div>

        <!-- Edit Profile -->
        <div class="ml-auto flex gap-2" v-if="props.isOwner">
          <button class="btn btn-sm btn-outline" v-if="!props.user.isPrivate">
            <PhLock class="w-4 h-4 text-gray-500" />
            Make Private
          </button>
          <button class="btn btn-sm btn-outline" v-else>
            <PhLockOpen class="w-4 h-4 text-gray-500" />
            Make Public
          </button>
          <button class="btn btn-sm btn-outline" @click="props.onEditProfile">
            <PhPencilLine class="w-4 h-4 text-gray-500" />
            Edit Profile
          </button>
        </div>
        <div class="ml-auto flex gap-2" v-else>
          <button 
            class="btn btn-sm btn-outline" 
            @click="props.onFollow"
            :class="{
              'btn-primary': followButtonText === 'Follow',
              'btn-error': followButtonText === 'Unfollow',
              'btn-warning': followButtonText === 'Requested'
            }"
          >
            <PhHeart class="w-4 h-4" />
            {{ followButtonText }}
          </button>
        </div>
      </div>
    </div>

    <!-- Tabs -->
    <div v-if="!props.user.isPrivate || props.isOwner">
      <div class="tabs tabs-bordered">
        <a
          class="tab"
          :class="{ 'tab-active': currentTab === 'posts' }"
          @click="currentTab = 'posts'"
          >Posts</a
        >
        <a
          class="tab"
          :class="{ 'tab-active': currentTab === 'saved' }"
          @click="currentTab = 'saved'"
          >Saved</a
        >
        <a
          class="tab"
          :class="{ 'tab-active': currentTab === 'liked' }"
          @click="currentTab = 'liked'"
          >Liked</a
        >
      </div>
    </div>
    <div v-else>
        <div class="flex flex-col items-center text-gray-500">
            <PhLock class="w-10 h-10 text-gray-500" />
            This profile is private
        </div>
    </div>

    <!-- Connections Modal -->
    <FollowModal
      :is-open="isConnectionsModalOpen"
      :on-close="() => isConnectionsModalOpen = false"
      :user="props.user"
      :type="connectionsModalType"
    />
  </div>
</template>
