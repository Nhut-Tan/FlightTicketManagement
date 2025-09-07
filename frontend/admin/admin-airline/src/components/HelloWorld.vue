<template>
  <div class="admin-container">
    <!-- Sidebar -->
    <aside class="sidebar">
      <div class="logo">✈️ AirTicket Admin</div>
      <div class="user-info">
        <img src="@/assets/logo1.jpg" alt="User Avatar" class="avatar" />
        <p>Thái Nguyễn Thành Tài</p>
      </div>
      <nav>
        <ul>
          <li :class="{ active: selectedMenu === 'dashboard' }" @click="selectedMenu = 'dashboard'">📊 Dashboard</li>
          <li :class="{ active: selectedMenu === 'tickets' }" @click="selectedMenu = 'tickets'">🎫 Quản lý vé</li>
        </ul>
      </nav>
    </aside>

    <!-- Main Content -->
    <main class="content">
      <h1>{{ pageTitle }}</h1>
      <div v-if="selectedMenu === 'dashboard'">
        <p>Chào mừng đến với trang Dashboard!</p>
      </div>
      <div v-if="selectedMenu === 'tickets'">
        <p>Quản lý vé máy bay tại đây.</p>
      </div>
    </main>
  </div>
</template>

<script>
export default {
  data() {
    return {
      selectedMenu: 'dashboard'
    };
  },
  computed: {
    pageTitle() {
      return this.selectedMenu === 'dashboard' ? 'Dashboard' : 'Quản lý vé';
    }
  }
};
</script>

<style scoped>
.admin-container {
  display: flex;
  height: 100vh;
}

.sidebar {
  width: 250px;
  background: #2c3e50;
  color: white;
  padding: 20px;
  display: flex;
  flex-direction: column;
}

.logo {
  font-size: 20px;
  font-weight: bold;
  text-align: center;
  margin-bottom: 20px;
}

.user-info {
  text-align: center;
  margin-bottom: 20px;
}

.avatar {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  margin-bottom: 10px;
}

nav ul {
  list-style: none;
  padding: 0;
}

nav li {
  padding: 10px;
  cursor: pointer;
  transition: 0.3s;
}

nav li:hover, .active {
  background: #34495e;
}

.content {
  flex: 1;
  padding: 20px;
}
</style>
