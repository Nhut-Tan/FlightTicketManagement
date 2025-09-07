<template>
    <div>
       
    </div>  
</template>

<script>
 export default{
 
  
    data(){ 
        return{
            users: [],
            loading: false,
            error : null,
            userId: 0,

        }
    },
    methods:{
        async fetchBroad(){
            this.loading = true;
            this.error = false;
            // const url =`https://server-flightticket.onrender.com/api/historyTicket/${this.userId}`;
            const url = `http://localhost:8082/api/historyTicket/${this.userId}`;
       
       
            try {
                console.log('đang gửi yêu cầu tới', url);
                const response = await fetch(url,{
                    method: 'GET',
                    
                    mode: 'cors'
                });
                if (!response.ok) {
                throw new Error(`Lỗi HTTP: ${response.status}`);
                }
                const data = await response.json();
                
                if(data.result){
                    this.users = data.result;
                    
                }
                else{
                    this.users = [];
                }
                this.$emit("ticket-data", this.users);


            
            } catch (err) {
                console.error("Lỗi khi fetch:", err);
                this.error = err.message || "Đã xảy ra lỗi";
            } 
            finally {
            this.loading = false;
            }  
        }
    },
    mounted() {
    const userId = sessionStorage.getItem('UserId');
    this.userId =userId;
    this.fetchBroad();
  }
 }
</script>

<style>

</style>