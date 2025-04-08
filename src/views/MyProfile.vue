<script setup>
import { ref, onMounted, onBeforeMount } from "vue";
import { useRouter } from "vue-router";
import Profile from "@/components/profile/Profile.vue";
import { useAuthDataStore } from "@/stores";
import EditProfileDialog from "@/components/profile/EditProfileDialog.vue";
import { Fetcher } from "@/libs";

const authDataStore = useAuthDataStore();
const router = useRouter();
const user = ref(null);
const isEditProfileDialogOpen = ref(false);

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
};
</script>

<template>
  <div v-if="user">
    <EditProfileDialog
      :isOpen="isEditProfileDialogOpen"
      :onClose="() => (isEditProfileDialogOpen = false)"
      :initialUser="user"
      :onEditProfile="onEditProfile"
    />
    <Profile
      :user="user"
      :isOwner="true"
      :onEditProfile="() => (isEditProfileDialogOpen = true)"
    />
  </div>
  <div v-else>
    <div class="flex justify-center items-center h-screen">
      <div class="text-2xl font-bold">Loading...</div>
    </div>
  </div>
</template>
