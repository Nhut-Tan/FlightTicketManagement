<template>
  <div class="admin-container">
    <!-- Header phía trên -->
    <HeaderAdmin />

    <div class="main-layout">
      <!-- Sidebar bên trái -->
      <SidebarAdmin :selectedMenu="selectedMenu" @menu-select="selectedMenu = $event" />

      <!-- Nội dung chính bên phải -->
      <div class="content-area">
        <component :is="selectedComponent"></component>
      </div>
    </div>
  </div>
</template>

<script>
import UserManager from "@/components/Admin/UserManager.vue";


export default {
  components: { },
  data() {
    return {

    };
  },
  computed: {
    selectedComponent() {
      const components = {
        users: UserManager,
      };
      return components[this.selectedMenu]
    },
  },
};
</script>

<style scoped>
.admin-container {
  display: flex;
  flex-direction: column;
  height: 100vh;
  width: 100%;
}

/* Kết hợp Sidebar + Content theo hàng ngang */
.main-layout {
  display: flex;
  flex: 1;
}

/* Nội dung chính bên phải */
.content-area {
  flex: 1;
  padding: 20px;
  overflow-y: auto;
}
</style>
