<template>
<div >
  <p>chào</p>
  <ul>
    <li v-for="(user,index) in users" :key="index">
      <span>{{ user.email  }}</span>
    </li>

  </ul>
</div>
</template>
  
  <script setup>
  
    import { ref, onMounted } from "vue";
    import axios from 'axios';

    const users = ref([]);
    // const url = "https://server-flightticket.onrender.com/api/admin/users";
    const url = "http://localhost:8082/api/admin/users";

    const fetchUser = async () =>{
      try {
        const res = await axios.get(url);
        users.value = res.data?.result || [];
      } catch (error) {
        console.error("lỗi ", error);
      }
    };
    onMounted(fetchUser); 
  
    
  </script>
  
  <!-- Add "scoped" attribute to limit CSS to this component only -->
  <style scoped>
  
  </style>
  