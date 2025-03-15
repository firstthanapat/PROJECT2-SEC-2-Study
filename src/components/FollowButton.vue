<script setup>
import { computed,ref } from 'vue'
const isFollowing = ref(false);
const status = ref(false);

//handle public or private (need to update (wait main profile))
const handleFollowButton = () => {
    if(status === 'private'){
        if(!isFollowing.value){
            isFollowing.value = true
        }
        else {
            isFollowing.value =!isFollowing.value
        }
    }
}
//handle text button
const followButtonText = computed(() => {
      if (status === 'private') {
        return isFollowing.value ? 'Requested' : 'Follow'
      } else {
        return isFollowing.value ? 'Following' : 'Follow'
      }
    })

</script>

<template>
    <button @click="handleFollowButton">
        {{ followButtonText }}
    </button>
</template>