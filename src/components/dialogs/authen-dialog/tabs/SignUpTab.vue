<script setup>
import { Fetcher } from "@/libs";
import { ref } from "vue";

const currentStep = ref(1);
const data = ref({
  firstName: "",
  lastName: "",
  username: "",
  password: "",
  bio: "",
});

const nextStep = () => {
  currentStep.value++;
};

const prevStep = () => {
  if (currentStep.value > 1) {
    currentStep.value--;
  }
};

const signUp = async (e) => {
  e.preventDefault();

  await Fetcher.user.post(data.value);
};

</script>

<template>
  <div class="flex items-center justify-center">
    <div class="card w-96 mx-auto">
      <div class="card-body">
        <form>
          <ul class="steps w-full mb-6">
            <li class="step" :class="{ 'step-primary': currentStep >= 1 }">
              Personal Info
            </li>
            <li class="step" :class="{ 'step-primary': currentStep >= 2 }">
              Account
            </li>
            <li class="step" :class="{ 'step-primary': currentStep >= 3 }">
              Bio
            </li>
            <li class="step" :class="{ 'step-primary': currentStep >= 4 }">
              Complete
            </li>
          </ul>

          <div v-if="currentStep === 1" class="space-y-4">
            <div class="form-control w-full">
              <label class="label">
                <span class="label-text">ชื่อ</span>
              </label>
              <input
                type="text"
                placeholder="Enter first name"
                class="input input-bordered w-full"
                v-model="data.firstName"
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
                v-model="data.lastName"
              />
            </div>
          </div>

          <div v-if="currentStep === 2" class="space-y-4">
            <div class="form-control w-full">
              <label class="label">
                <span class="label-text">ชื่อผู้ใช้งาน</span>
              </label>
              <input
                type="text"
                placeholder="Enter username"
                class="input input-bordered w-full"
                v-model="data.username"
              />
            </div>
            <div class="form-control w-full">
              <label class="label">
                <span class="label-text">รหัสผ่าน</span>
              </label>
              <input
                type="password"
                placeholder="Enter password"
                class="input input-bordered w-full"
                v-model="data.password"
              />
            </div>
          </div>

          <div v-if="currentStep === 3" class="space-y-4">
            <div class="form-control w-full">
              <label class="label">
                <span class="label-text">ข้อมูลสั้นๆ</span>
              </label>
              <textarea
                placeholder="Tell us about yourself"
                class="textarea textarea-bordered w-full h-24"
                v-model="data.bio"
              ></textarea>
            </div>
          </div>
          <div v-if="currentStep === 4" class="space-y-4">
            <div class="form-control w-full">
              <h2 class="text-xl font-bold mb-4">สรุปข้อมูล</h2>

              <div class="bg-base-200 p-4 rounded-lg space-y-2">
                <div class="flex justify-between">
                  <span class="font-semibold">First Name:</span>
                  <span>{{ data.firstName }}</span>
                </div>

                <div class="flex justify-between">
                  <span class="font-semibold">Last Name:</span>
                  <span>{{ data.lastName }}</span>
                </div>

                <div class="flex justify-between">
                  <span class="font-semibold">Username:</span>
                  <span>{{ data.username }}</span>
                </div>

                <div class="flex justify-between">
                  <span class="font-semibold">Bio:</span>
                  <span>{{ data.bio }}</span>
                </div>
              </div>
            </div>
          </div>
          <div v-if="currentStep !== 4">
            <button
              class="btn btn-primary w-full mt-6"
              @click="nextStep"
              type="button"
            >
              Next Step
            </button>
            <button
              class="btn btn-secondary w-full mt-6"
              @click="prevStep"
              type="button"
            >
              Previous Step
            </button>
          </div>
          <div v-else>
            <button class="btn btn-primary w-full mt-6" type="submit" @click="signUp">
              Sign Up
            </button>
            <button
              class="btn btn-secondary w-full mt-6"
              @click="prevStep"
              type="button"
            >
              Previous Step
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
