<template>
  <HeaderWeb />
  <div>
    <img :src="bgIma" alt="text-black" class="absolute z-[-2] top-0">
  </div>
  <div class="fixed top-0 left-0 w-full h-full bg-blue-600 opacity-60 z-[-1]"></div>
  <div class="mb-20"></div>
  <!--Ticket-->
  <div class="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md space-y-6">

    <!-- Phần tiêu đề -->
    <div>
      <h2 class="text-2xl font-semibold text-white mb-2 bg-sky-400 p-3 rounded-t-xl">Vé của bạn</h2>
    </div>

    <!-- Tuyến đường -->
    <div class="flex items-center space-x-3 text-lg font-medium  text-sky-300">
      <span>Đà Nẵng</span>
      <span class="text-blue-500">→</span>
      <span>TP.HCM</span>
    </div>
    <span class="py-2 font-bold">Ngày bay: {{ departure_date }}</span>


    <!-- Thông tin chuyến bay -->
    <div class="grid grid-cols-3 gap-4 items-center bg-blue-50 p-4 rounded-lg">
      <div class="flex items-center space-x-2">
        <div class="w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center text-sm">
          <img :src="logo">
        </div>
        <span class="font-medium">{{ getAirlineName(flight_number) }}</span>
      </div>
      <div class="text-center font-medium text-gray-600">{{ flight_number }}</div>
      <div class="flex flex-col items-center justify-center text-sm text-gray-600 space-y-1">
        <div class="text-base font-semibold text-sky-700">{{ arrival_time }}</div>

        <div class="flex items-center text-xs text-blue-500 space-x-2">
          <span class="text-gray-300">──────</span>
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 text-blue-500  rotate-[270deg]" fill="none"
            viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M10.5 12H3m0 0l4-4m-4 4l4 4M21 12h-6" />
          </svg>
          <span class="text-gray-300">──────</span>
          <span class="italic text-gray-500">Bay thẳng</span>
        </div>

        <div class="text-base font-semibold text-sky-700">{{ departure_time }}</div>
      </div>


    </div>

    <!-- Thông tin vé -->
    <div class="bg-gray-50 p-4 rounded-lg space-y-3">
      <div class="text-base font-semibold text-gray-700">Số người bay: {{ chair }}</div>

      <div v-for="(key, index) in Class" :key="index"
        class="flex items-center justify-between border-b pb-2 last:border-none gap-4">
        <div class="font-medium text-gray-700 w-1/3">{{ key.Loai }}</div>
        <div class="text-right text-gray-600 w-1/3">
          <span class="font-semibold text-blue-700">{{ (key.Gia * this.price).toLocaleString() }} ₫</span>
        </div>
        <div class="w-1/3 text-right">
          <button class="bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded-md transition"
            @click="handlePayment(key.id, key.Gia * this.price)">Thanh toán</button>
        </div>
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
      bgIma,
      Class: [
        { Loai: 'Phổ Thông ', id: 2, Gia: 1 },
        { Loai: 'Đặc biệt  ', id: 4, Gia: 1.5 },
        { Loai: 'Thương gia', id: 1, Gia: 2 },
        { Loai: 'Hạng Nhất ', id: 3, Gia: 2.5 },
      ],
      Cost: 0,
      chair: 0,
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
      logo: "",
      departure_date: '',
      userId: 0,
      name: '',
      number: 0,
      flight_id: 0,
    }
  },
  methods: {
    getAirlineName(code) {
      const prefix = code.slice(0, 2).toUpperCase();
      const airlineMap = {
        JV: 'Vietnam Airlines',
        VN: 'Vietnam Airlines',
        VJ: 'Vietjet Air',
        QH: 'Bamboo Airways',
        BL: 'Pacific Airlines',
        // thêm các hãng khác nếu cần
      };
      return airlineMap[prefix] || 'Hãng không xác định';

    },
    async handlePayment(classId, amount) {
      const formData = new URLSearchParams();
      this.Cost = amount
      this.class_id = classId
      formData.append('amount', this.Cost);
      formData.append('orderInfo', this.orderInfo);
      sessionStorage.setItem("amount", this.Cost);
      sessionStorage.setItem("class_id", classId)
      // const response = await fetch('https://server-flightticket.onrender.com/api/submitOrder', 
      const response = await fetch('http://localhost:8082/api/submitOrder', 
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: formData
      });

      // Lấy text trả về
      const text = await response.text();
      // Kiểm tra nếu bắt đầu bằng "redirect:"
      if (text.startsWith("redirect:")) {
        const url = text.replace("redirect:", "").trim();
        window.location.href = url; // Chuyển hướng sang VNPAY
      } else {
        alert('Không thể chuyển đến trang thanh toán: ' + text);
      }
    }
  },
  mounted() {
    const userId = sessionStorage.getItem('UserId');
    this.userId = userId;
    if (!userId) {
      this.$router.push('/login');
    }
    const selectedFlight = JSON.parse(sessionStorage.getItem('selectedFlight'));
    console.log(selectedFlight);
    const IdFrom = JSON.parse(sessionStorage.getItem('IdFrom'));
    const IdTo = JSON.parse(sessionStorage.getItem('IdTo'));
    const chair = sessionStorage.getItem('chair');

    this.logo = selectedFlight.airlineLogo;
    this.selectedFlight = selectedFlight;
    this.IdFrom = IdFrom;
    this.IdTo = IdTo;
    this.chair = chair;
    this.flight_number = selectedFlight.flight_number;
    this.origin_airport = IdFrom.airport_id;
    this.des_airport = IdTo.airport_id;
    //nhận thời gian
    this.departure_time = selectedFlight.departureTime + ':00';
    this.arrival_time = selectedFlight.arrivalTime + ':00';
    this.price = selectedFlight.price * 25000;
    console.log(this.flight_number);
    //sử lý thời gian

    const fullTime = selectedFlight.departureTime;
    const timeFull = selectedFlight.arrivalTime;

    const [datePart, timePart] = fullTime.split(' ');
    const [datePart2, timePart2] = timeFull.split(' ');
    const ToHour = timePart.slice(0, 5);
    const FromHour = timePart2.slice(0, 5);
    this.departure_time = FromHour;
    this.arrival_time = ToHour;
    this.departure_date = datePart;
    this.departure_date = datePart2;
    //lấy tên và sdt
    const name = sessionStorage.getItem('Name');
    const number = sessionStorage.getItem('Number');
    this.name = name;
    this.number = number;
    //lấy id chuyến bay
    const flightid = JSON.parse(sessionStorage.getItem('flight_id'));
    this.flight_id = flightid;
  }
}
</script>