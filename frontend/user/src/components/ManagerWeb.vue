<template>
    <HeaderWeb msg="xin chào"/>
    <FlightSearch/>
</template>

<script>
import HeaderWeb from './web/HeaderWeb.vue';
import FlightSearch from './web/FlightSearch.vue';
export default {
    components:
        { 
            HeaderWeb,
            FlightSearch,
            
        },

}
</script>

     
<!-- Add "scoped" attribute to limit CSS to this component only -->
<style scoped>

</style>
