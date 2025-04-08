import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue';
import SignUp from '../views/SignUp.vue';
import PostList from '@/components/PostList.vue';
import Search from '@/views/Search.vue';
import Notification from '@/components/Notification.vue';
import MyProfile from '@/views/MyProfile.vue';
import OtherProfile from '../views/OtherProfile.vue';
import PostComment from '@/components/PostComment.vue';
import AdminReports from '@/views/AdminReports.vue';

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
      path: '/notification',
      name: 'notification',
      component: Notification,
    }, 
    {
      path: '/my-profile',
      name: 'my-profile',
      component: MyProfile,
    },
    {
      path: '/users/:id',
      name: 'otherProfile',
      component: OtherProfile,
    },
    {
      path: '/admin/login',
      name: 'AdminLogin',
      component: () => import('@/components/admin/AdminLogin.vue')
    },
    {
      path: '/admin/dashboard',
      name: 'AdminDashboard',
      component: () => import('@/views/AdminDashboard.vue')
    },
    {
      path: '/admin/user/:id',
      name: 'AdminUserDetail',
      component: () => import('@/views/AdminUserDetail.vue')
    },
    {
      path: '/post/:id',
      name: 'postComment', 
      component: PostComment,
      props: true, 
    },
    {
      path: '/admin/reports',
      name: 'AdminReports',
      component: AdminReports
    },
  ],
})

export default router
