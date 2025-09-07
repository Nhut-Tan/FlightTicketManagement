import { createRouter,createWebHistory   } from 'vue-router'
const ManagerWeb = () => import('@/components/ManagerWeb.vue');
const AboutPage = () => import('@/components/TicketPage.vue');
const LoginPage = () => import('@/components/LoginPage.vue');
const AboutTicket = () => import('@/components/AboutTicket.vue');
const ApplyTicket = () => import('@/components/ApplyTicket.vue');
const CheckOut = () => import('@/components/CheckOut.vue');
const MyTicket = () => import('@/components/MyTicket.vue');


const routes =[
    {path: '/', name: 'Home', component: ManagerWeb},
    {path: '/About', name: 'About', component: AboutPage},
    {path: '/Login', name: 'Login', component: LoginPage},
    {path: '/AboutTicket', name: '/AboutTicket', component: AboutTicket},
    {path: '/ApplyTicket', name: '/ApplyTicket', component: ApplyTicket},
    {path: '/CheckOut', name: '/CheckOut', component: CheckOut},
    {path: '/MyTicket', name: '/MyTicket', component: MyTicket},



]
const router = createRouter({
    history: createWebHistory(process.env.BASE_URL),  // Sử dụng `createWebHistory` thay vì `createRouter`
    routes
  
})
export default router   