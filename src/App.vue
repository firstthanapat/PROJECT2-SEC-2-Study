
<script setup>
import { RouterView } from 'vue-router'
import NavBar from './components/NavBar.vue'
import Search from './views/Search.vue';
import PostList from './components/PostList.vue'
</script>

<template>
  <div>
    <NavBar />
    <Search />
    <PostList/>
  </div>
</template>

<style scoped>

</style>