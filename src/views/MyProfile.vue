<script setup>
import { ref, onMounted, onBeforeMount } from "vue";
import { useRouter } from "vue-router";
import Profile from "@/components/profile/Profile.vue";
import { useAuthDataStore } from "@/stores";
import EditProfileModal from "@/components/profile/EditProfileModal.vue";
import { Fetcher } from "@/libs";
import BackPage from "@/components/shared/BackPage.vue";
import SelectAvatarModal from "@/components/profile/SelectAvatarModal.vue";
const authDataStore = useAuthDataStore();
const router = useRouter();
const user = ref(null);
const isEditProfileModalOpen = ref(false);
const isSelectAvatarModalOpen = ref(false);
onBeforeMount(() => {
  if (!authDataStore.user) {
    router.push("/");
  }
});

onMounted(async () => {
  const userId = authDataStore.user?.id;
  if (!userId) {
    router.push("/");
  }

  Fetcher.user
    .get(userId)
    .then(async (res) => {
      const data = await res.json();
      user.value = data;
    })
    .catch((err) => {
      console.log(err);
    });
});

const onEditProfile = (user) => {
  Fetcher.user
    .patch(user.id, user)
    .then(async (res) => {
      const data = await res.json();
      user.value = data;
    })
    .catch((err) => {
      console.log(err);
    });

  isEditProfileModalOpen.value = false;
};

const onSelectAvatar = (avatar) => {
  console.log(avatar);
};
</script>

<template>
  <div class="container mx-auto px-4 py-8">
    <div class="flex items-center gap-2">
      <BackPage class="hidden md:block" />
    </div>
  </div>
  <div v-if="user">
    <Teleport to="body">
      <EditProfileModal
        :isOpen="isEditProfileModalOpen"
        :onClose="() => (isEditProfileModalOpen = false)"
        :initialUser="user"
        :onEditProfile="onEditProfile"
      />
      <SelectAvatarModal
        :isOpen="isSelectAvatarModalOpen"
        :onClose="() => (isSelectAvatarModalOpen = false)"
        :onSelectAvatar="onSelectAvatar"
      />
    </Teleport>
    <Profile
      :user="user"
      :isOwner="true"
      :onEditProfile="() => (isEditProfileModalOpen = true)"
    />
  </div>
  <div v-else>
    <div class="flex justify-center items-center h-screen">
      <div class="text-2xl font-bold">Loading...</div>
    </div>
  </div>
</template>
