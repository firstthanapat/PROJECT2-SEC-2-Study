import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue';
import SignUp from '../views/SignUp.vue';
import PostList from '@/components/PostList.vue';
import PostForm from '@/components/PostForm.vue';
import Search from '@/views/Search.vue';
import Notification from '@/components/Notification.vue';
import Menu from'@/components/MainMenu.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/sign-up',
      name: 'signup',
      component: SignUp,
    },

    // test
    {
      path: '/posts',
      name: 'postlist',
      component: PostList,
    },
    {
      path: '/search',
      name: 'search',
      component: Search,
    },
    {
      path: '/activity',
      name: 'activity',
      component: Notification,
    },
    {
      path: '/Menu',
      name: 'Menu',
      component: Menu,
    }

  ],
})

export default router
