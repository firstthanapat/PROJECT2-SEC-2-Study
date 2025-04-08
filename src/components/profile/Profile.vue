<script setup>
import {
  PhCalendarDots,
  PhPencilLine,
  PhLock,
  PhLockOpen,
  PhHeart,
  PhWarning
} from "@phosphor-icons/vue";
import Avatar from "@/components/shared/Avatar.vue";
import { ref, computed } from "vue";
import FollowModal from './FollowModal.vue';
import ReportProfileModal from './ReportProfileModal.vue';

const currentTab = ref("posts");
const showReportModal = ref(false);

const props = defineProps({
  user: {
    type: Object,
    required: true,
  },
  isOwner: {
    type: Boolean,
    required: true,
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
  },
  onReport: {
    type: Function,
    required: false
  }
});

const isFollowModalOpen = ref(false);
const followModalType = ref('followers');

const followButtonText = computed(() => {
  if (props.isFollowing) {
    return 'Unfollow';
  }
  if (props.user.isPrivate && props.user.pendingFollowers?.includes(props.user.id)) {
    return 'Requested';
  }
  return 'Follow';
});

const openFollowModal = (type) => {
  followModalType.value = type;
  isFollowModalOpen.value = true;
};

const emit = defineEmits(['follow']);

const handleFollow = () => {
  emit('follow');
};

const handleReport = (reportData) => {
  if (props.onReport) {
    props.onReport(reportData);
  }
  showReportModal.value = false;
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
              <p class="text-sm text-gray-500 cursor-pointer hover:text-primary" @click="openFollowModal('followers')">
                {{ props.user.followers?.length || 0 }} followers
              </p>
              <p class="text-sm text-gray-500 cursor-pointer hover:text-primary" @click="openFollowModal('following')">
                {{ props.user.following?.length || 0 }} following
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
            @click="handleFollow"
            :class="{
              'btn-primary': followButtonText === 'Follow',
              'btn-error': followButtonText === 'Unfollow',
              'btn-warning': followButtonText === 'Requested'
            }"
          >
            <PhHeart class="w-4 h-4" />
            {{ followButtonText }}
          </button>
          <button 
            class="btn btn-sm btn-outline btn-error"
            @click="showReportModal = true"
          >
            <PhWarning class="w-4 h-4" />
            Report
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
      :is-open="isFollowModalOpen"  
      :on-close="() => isFollowModalOpen = false"
      :user="props.user"
      :type="followModalType"
    />

    <!-- Report Modal -->
    <ReportProfileModal
      v-if="showReportModal"
      :is-open="showReportModal"
      :on-close="() => showReportModal = false"
      :user="user"
      @submit="handleReport"
    />
  </div>
</template>
