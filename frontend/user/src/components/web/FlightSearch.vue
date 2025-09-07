  <template>
  <!--div lớn-->
  <!--BG-->
  <div> 
    <img :src="bgIma" alt="text-black" class="absolute z-[-2] top-0">
  </div>
  <div class="fixed top-0 left-0 w-full h-full bg-blue-600 opacity-60 z-[-1]"></div>
  <div class="mb-20"></div>
  <!--Contain-->

  <div class="flex flex-col items-center w-full mt-4 ">
    <div>
      <h2 class="text-white text-4xl font-bold p-14">Từ Đông nam Á tới vũ trụ, tất cả chỉ cần tiền</h2>
    </div>
    <div class="flex flex-col space-y-8">
    <div class="flex justify-between"> 
          <!--button-->
          <div>
              <div class="fl  ex space-x-2"> 
                <button type="button" class="text-white bg-gray-300/40 ring-2 ring-gray-200/60  hover:bg-gray-400/40  focus:bg-blue-800 font-bold rounded-md text-sm px-5 py-2 text-center"> một chiều/ khứ hồi</button>
              </div>
          </div>
        <div class="flex space-x-3 relative">
          <div>
            <!--dropdown loai hanh khach-->
            <button type="button" @click.prevent="isOpen = ! isOpen" class="flex space-x-5 gap-2 items-center justify-between text-white bg-gray-300/40 rounded-md ring-2 ring-gray-100/60  px-3 py-1" >người lớn {{ counter1 }}, trẻ em {{ counter2 }}, em bé {{ counter3 }}
              <svg class="w-5 h-5 text-white transition-transform duration-200" :class="{'rotate-180': isOpen}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6 9L12 15L18 9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
            <div id="DropDownClient" v-show="isOpen">
                <ul class=" space-y-4 absolute z-20 items-center px-2.5 pr-5 pb-4 bg-white rounded-md mt-2">
                    <li class="text-gray-400 font-medium "> số hành khách  </li>
                    <li class="flex space-x-4 justify-between items-center">
                      <span>người lớn </span>
                      <form class=" flex space-x-4  bg-gray-500 px-5 z-10 ">
                        <button type="button" class="px-3 bg-gray-500" @click.prevent="decrease1()">
                          <svg class="w-3 h-3 text-gray-900 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 2">
                          <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M1 1h16"/>
                          </svg>
                        </button>
                        <span class="text-white">{{ counter1 }}</span>
                        <button type="button" class="px-3 bg-gray-500" @click.prevent="increase1()">
                          <svg class="w-3 h-3 text-gray-900 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                          <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 1v16M1 9h16"/>
                          </svg>
                        </button>
                      </form>
                    </li>
                    <li class="flex space-x-4 justify-between items-center ">
                      <span>trẻ em </span>
                      <form class=" flex space-x-4 bg-gray-500 px-5">
                        <button type="button" class="px-3 bg-gray-500" @click.prevent="decrease2()">
                          <svg class="w-3 h-3 text-gray-900 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 2">
                          <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M1 1h16"/>
                          </svg>
                        </button>
                        <span class="text-white">{{ counter2 }}</span>
                        <button type="button" class="px-3 bg-gray-500" @click.prevent="increase2()">
                          <svg class="w-3 h-3 text-gray-900 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                          <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 1v16M1 9h16"/>
                          </svg>
                        </button>
                      </form>
                    </li>
                    <li class="flex space-x-4 justify-between items-center">
                      <span>em bé </span>
                      <form class=" flex space-x-4 bg-gray-500 px-5">
                        <button type="button" class="px-3 bg-gray-500" @click.prevent="decrease3()">
                          <svg class="w-3 h-3 text-gray-900 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 2">
                          <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M1 1h16"/>
                          </svg>
                        </button>
                        <span class="text-white">{{ counter3 }}</span>
                        <button type="button" class="px-3 bg-gray-500" @click.prevent="increase3()">
                          <svg class="w-3 h-3 text-gray-900 dark:text-white" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                          <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 1v16M1 9h16"/>
                          </svg>
                        </button>
                      </form>
                    </li>
                </ul>
            </div>
          </div>
          <!--dropdown Hang vé-->
        <div>
          <div>
            <button class="flex space-x-5 gap-2 items-center justify-between text-white bg-gray-300/40 rounded-md ring-2 ring-gray-100/60  px-2 py-1" @click="isOpen2=!isOpen2">{{ Loai }}
              <svg class="w-5 h-5 text-white transition-transform duration-200" :class="{'rotate-180': isOpen}" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M6 9L12 15L18 9" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>
            <ul v-show="isOpen2" class=" space-y-4 absolute z-20 items-center px-2.5 pr-5 pb-4 bg-white rounded-md mt-2">
                <li v-for="(item, index) in Hangve" :key="index" @click="Loai=item.Loai"   >
                  <span v-if="Loai == item.Loai" class="text-blue-700">{{ item.Loai }} </span>
                  <span v-else >{{ item.Loai }} </span>
                </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    <div class="flex space-x-5">
      <!--div chon điểm đến đi, ngày-->
      <div>
        <!--Chọn điểm đếm điểm đi-->
        <div class="flex space-x-3  ">
          
            <div class="flex flex-col space-y-3">
              <span class=" text-white font-medium"> Điểm đi</span>
              <select v-model="FromDestination" class="ring-2 ring-slate-400 rounded-md">
                <option selected>Chọn điểm đi</option>
                <option v-for="(locates, index) in DiaDiem" :key="index" :value="locates.code">
                  {{ locates.airport_name}} ({{locates.code}})
                </option>
              </select>
            </div>
            <div class="flex flex-col space-y-3">
              <span class="text-white font-medium"> Điểm đến</span>
              <select v-model="ToDestination" class="ring-2 ring-slate-400 rounded-md " placeholder="Chọn điểm đến">
                <option selected>Chọn điểm đến</option>
                <option v-for="(locates, index) in DiaDiem" :key="index" :value="locates.code">
                  {{ locates.airport_name}} ({{locates.code}})
                </option>
              </select>

            </div>
          </div>
        </div>
        <!--Chọn ngày đi-->
        <div>
          <div class="flex space-x-2 items-end">
            <div class="flex flex-col space-y-2">
              <span class="text-white font-medium">Ngày khởi hành</span>
              <div class=""><vue-tailwind-datepicker v-model="dateValue" as-single input-classes="text-white bg-gray-300/40  px-4 rounded-md ring-2 ring-gray-200/50" :formatter="FormatDate" :disable-date="dDate"/></div>
            </div>
            <div class="flex flex-col space-y-2">

              <div>
                <input type="checkbox" v-model="checked" @change="CheckBox()" class="w-4 h-4 text-blue-700/50 bg-gray-100 border-gray-300 bord focus:ring-0 rounded-sm"> 
                <label for="checkbox" class="text-white font-medium"> Khứ hồi</label>  
              </div>
                
              <div class="relative">
                <div class="absolute inset-0 z-10 bg-black opacity-50 rounded-lg" v-show="KhuHoi" @click="KhuhoiClick()"></div>
                <div ><vue-tailwind-datepicker v-model="dateValue2" as-single input-classes="text-white bg-gray-300/40 px-4 rounded-md ring-2 ring-gray-200/50" :formatter="FormatDate" :disable-date="dDate"/></div>
              </div>
            </div>
            <div>
              <div></div>
              <button type="submit" class="text-white bg-blue-500 px-5 py-2 rounded-lg hover:bg-blue-600/90 focus:bg-blue-600/90" @click="DirectPage()">tìm kiếm</button>
            </div>
          </div>
          

        </div>
      </div>
    </div>
    <!--end div lớn-->
  </div>
  <AirportData @airport-data="AirportFetch" />

 



  </template>

  <script>
  import { ref } from 'vue';
  import bgIma from '@/assets/bg2.jpg';
  import AirportData from './ApiData/AirportData.vue';
  


  export default{
    

    data(){
      return {
        bgIma,
        counter1: 1,
        counter2: 0,
        counter3: 0,
        isOpen: false,
        isOpen2: false,
        KhuHoi:true,
        dateValue: ref(''),
        dateValue2: ref(''),
        FormatDate: ref({
          date: 'YYYY-MM-DD',
          month: 'MM'
        }),
        Hangve: [
          {Loai: 'Phổ Thông '},
          {Loai: 'Đặc biệt  '},
          {Loai: 'Thương gia'},
          {Loai: 'Hạng Nhất '},
        ],
        Loai : 'Phổ Thông',
        DiaDiem: [
          
        ],
     
       

      };
    

    },
    components:{
      AirportData,
    },
    methods: {
      decrease1(){
        if(this.counter1 >1){
          this.counter1--;
        }
      
      },
      increase1(){
        this.counter1++;
      }, 
      decrease2(){
        if(this.counter2 >0){
          this.counter2--;
        }
      },
      increase2(){
        this.counter2++;
      },
      decrease3(){
        if(this.counter3 >0){
          this.counter3--;     
        }
      },
      increase3(){
        this.counter3++;
      },
      CheckBox(){
        
        this.KhuHoi= !this.checked;
      },
      KhuhoiClick(){
        
        this.KhuHoi = false;
        this.checked = true;
      },
      AirportFetch(users){
        this.DiaDiem = users;

      },
      dDate(date) {
      const today = new Date()
      today.setHours(0, 0, 0, 0) // đưa về 00:00 để so sánh chỉ theo ngày

      return date < today    
  },
     
      DirectPage(){
        if(!this.ToDestination && !this.FromDestination ){
          alert('vui lòng chọn điểm đến điểm đi');
          return;
        }
        if(!this.dateValue ){
          alert('vui lòng chọn ngày khởi hành');
          return;
        }
        if(!this.KhuHoi){
          if(!this.dateValue2 ){
          alert('vui lòng chọn ngày khứ hồi');
          return;
        }
        }
        const IdFrom = this.DiaDiem.find(item => item.code === this.FromDestination);
        const IdTo = this.DiaDiem.find(item => item.code === this.ToDestination);
        sessionStorage.setItem('IdFrom', JSON.stringify(IdFrom));
        sessionStorage.setItem('IdTo', JSON.stringify(IdTo));
          this.$router.push({
          path: '/About',
          query: {
          from: this.FromDestination,       
          to: this.ToDestination,         
          date: this.dateValue,
          returnDate: this.dateValue2,
          ticketClass: this.Loai,
          adult: this.counter1,
          child: this.counter2,
          baby: this.counter3,
        },
        });
      }
    
    },
    mounted(){
      

    }
    
  }
  </script>

  <style>

  </style>