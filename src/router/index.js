import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue';
import SignUp from '../views/SignUp.vue';
import PostList from '@/components/post/PostList.vue';
import Notification from '@/components/layout/tabs/notification/NotificationTab.vue';
import MyProfile from '@/views/MyProfile.vue';
import OtherProfile from '../views/OtherProfile.vue';
import PostComment from '@/components/post/comments/PostComment.vue';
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
    {
      path: '/posts',
      name: 'postlist',
      component: PostList,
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
