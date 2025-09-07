<template>
    <header>
      <nav class="fixed pt-5 w-full  border-gray-200 px-4 lg:px-6 py-2.5 lg:fixed sm:fixed z-30 shadow-lg">
          <div class="flex flex-wrap justify-between items-center mx-auto max-w-screen-xl">
              <a href="https://flowbite.com" class="flex items-center">
                  <span class="self-center text-xl font-semibold whitespace-nowrap dark:text-white"></span>
              </a>
              <div class="flex items-center lg:order-2">
                  <a href="#" class="text-gray-800 dark:text-sky-500 bg-white hover:bg-white-500 focus:bg-gray-100/90 font-medium rounded-lg text-sm px-4 lg:px-5 py-2 lg:py-2.5 mr-2 dark:hover:bg-gray-100/90" @click="LoginLogout()"> 
                     {{ Login ? 'Đăng xuất' : 'Đăng nhập' }}
                </a>
                  <button data-collapse-toggle="mobile-menu-2" type="button" class="inline-flex items-center p-2 ml-1 text-sm text-gray-500 rounded-lg lg:hidden hover:bg-sky-500/75 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600" aria-controls="mobile-menu-2" aria-expanded="false">
                      <span class="sr-only">Open main menu</span>
                      <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clip-rule="evenodd"></path></svg>
                      <svg class="hidden w-6 h-6" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"></path></svg>
                  </button>
              </div>
              <div class="hidden justify-between items-center w-full lg:flex lg:w-auto lg:order-1" id="mobile-menu-2">
                  <ul class="flex flex-col mt-4 font-medium lg:flex-row lg:space-x-8 lg:mt-0">
                      <li>
                          <a href="#" class="block py-2 pr-4 pl-3 text-white rounded bg-primary-700 lg:bg-transparent lg:text-primary-700 lg:p-0 dark:text-white" aria-current="page" @click="this.$router.push('/')">Trang chủ</a>
                      </li>
                      <li>
                          <a href="#" class="block py-2 pr-4 pl-3 text-white dark:text-white border-b hover:bg-black lg:hover:bg-transparent lg:border-0 lg:hover:text-primary-700 lg:p-0 dark:text-white-400 lg:dark:hover:text-gray-400 dark:hover:bg-gray-700/50 dark:hover:text-white lg:dark:hover:bg-transparent dark:border-gray-700" @click="this.$router.push('/ApplyTicket')">Hỗ trợ</a>
                      </li>
                      <li>
                          <a href="#" class="block py-2 pr-4 pl-3 text-white dark:text-white border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 lg:hover:text-primary-700 lg:p-0 dark:text-gray-400 lg:dark:hover:text-gray-700/50 dark:hover:bg-gray-700 dark:hover:text-white lg:dark:hover:bg-transparent dark:border-gray-700" @click="this.$router.push('/MyTicket')">Đặt vé của tôi</a>
                      </li>
                      <li>
                          <a href="#" class="block py-2 pr-4 pl-3 text-white dark:text-white border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 lg:hover:text-primary-700 lg:p-0 dark:text-gray-400 lg:dark:hover:text-gray-700/50 dark:hover:bg-gray-700 dark:hover:text-white lg:dark:hover:bg-transparent dark:border-gray-700">Team</a>
                      </li>
                      <li>
                          <a href="#" class="block py-2 pr-4 pl-3 text-white dark:text-white border-b border-gray-100 hover:bg-gray-50 lg:hover:bg-transparent lg:border-0 lg:hover:text-primary-700 lg:p-0 dark:text-gray-400 lg:dark:hover:text-gray-700/50 dark:hover:bg-gray-700 dark:hover:text-white lg:dark:hover:bg-transparent dark:border-gray-700">Liên hệ</a>
                      </li>
                  </ul>
              </div>
          </div>
      </nav>
  </header>
  <div class="p-7"></div>
  </template>
  
  <script>
  export default {
    data(){
        return {
            isScroll: false,
            Login: true,
        }
       
    },
    methods: {
            CheckLogin(){
                const userId = sessionStorage.getItem('UserId');
                if (!userId) {
                    this.Login =!this.Login;
                }
            },
            LoginLogout(){
                if(!this.Login){

                    this.$router.push('/Login');
                }
                else{
                    sessionStorage.removeItem('UserId');
                    this.Login = !this.Login;
                }
            },
            },
    
    mounted() {
        this.CheckLogin();
    }
  }
  </script>
  
  <!-- Add "scoped" attribute to limit CSS to this component only -->
  <style scoped>
  
  </style>
  