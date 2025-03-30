<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import Profile from '@/components/profile/Profile.vue';
import { useAuthDataStore } from '@/stores';
import EditProfileDialog from '@/components/profile/EditProfileDialog.vue';
import { Fetcher } from '@/libs';

const authDataStore = useAuthDataStore();
const router = useRouter();
const user = ref(authDataStore.user);

onMounted(async () => {
  if (!user.value) {
    router.push('/');
  }

  Fetcher.user.get(user.value.id).then(async (res) => {
    const data = await res.json();
    user.value = data;
  }).catch((err) => {
    console.log(err);
  });
  
});

const isEditProfileDialogOpen = ref(false);

</script>

<template>
  <div>
    <EditProfileDialog :isOpen="isEditProfileDialogOpen" />
    <Profile :user="user" :isOwner="true" :onEditProfile="() => isEditProfileDialogOpen = true" v-if="user" />
    <div v-else>
      <div class="flex justify-center items-center h-screen">
        <div class="text-2xl font-bold">
          Loading...
        </div>
      </div>
    </div>
  </div>
</template>

