<script setup>
import { PhArrowRight } from '@phosphor-icons/vue'
</script>

<template>
  <div class="hero min-h-screen bg-base-200">
    <div class="hero-content text-center">
      <div class="max-w-md">
        <h1 class="text-5xl font-bold">Testing Libraries</h1>
        <p class="py-6">This is a demo page showing usage of Phosphor Icons, Tailwind CSS and DaisyUI components</p>
        
        <!-- DaisyUI Components -->
        <div class="space-y-4">
          <div class="card w-96 bg-base-100 shadow-xl">
            <div class="card-body">
              <h2 class="card-title">DaisyUI Card</h2>
              <p>Testing DaisyUI components styling</p>
            </div>
          </div>

          <div class="flex gap-2 justify-center">
            <button class="btn btn-primary">
              Button
              <PhArrowRight :size="20" color="hotpink" weight="fill" />
            </button>
            <button class="btn btn-secondary">Secondary</button>
          </div>

          <progress class="progress progress-primary w-56" value="70" max="100"></progress>
        </div>

      </div>
    </div>
  </div>
  <main>
    <ul class="steps">
      <li class="step step-primary">Hello</li>
      <li class="step step-primary">World</li>
      <li class="step">Sawadee</li>
      <li class="step">Kub</li>
    </ul>
  </main>
</template>
