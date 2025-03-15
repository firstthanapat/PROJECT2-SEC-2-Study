<script>
import { ref } from 'vue';

const theme = ref('light');
const isPrivate = ref(false);
const onlineStatus = ref(true);

// Methods to toggle the settings
const toggleTheme = () => {
  theme.value = theme.value === 'light' ? 'dark' : 'light';
};

const toggleProfile = () => {
  isPrivate.value = !isPrivate.value;
};

const toggleOnlineStatus = () => {
  onlineStatus.value = !onlineStatus.value;
};
</script>

<template>
  <div class="settings">
    <!-- Dark/Light Mode Toggle -->
    <div class="setting-option">
      <label for="theme-toggle">Dark Mode</label>
      <input
        type="checkbox"
        class="toggle"
      />
    </div>
    <!-- Public/Private Profile Toggle -->
    <div class="setting-option">
      <label for="theme-toggle">Private Profile</label>
      <input
        type="checkbox"
        class="toggle"
      />
    </div>
      <!-- Online Status (maybe) -->
      <div class="setting-option">
      <label for="theme-toggle">Online Status</label>
      <input
        type="checkbox"
        class="toggle"
      />
    </div>
  
  </div>
</template>