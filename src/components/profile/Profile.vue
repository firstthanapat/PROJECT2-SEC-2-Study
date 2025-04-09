<script setup>
import {
  PhCalendarDots,
  PhPencilLine,
  PhLock,
  PhHeart,
  PhWarning,
} from "@phosphor-icons/vue";
import Avatar from "@/components/shared/Avatar.vue";
import { ref, onMounted } from "vue";
import FollowModal from "./FollowModal.vue";
import ReportProfileModal from "./ReportProfileModal.vue";
import { FOLLOW_ACTION_TYPES } from "@/constants";
import { useAuthDataStore } from "@/stores";
import Setting from "@/components/layout/Setting.vue";
import PostList from "@/components/shared/post/PostList.vue";
import { Fetcher } from "@/libs";
const currentTab = ref("posts");
const showReportModal = ref(false);
const authDataStore = useAuthDataStore();

const posts = ref([]);
const liked = ref([]);

const props = defineProps({
  user: {
    type: Object,
    required: true,
  },
  isOwner: {
    type: Boolean,
    required: true,
  },
  isAdmin: {
    type: Boolean,
    required: false,
    default: false
  },
  onEditProfile: {
    type: Function,
    required: true,
  },
  onReport: {
    type: Function,
    required: false
  },
  followType: {
    type: String,
    required: false,
    default: FOLLOW_ACTION_TYPES.Follow,
    validator: (value) =>
      [
        FOLLOW_ACTION_TYPES.Follow,
        FOLLOW_ACTION_TYPES.Unfollow,
        FOLLOW_ACTION_TYPES.Requested,
      ].includes(value),
  },
  isFollowing: {
    type: Boolean,
    required: false,
    default: false,
  },
  onFollow: {
    type: Function,
    required: false,
  },
});

const isFollowModalOpen = ref(false);
const followModalType = ref("followers");

const openFollowModal = (type) => {
  if (!props.isOwner && !props.isAdmin && props.user.isPrivate && !props.user.followers.includes(authDataStore?.user?.id)) return;
  followModalType.value = type;
  isFollowModalOpen.value = true;
};

const handleReport = (reportData) => {
  if (props.onReport) {
    props.onReport(reportData);
  }
  showReportModal.value = false;
};

const fetchPosts = async () => {
  if (!props.isOwner && !props.isAdmin && props.user?.isPrivate && !props.user.followers.includes(authDataStore?.user?.id)) {
    posts.value = [];
    return;
  }
  const response = await Fetcher.post.getByUserId(props.user?.id);
  const data = await response.json();
  posts.value = data;
}

const fetchLiked = async () => {
  if (!props.isOwner && !props.isAdmin && props.user?.isPrivate && !props.user.followers.includes(authDataStore?.user?.id)) {
    liked.value = [];
    return;
  }
  const response = await Fetcher.post.get();
  const data = await response.json();
  liked.value = data.filter(post => post.likedBy.includes(props.user?.id));
}

onMounted(() => {
  fetchPosts();
  fetchLiked();
})
</script>

<template>
  <div
    class="flex flex-col gap-4 px-4 lg:items-center md:py-6 md:px-14 lg:p-0"
    v-if="props.user"
  >
    <!-- Profile Header -->
    <div class="flex flex-col lg:flex-row gap-8">
      <!-- Avatar -->
      <Avatar :avatar="props.user?.avatar" class="w-24 lg:w-32" />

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
              <p
                class="text-sm text-gray-500 cursor-pointer hover:text-primary"
                @click="openFollowModal('followers')"
              >
                {{ props.user.followers.length }} followers
              </p>
              <p
                class="text-sm text-gray-500 cursor-pointer hover:text-primary"
                @click="openFollowModal('following')"
              >
                {{ props.user.following.length }} following
              </p>
            </div>
          </div>
        </div>

        <!-- Edit Profile -->
        <div class="ml-auto flex gap-2" v-if="props.isOwner">
          <div class="block md:hidden">
            <Setting />
          </div>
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
              'btn-primary': props.followType === FOLLOW_ACTION_TYPES.Follow,
              'btn-error': props.followType === FOLLOW_ACTION_TYPES.Unfollow,
              'btn-warning':
                props.followType === FOLLOW_ACTION_TYPES.FollowRequest,
              'btn-warning':
                props.followType === FOLLOW_ACTION_TYPES.UnfollowRequest,
            }"
          >
            <PhHeart class="w-4 h-4" />
            {{
              followType === FOLLOW_ACTION_TYPES.FollowRequest
                ? "Request"
                : followType === FOLLOW_ACTION_TYPES.UnfollowRequest
                ? "Unfollow Request"
                : followType === FOLLOW_ACTION_TYPES.Follow
                ? "Follow"
                : "Unfollow"
            }}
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

    <!-- Private Profile Message -->
    <div v-if="!props.isOwner && !props.isAdmin && props.user.isPrivate && !props.user.followers.includes(authDataStore?.user?.id)" 
         class="flex flex-col items-center justify-center py-8">
      <PhLock class="w-12 h-12 mb-4 text-gray-400" />
      <h3 class="text-xl font-semibold mb-2">This profile is private</h3>
      <p class="text-gray-500 text-center">Follow this user to see their posts</p>
    </div>

    <!-- Tabs and Posts (Only show if not private or is follower) -->
    <template v-else>
      <!-- Tabs -->
      <div class="tabs tabs-bordered">
        <a
          class="tab"
          :class="{ 'tab-active': currentTab === 'posts' }"
          @click="currentTab = 'posts'"
          >Posts</a
        >
        <a
          class="tab"
          :class="{ 'tab-active': currentTab === 'liked' }"
          @click="currentTab = 'liked'"
          >Liked</a
        >
      </div>

      <!-- Posts -->
      <div v-if="currentTab === 'posts'" class="flex justify-center">
        <PostList :posts="posts" :hideInput="true" :fetchPosts="fetchPosts" />
      </div>

      <!-- Liked -->
      <div v-if="currentTab === 'liked'">
        <PostList :posts="liked" :hideInput="true" :fetchPosts="fetchLiked" />
      </div>
    </template>

    <!-- Connections Modal -->
    <FollowModal
      :is-open="isFollowModalOpen"
      :on-close="() => (isFollowModalOpen = false)"
      :user="props.user"
      :type="followModalType"
    />

    <!-- Report Modal -->
    <ReportProfileModal
      v-if="showReportModal"
      :is-open="showReportModal"
      :on-close="() => (showReportModal = false)"
      :user="user"
      @submit="handleReport"
    />
  </div>
</template>
