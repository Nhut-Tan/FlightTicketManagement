<template>
  <HeaderWeb />
  <div> 
      <img :src="bgIma" alt="text-black" class="absolute z-[-2] top-0">
  </div>
  <div class="fixed top-0 left-0 w-full h-full bg-blue-600 opacity-60 z-[-1]"></div>
  <div class="mb-20"></div>
  <!--Loading chuyến bay-->
  <div v-show="loading ">
    <div class="flex flex-col   items-center space-y-8 py-8  ">
        <div class="inline text-center font-bold text-3xl items-center text-white animate-bounce ">  
             đang tải dữ liệu chuyến bay
            <span class="inline-block animate-bounce text-5xl [animation-delay:0ms]">.</span>
            <span class="inline-block animate-bounce text-5xl [animation-delay:200ms]">.</span>
            <span class="inline-block animate-bounce text-5xl [animation-delay:400ms]">.</span>



        </div>
        <div role="status">
            <svg aria-hidden="true" class="w-12 h-12 text-white animate-spin  fill-blue-200" viewBox="0 0 100 101" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M100 50.5908C100 78.2051 77.6142 100.591 50 100.591C22.3858 100.591 0 78.2051 0 50.5908C0 22.9766 22.3858 0.59082 50 0.59082C77.6142 0.59082 100 22.9766 100 50.5908ZM9.08144 50.5908C9.08144 73.1895 27.4013 91.5094 50 91.5094C72.5987 91.5094 90.9186 73.1895 90.9186 50.5908C90.9186 27.9921 72.5987 9.67226 50 9.67226C27.4013 9.67226 9.08144 27.9921 9.08144 50.5908Z" fill="currentColor"/>
            <path d="M93.9676 39.0409C96.393 38.4038 97.8624 35.9116 97.0079 33.5539C95.2932 28.8227 92.871 24.3692 89.8167 20.348C85.8452 15.1192 80.8826 10.7238 75.2124 7.41289C69.5422 4.10194 63.2754 1.94025 56.7698 1.05124C51.7666 0.367541 46.6976 0.446843 41.7345 1.27873C39.2613 1.69328 37.813 4.19778 38.4501 6.62326C39.0873 9.04874 41.5694 10.4717 44.0505 10.1071C47.8511 9.54855 51.7191 9.52689 55.5402 10.0491C60.8642 10.7766 65.9928 12.5457 70.6331 15.2552C75.2735 17.9648 79.3347 21.5619 82.5849 25.841C84.9175 28.9121 86.7997 32.2913 88.1811 35.8758C89.083 38.2158 91.5421 39.6781 93.9676 39.0409Z" fill="currentFill"/>
            </svg>
        </div>
    </div>
  </div>
  <div v-if="!loading">
    <div v-if="searchResults.length == 0">
        <div class="flex items-center justify-center opacity-90 ">
            <div class=" bg-white rounded-lg px-8 py-12 max-w-5xl shadow-2xl shadow-indigo-500">
            <div class="flex justify-center items-center">
            <img class="w-64 h-64"
            src="https://res.cloudinary.com/daqsjyrgg/image/upload/v1690257804/jjqw2hfv0t6karxdeq1s.svg"
            alt="image empty states">
            </div>
            <h1 class="text-gray-700 font-medium text-2xl text-center mb-3">Không có chuyến bay mà bạn cần tìm </h1>
            <p class="text-gray-700 text-center mb-6">Có thể bạn đã chọn địa điểm giống nhau hoặc là hiện tại không có chuyến bay nào bạn đã tìm
            </p>
            </div>
        </div>
    
    </div>
  </div>

  <!--chuyen bay-->
  <div v-for="(flight, index) in searchResults" :key="index" > 
  <div>
      <div class="max-w-xl mx-auto mt-10 p-6 bg-white rounded-2xl shadow-lg space-y-4">
      <div class="flex items-center space-x-4">
        <img :src= "flight.airlineLogo"   alt="Airline Logo" class="w-16 h-16 rounded-md" /> 
        <div>
          <h2 class="text-xl font-bold">{{ flight.departureAirportId }} → {{ flight.arrivalAirportId }}</h2>
        </div>
      </div>

      <div class="grid grid-cols-2 gap-4 text-sm text-gray-700">
        <div>
          <span class="font-semibold">Khởi hành:</span>
          <p>{{ flight.departureTime }}</p>
        </div>
        <div>
          <span class="font-semibold">Hạ cánh:</span>
          <p>{{ flight.arrivalTime }}</p>
        </div>
        
        <div>
          <span class="font-semibold">Giá vé:</span>
          <p class="text-lg text-green-600 font-bold">{{ (flight.price * 25000).toLocaleString() }}₫</p>
        </div>
        <div>
          <span class="font-semibold">Số hiệu chuyến bay:</span>
          <p class="text-lg text-black font-bold" >{{ flight.flight_number }}</p>

        </div>
      </div>

      <button class="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-xl transition-all" @click="ToAbout(flight)">
        Chọn
      </button>
    </div>
  </div>
</div>



</template>

<script>
import HeaderWeb from './web/HeaderWeb.vue';
import bgIma from '@/assets/bg2.jpg';

export default {
  components: {
    HeaderWeb,
  },
  data() {
    return {
      from: '',
      to: '',
      date: '',
      ticketClass: '',
      adult: 0,
      child: 0,
      baby: 0,
      bgIma,
      loading: false,
      error: null,
      searchResults: [],

    };
  },
  mounted() {
    const query = this.$route.query;

    this.from = query.from || '';
    this.to = query.to || '';
    this.date = query.date || '';
    this.ticketClass = query.ticketClass || 'Phổ Thông';
    this.adult = Number(query.adult || 1);
    this.child = Number(query.child || 0);
    this.baby = Number(query.baby || 0);

    if (!this.from || !this.to || !this.date) {
      alert('Thiếu thông tin tìm kiếm, vui lòng quay lại để điền đầy đủ!');
      this.$router.push('/');
    } else {
      this.fetchSearchResults(query.returnDate || '');
    }
  },
  methods: {
    async fetchSearchResults(returnDate) {
      this.loading = true;
      this.error = false;

      // const url = `https://server-flightticket.onrender.com/api/search?departureId=${this.from}&arrivalId=${this.to}&outboundDate=${this.date}&returnDate=${returnDate}`;
      const url = `http://localhost:8082/api/search?departureId=${this.from}&arrivalId=${this.to}&outboundDate=${this.date}&returnDate=${returnDate}`;

      try {
        console.log('Đang gửi yêu cầu tới', url);
        const response = await fetch(url, {
          method: 'GET',
          mode: 'cors',
        });

        if (!response.ok) {
          throw new Error(`Lỗi HTTP: ${response.status}`);
        }

        const data = await response.json();
        this.searchResults = data;
        console.log('Dữ liệu từ API:', this.searchResults);
      } catch (err) {
        console.error('Lỗi khi fetch:', err);
        this.error = err.message || 'Đã xảy ra lỗi';
      } finally {
        this.loading = false;
      }
    },
    async ToAbout(flightData){
      sessionStorage.setItem('selectedFlight', JSON.stringify(flightData));
      const ChairNumber = this.adult +this.child +this.baby;
      sessionStorage.setItem('chair', JSON.stringify(ChairNumber));
      await this.$router.push('/AboutTicket');



    }
  },
};
</script>
