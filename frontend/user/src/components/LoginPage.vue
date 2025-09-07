<template> 
<div class="fixed top-0 left-0 w-full h-full bg-white -z-10"></div>

<div class=" flex flex-col items-center justify-center min-h-screen">
   <div class="flex bg-blue-200/40  py-5 px-4 space-x-4 rounded-xl ">
    <div class="flex flex-col space-y-6 pl-8 px-4 py-12">
        <div class="flex flex-col space-y-4 ">
            <h2 class=" font-medium text-xl">Login</h2>
            <h4>Chào mừng tới việc đăng nhập</h4>
        </div>
        <div class="w-full">
            <input type="text" placeholder="Nhập email" class="rounded-lg w-full bg-white" v-model="email">
        </div>
        <div class="w-full flex items-stretch">
            <input :type=" ShowHide ? 'text' : 'password'" v-model="password" placeholder="Nhập password" class="rounded-l-lg flex-grow bg-white"  >
            <button @click="ClickChange" class=" border border-l-0 border-black rounded-r-lg text-black py-2 px-2 ">
                <svg v-if="!ShowHide" xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
                    <!-- Mắt bị gạch (ẩn) -->
                    <path stroke-linecap="round" stroke-linejoin="round"
                    d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.269-2.943-9.543-7a9.964 9.964 0 012.424-4.253m3.045-2.212A9.958 9.958 0 0112 5c4.477 0 8.268 2.943 9.542 7a9.957 9.957 0 01-1.741 3.043M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" d="M3 3l18 18" />
                </svg>
                <svg v-else xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5" >
                    <!-- Mắt thường (hiện) -->
                    <path stroke-linecap="round" stroke-linejoin="round"
                    d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7S2 12 2 12z" />
                    <circle cx="12" cy="12" r="3" />
                </svg>
            </button>
            
        </div>
        <div class="items-center">
            <button type="submit" class="text-center bg-blue-900 text-white px-5 rounded-md w-full py-2" @click="login()">Đăng nhập</button>
            <p v-if="error" class="text-red-500">{{ error }}</p>

        </div>
        <div class="flex items-center gap-4">
            <hr class="flex-grow border-t border-gray-300" />
            <h4 class="text-gray-500 text-sm whitespace-nowrap">Hoặc</h4>
            <hr class="flex-grow border-t border-gray-300" />
        </div>
        <div >
            <button @click="$router.push('/')" class="text-center border border-1 border-black text-black px-5 rounded-md w-full py-1 bg-white font-normal">Trở lại trang chủ</button>
        </div>
    </div>
  
    <div class="">
        <img :src="bgIma" alt="" class="  h-full object-cover rounded-2xl">
    </div>
   </div>
    
</div>
</template>
<script>
    import bgIma from '@/assets/flight.jpg';

    export default{
        data(){
            return{
                password: '',
                ShowHide: false,
                email: '',
                loading: false,
                error: null,
                bgIma,
            }

        },
        methods: {
            ClickChange(){
                this.ShowHide = ! this.ShowHide;
            },
            async login(){

                this.loading =true;
                this.error = null;
                
                if (!this.email || !this.password) {
                    this.error = 'Vui lòng nhập email và mật khẩu';
                    this.loading = false;
                    console.log("Email:", this.email);
                    console.log("Password:", this.password);
                    return;
                }

                // const url = 'https://server-flightticket.onrender.com/api/user/login';
                const url = 'http://localhost:8082/api/user/login';
                const auth = btoa('user:12345');
                const headers = {
                            'Content-Type': 'application/json',
                            'Authorization': `Basic ${auth}`,
                        };
                try {
                    const response = await fetch(url, {
                        method: 'POST',
                        headers,
                        body: JSON.stringify({
                            email: this.email,
                            password_hash: this.password

                        }),

                    });
                    if (!response.ok) {
                        throw new Error(`Lỗi đăng nhập: ${response.status}`);
                    }
                    const data = await response.json();
                    console.log('Đăng nhập thành công:', data);
                    console.log("Headers gửi đi:", headers);
                    const accountId = data.result?.account_id;
                    console.log("Account ID:", accountId);
                    sessionStorage.setItem('UserId',accountId);
                    this.$router.push('/'); 


                

                } catch (err) {
                    console.error('Lỗi khi login:', err);
                    this.error = err.message;
                }
                finally {
                this.loading = false;
                }     


            }
        }
    }
</script>