<script setup>
const showLikeNotification = { value: false };
const showCommentNotification = { value: false };
const showFollowRequestNotification = { value: false };
const showFollowAcceptNotification = { value: false };

const triggerLikeNotification = () => {
  showLikeNotification.value = true;
  setTimeout(() => { showLikeNotification.value = false; }, 3000);
};

const triggerCommentNotification = () => {
  showCommentNotification.value = true;
  setTimeout(() => { showCommentNotification.value = false; }, 3000);
};

const triggerFollowRequestNotification = () => {
  showFollowRequestNotification.value = true;
  setTimeout(() => { showFollowRequestNotification.value = false; }, 3000);
};

const triggerFollowAcceptNotification = () => {
  showFollowAcceptNotification.value = true;
  setTimeout(() => { showFollowAcceptNotification.value = false; }, 3000);
};
</script>

<template>
    <!-- maybe change someone to user  -->
    <div>
      <div v-if="showLikeNotification">
        <p>Someone liked your post!</p>
      </div>
  
      <div v-if="showCommentNotification">
        <p>Someone replied to your comment!</p>
      </div>
  
      <div v-if="showFollowRequestNotification">
        <p>Someone requested to follow you!</p>
      </div>
  
      <div v-if="showFollowAcceptNotification">
        <p>Someone accepted your follow request!</p>
      </div>
    </div>

  </template>