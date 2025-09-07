<template>
   <div v-show="loading" class="fixed top-0 left-0 w-full h-full z-50 flex items-center justify-center bg-black bg-opacity-40">
      <div class="text-white text-xl font-semibold animate-pulse">Đang tải dữ liệu chuyến bay...</div>
    </div>
    <HeaderWeb/>
    <div> 
        <img :src="bgIma" alt="text-black" class="absolute z-[-2] top-0">
    </div>
    <div class="fixed top-0 left-0 w-full h-full bg-blue-600 opacity-60 z-[-1]"></div>
    <div class="mb-20"></div>
<!--thong tin lien he-->
<div class="flex justify-center items-center  ">
  <div class="w-full max-w-2xl bg-gray-100/70 rounded-2xl shadow-lg p-4 space-y-5">
    <!-- Tiêu đề -->
    <div class="bg-sky-500 text-white text-2xl font-semibold px-6 py-4 rounded-t-2xl">
      Nhập thông tin liên hệ
    </div>

    <!-- Nội dung form -->
    <div class="space-y-4 px-4">
      <!-- Họ & Tên đệm -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="flex flex-col">
          <label class="mb-1 font-medium text-gray-700">Họ <span class="text-sm text-gray-500">(vd: Cao)</span></label>
          <input type="text" required class="rounded-lg border  border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400" >
        </div>
        <div class="flex flex-col">
          <label class="mb-1 font-medium text-gray-700">Tên đệm <span class="text-sm text-gray-500">(vd: Tan Thanh)</span></label>
          <input type="text" required class="rounded-lg border  border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400" v-model="name">
        </div>
      </div>

      <!-- SĐT & Email -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div class="flex flex-col">
          <label class="mb-1 font-medium text-gray-700">Số điện thoại</label>
          <input type="text" required
          pattern="[0-9]{10}" class="rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400" placeholder="0123456789" v-model="number">
        </div>
        <div class="flex flex-col">
          <label class="mb-1 font-medium text-gray-700">Email</label>
          <input type="email" required class="rounded-lg border border-gray-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-400" placeholder="email@example.com">
        </div>
      </div>
    </div>
   
    <div class="flex items-center justify-center">
        <button class="text-center bg-sky-300 hover:bg-sky-500/60 text-white hover:text-blue-500 font-bold rounded-2xl px-24 py-2" @click="FlightCheck()" >Tới trang đặt vé</button>
    </div>
  </div>
</div>


    
<FlightsData @flight-data="FlightFetch" />


    
</template>

<script>
import HeaderWeb from './web/HeaderWeb.vue';
import bgIma from '@/assets/bg2.jpg';
import FlightsData from './web/ApiData/FlightsData.vue';

export default{
    data(){
        return{
            bgIma,
            flightResults: [],
            airline_id: 2,
            selectedFlight: null,
            IdFrom: null,
            IdTo: null,
            departure_time: '',
            arrival_time: '',
            price: 0,
            flight_number: '',
            origin_airport: '',
            des_airport: '',
            loading: false,
            flights: [],





        }
        
    },
    components: {
        HeaderWeb,
        FlightsData,

    },
    methods:{
        async SaveFlight(){
            // const url = 'https://server-flightticket.onrender.com/api/flight';
            const url = 'http://localhost:8082/api/flight';
            const auth = btoa('user:12345');
            sessionStorage.setItem('Name',this.name);
            sessionStorage.setItem('Number',this.number);
            
            const headers = {
                            'Content-Type': 'application/json',
                            'Authorization': `Basic ${auth}`,
                        };
                        try {
                    const response = await fetch(url, {
                        method: 'POST',
                        headers,
                        body: JSON.stringify({
                            airline_id: this.airline_id,
                            flight_number: this.flight_number,
                            origin_airport: this.origin_airport,
                            des_airport: this.des_airport,
                            departure_time: this.departure_time,
                            arrival_time : this.arrival_time,
                            price: this.price,
                            total_seats: 80,
                            available_seats: 80

                        }),

                    });
                    if (!response.ok) {
                        throw new Error(`Lỗi thêm chuyến bay: ${response.status}`);
                    }
                    const data = await response.json();
                    console.log(' thành công:', data);
                    console.log("Headers gửi đi:", headers);
                    this.$router.push('/ApplyTicket');

                

                } catch (err) {
                    console.error('Lỗi:', err);
                    this.error = err.message;
                }
                finally {
                this.loading = false;
                } 


        },
        FlightFetch(users){
        this.flights = users;
        this.loading = false; 
        
        },
        async FlightCheck(){
          
          const CheckFoDate = this.departure_time.replace(' ', 'T') +'.000+00:00' ;
          const CheckToDate =  this.arrival_time.replace(' ', 'T') +'.000+00:00';
          console.log(CheckFoDate);

          console.log(CheckToDate);

          for(const flight of this.flights){
            const flightDepartureDate = flight.departure_time;
            const flightArrivalDate = flight.arrival_time;
            console.log(flightDepartureDate);
            console.log(flightArrivalDate);


            if(CheckFoDate === flightDepartureDate   &&
              CheckToDate === flightArrivalDate ){
              sessionStorage.setItem('flight_id',flight.flight_id);
              sessionStorage.setItem('Name',this.name);
              sessionStorage.setItem('Number',this.number);


              const Org = flight.origin_airport;
              const Des = flight.des_airport;

              console.log(Org);
              console.log(Des);
              console.log(this.origin_airport);
              console.log(this.des_airport);


              if(Org == this.origin_airport && Des == this.des_airport ){
                this.$router.push('/ApplyTicket');
                return;
              }
            

            }

          }
          const lastFlight = this.flights.at(-1);
          sessionStorage.setItem('flight_id',(lastFlight.flight_id +1 ));
          await this.SaveFlight();
        },
      },

    mounted() {

        const userId = sessionStorage.getItem('UserId');
        if (!userId) {
        this.$router.push('/login'); 
        }
        const selectedFlight = JSON.parse(sessionStorage.getItem('selectedFlight'));
        console.log(selectedFlight);
        const IdFrom = JSON.parse(sessionStorage.getItem('IdFrom'));
        const IdTo = JSON.parse(sessionStorage.getItem('IdTo'));
        console.log(IdFrom.airport_id);
        console.log(IdTo.airport_id);

        this.selectedFlight = selectedFlight;
        this.IdFrom = IdFrom;
        this.IdTo = IdTo;

        this.flight_number = selectedFlight.flight_number.replace(/\s+/g, '');

        this.origin_airport = IdFrom.airport_id;
        this.des_airport = IdTo.airport_id;

        this.departure_time = selectedFlight.departureTime + ':00';
        this.arrival_time = selectedFlight.arrivalTime + ':00';
        this.price = selectedFlight.price * 25000;
        console.log(this.flight_number);

        this.loading = true;

        
    }
}
</script>