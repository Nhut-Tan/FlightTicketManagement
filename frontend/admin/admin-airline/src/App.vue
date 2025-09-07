<template>
  <div id="app">
  
    <MangeAdmin />
  </div>
</template>

<script>

import MangeAdmin from "./components/MangeAdmin.vue";
export default {
  name: "App",
  components: {
 
   MangeAdmin
  }
};
</script>

<style>
/* Reset CSS */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: #f4f6f9;
}
</style>
