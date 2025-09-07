<template>
    <HeaderWeb />
    <div>
        <img :src="bgIma" alt="text-black" class="absolute z-[-2] top-0">
    </div>
    <div>
        <h1 v-if="status === 'success'">Thanh toán thành công!</h1>
        <h1 v-else-if="status === 'fail'">Thanh toán thất bại!</h1>
        <h1 v-else>Đang xử lý kết quả thanh toán...</h1>
    </div>
</template>

<script>
// import axios from "axios";
import HeaderWeb from './web/HeaderWeb.vue';
import bgIma from '@/assets/bg2.jpg';

export default {
    name: "PaymentResult",
    components: {
        HeaderWeb
    },
    data() {
        return {
            Class: [
                { Loai: 'Phổ Thông ', id: 2, Gia: 1 },
                { Loai: 'Đặc biệt  ', id: 4, Gia: 1.5 },
                { Loai: 'Thương gia', id: 1, Gia: 2 },
                { Loai: 'Hạng Nhất ', id: 3, Gia: 2.5 },
            ],
            status: null, // Trạng thái thanh toán (success/fail/processing)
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
            bgIma
        };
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
        async PuchareTicket(classId, gia) {
            // const url = 'https://server-flightticket.onrender.com/api/user/booking';
            const url = 'http://localhost:8082/api/user/booking';
            const auth = btoa('user:12345');
            this.Cost = gia;
            const headers = {
                'Content-Type': 'application/json',
                'Authorization': `Basic ${auth}`,
            };
            try {
                const response = await fetch(url, {
                    method: 'POST',
                    headers,
                    body: JSON.stringify({
                        book_by_account_id: this.userId,
                        class_id: classId,
                        flight_id: this.flight_id,
                        name: this.name,
                        price: this.Cost,
                        phone_number: this.number,
                    }),
                });

                if (!response.ok) {
                    throw new Error(`Lỗi thêm vé: ${response.status}`);
                }

                const data = await response.json();
                console.log('Thêm vé thành công:', data);

                if (data.result && data.result.ticket_id) {
                    sessionStorage.setItem('ticket_id', data.result.ticket_id); // Lưu ticket_id vào session
                    return data.result.ticket_id;
                } else {
                    throw new Error('Không tìm thấy ticket_id trong phản hồi API');
                }
            } catch (err) {
                console.error('Lỗi:', err);
                this.error = err.message;
                throw err; // Đẩy lỗi để xử lý tiếp
            } finally {
                this.loading = false;
            }
        },
        async createOrder() {
            const ticket_id = sessionStorage.getItem('ticket_id'); // Lấy ticket_id từ session
            if (!ticket_id) {
                throw new Error('Không tìm thấy ticket_id trong sessionStorage');
            }
            // const url = "https://server-flightticket.onrender.com/api/createPayment";
            const url = "http://localhost:8082/api/createPayment";
            const auth = btoa("user:12345");
            const headers = {
                "Content-Type": "application/json",
                Authorization: `Basic ${auth}`,
            };

            try {
                console.log('Dữ liệu gửi vào API createOrder:', {
                    ticket_id: ticket_id,
                    user_id: this.userId,
                    amount: this.Cost,
                });
                const response = await fetch(url, {
                    method: "POST",
                    headers,
                    body: JSON.stringify({
                        ticket_id: ticket_id,
                        user_id: this.userId,
                        amount: this.Cost,
                    }),
                });

                if (!response.ok) {
                    throw new Error(`Lỗi thêm đơn hàng: ${response.status}`);
                }

                const data = await response.json();
                console.log("Thêm đơn hàng thành công:", data);

                this.status = 'success'; // Cập nhật trạng thái thành công
                this.$router.push('/');
            } catch (err) {
                console.error("Lỗi khi thêm đơn hàng:", err);
                throw err; // Đẩy lỗi để xử lý tiếp
            }
        },
    },
    mounted() {
        const userId = sessionStorage.getItem('UserId');
        this.userId = userId;
        if (!userId) {
            this.$router.push('/login');
        }
        const selectedFlight = JSON.parse(sessionStorage.getItem('selectedFlight'));
        const IdFrom = JSON.parse(sessionStorage.getItem('IdFrom'));
        const IdTo = JSON.parse(sessionStorage.getItem('IdTo'));
        const chair = sessionStorage.getItem('chair');
        const gia = sessionStorage.getItem("amount");
        const classId = sessionStorage.getItem("class_id");

        this.logo = selectedFlight.airlineLogo;
        this.selectedFlight = selectedFlight;
        this.IdFrom = IdFrom;
        this.IdTo = IdTo;
        this.chair = chair;
        this.flight_number = selectedFlight.flight_number;
        this.origin_airport = IdFrom.airport_id;
        this.des_airport = IdTo.airport_id;
        this.departure_time = selectedFlight.departureTime + ':00';
        this.arrival_time = selectedFlight.arrivalTime + ':00';
        this.price = selectedFlight.price * 25000;

        const name = sessionStorage.getItem('Name');
        const number = sessionStorage.getItem('Number');
        this.name = name;
        this.number = number;
        const flightid = JSON.parse(sessionStorage.getItem('flight_id'));
        this.flight_id = flightid;

        Promise.resolve()
            .then(() => this.PuchareTicket(classId, gia))
            .then(ticket_id => {
                console.log("Ticket ID:", ticket_id);
                return this.createOrder(ticket_id);
            })
            .catch(err => {
                console.error("Lỗi khi xử lý thanh toán:", err);
                this.status = "fail";
            });
    }
};
</script>

<style scoped>
h1 {
    text-align: center;
    margin-top: 50px;
    font-size: 24px;
}
</style>