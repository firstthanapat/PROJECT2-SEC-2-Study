<script setup>
import { ref } from "vue";
const props = defineProps({
  isOpen: {
    type: Boolean,
    required: true,
  },
  onClose: {
    type: Function,
    required: true,
  },
  initialUser: {
    type: Object,
    required: true,
  },
  onEditProfile: {
    type: Function,
    required: true,
  },
});

const user = ref(props.initialUser);

const onClickOutside = (e) => {
  if (e.target.id === "edit-profile-modal") {
    props.onClose();
  }
};
</script>

<template>
  <dialog
    :open="isOpen"
    class="modal modal-bottom sm:modal-middle bg-white/30 backdrop-invert backdrop-opacity-10"
    id="edit-profile-modal"
    @click="onClickOutside"
  >
    <div class="modal-box">
      <form
        @submit.prevent="
          props.onEditProfile({
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
            bio: user.bio,
          })
        "
      >
        <h1>Edit Profile</h1>
        <div class="flex gap-4 mt-4">
          <div class="form-control w-full">
            <label class="label">
              <span class="label-text">ชื่อ</span>
            </label>
            <input
              type="text"
              placeholder="Enter first name"
              class="input input-bordered w-full"
              v-model="user.firstName"
            />
          </div>

          <div class="form-control w-full">
            <label class="label">
              <span class="label-text">นามสกุล</span>
            </label>
            <input
              type="text"
              placeholder="Enter last name"
              class="input input-bordered w-full"
              v-model="user.lastName"
            />
          </div>
        </div>

        <div class="form-control w-full mt-4">
          <label class="label">
            <span class="label-text">ข้อมูลสั้นๆ</span>
          </label>
          <textarea
            placeholder="Tell us about yourself"
            class="textarea textarea-bordered w-full h-24"
            v-model="user.bio"
          ></textarea>
        </div>
        <div class="mt-4 flex justify-end">
          <button type="submit" class="btn btn-primary">Save</button>
        </div>
      </form>
    </div>
  </dialog>
</template>
