<template>
  <div class="user-manager">
    <h1 class="title">Quản lý Người dùng</h1>

    <!-- Form thêm người dùng -->
    <div class="add-user-form">
      <input v-model="newUser.name" placeholder="Nhập tên..." />
      <input v-model="newUser.age" type="number" placeholder="Nhập tuổi..." />
      <button @click="addUser">➕ Thêm</button>
    </div>

    <!-- Thanh tìm kiếm -->
    <div class="search-bar">
      <input v-model="searchQuery" type="text" placeholder="🔍 Tìm kiếm người dùng..." class="search-input" />
    </div>

    <!-- Bảng danh sách người dùng -->
    <div class="table-container">
      <table class="user-table">
        <thead>
          <tr>
            <th @click="sortBy('id')">ID</th>
            <th @click="sortBy('name')">Tên</th>
            <th @click="sortBy('age')">Tuổi</th>
            <th @click="sortBy('mssv')">Mã Sinh Viên</th>
            <th>Thao tác</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in paginatedUsers" :key="user.id">
            <td>{{ user.id }}</td>

            <td v-if="editingUser !== user">{{ user.name }}</td>
            <td v-if="editingUser === user">
              <input v-model="editedName" />
            </td>

            <td v-if="editingUser !== user">{{ user.age }}</td>
            <td v-if="editingUser === user">
              <input v-model="editedAge" type="number" />
            </td>

            <td v-if="editingUser !== user">{{ user.mssv }}</td>
            <td v-if="editingUser === user">
              <input v-model="editedAge" type="number" />
            </td>

            <td>
              <button v-if="editingUser !== user" @click="startEdit(user)" class="edit-btn">✏️</button>
              <button v-if="editingUser === user" @click="saveEdit()" class="save-btn">💾 Lưu</button>
              <button v-if="editingUser === user" @click="cancelEdit()" class="cancel-btn">❌ Hủy</button>
              <button class="delete-btn" @click="deleteUser(user.id)">🗑</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Phân trang -->
    <div class="pagination">
      <button @click="prevPage" :disabled="currentPage === 1">⬅ Trước</button>
      <span>Trang {{ currentPage }} / {{ totalPages }}</span>
      <button @click="nextPage" :disabled="currentPage === totalPages">Tiếp ➡</button>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "UserManager",
  data() {
    return {
      searchQuery: "",
      users: [],
      sortColumn: "",
      sortOrder: "asc",
      currentPage: 1,
      perPage: 5,
      apiUrl: "https://67da5ef435c87309f52c1950.mockapi.io/api/users",

      // Dữ liệu để chỉnh sửa người dùng
      editingUser: null,
      editedName: "",
      editedAge: "",

      // Dữ liệu để thêm người dùng
      newUser: {
        name: "",
        age: "",
      },
    };
  },
  computed: {
    filteredUsers() {
      return this.users.filter((user) =>
        Object.values(user).some((value) =>
          String(value).toLowerCase().includes(this.searchQuery.toLowerCase())
        )
      );
    },
    sortedUsers() {
      if (!this.sortColumn) return this.filteredUsers;
      return [...this.filteredUsers].sort((a, b) => {
        let modifier = this.sortOrder === "asc" ? 1 : -1;
        return a[this.sortColumn] > b[this.sortColumn] ? modifier : -modifier;
      });
    },
    paginatedUsers() {
      let start = (this.currentPage - 1) * this.perPage;
      return this.sortedUsers.slice(start, start + this.perPage);
    },
    totalPages() {
      return Math.ceil(this.sortedUsers.length / this.perPage);
    },
  },
  mounted() {
    this.fetchUsers();
  },
  methods: {
    async fetchUsers() {
      try {
        const response = await axios.get(this.apiUrl);
        this.users = response.data;
      } catch (error) {
        console.error("Lỗi khi lấy dữ liệu người dùng:", error);
      }
    },

    // XÓA NGƯỜI DÙNG
    async deleteUser(id) {
      if (confirm("Bạn có chắc chắn muốn xóa người dùng này?")) {
        try {
          await axios.delete(`${this.apiUrl}/${id}`);
          this.users = this.users.filter((user) => user.id !== id);
          alert("Xóa người dùng thành công!");
        } catch (error) {
          console.error("Lỗi khi xóa người dùng:", error);
          alert("Xóa thất bại!");
        }
      }
    },

    // BẮT ĐẦU SỬA
    startEdit(user) {
      this.editingUser = user;
      this.editedName = user.name;
      this.editedAge = user.age;
    },

    // LƯU DỮ LIỆU SAU KHI SỬA
    async saveEdit() {
      if (!this.editingUser) return;

      const updatedUser = {
        name: this.editedName,
        age: this.editedAge
      };

      try {
        await axios.put(`${this.apiUrl}/${this.editingUser.id}`, updatedUser);
        this.editingUser.name = this.editedName;
        this.editingUser.age = this.editedAge;
        this.editingUser = null;
        alert("Cập nhật thành công!");
      } catch (error) {
        console.error("Lỗi khi cập nhật người dùng:", error);
        alert("Cập nhật thất bại!");
      }
    },

    cancelEdit() {
      this.editingUser = null;
    },

    // THÊM NGƯỜI DÙNG
    async addUser() {
      if (!this.newUser.name || !this.newUser.age) {
        alert("Vui lòng nhập đầy đủ thông tin!");
        return;
      }

      try {
        const response = await axios.post(this.apiUrl, this.newUser);
        this.users.push(response.data);
        this.newUser.name = "";
        this.newUser.age = "";
        alert("Thêm người dùng thành công!");
      } catch (error) {
        console.error("Lỗi khi thêm người dùng:", error);
        alert("Thêm thất bại!");
      }
    },

    sortBy(column) {
      if (this.sortColumn === column) {
        this.sortOrder = this.sortOrder === "asc" ? "desc" : "asc";
      } else {
        this.sortColumn = column;
        this.sortOrder = "asc";
      }
    },

    prevPage() {
      if (this.currentPage > 1) this.currentPage--;
    },
    nextPage() {
      if (this.currentPage < this.totalPages) this.currentPage++;
    },
  },
};
</script>

<style scoped>
.user-manager {
  max-width: 800px;
  margin: 20px auto;
  padding: 20px;
  background: #f9f9f9;
  border-radius: 10px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.title {
  font-size: 24px;
  color: #333;
  margin-bottom: 15px;
}

.add-user-form {
  display: flex;
  gap: 10px;
  justify-content: center;
  margin-bottom: 15px;
}

.add-user-form input {
  padding: 8px;
  width: 150px;
  border: 1px solid #ddd;
  border-radius: 5px;
}

.add-user-form button {
  background: #28a745;
  color: white;
  padding: 8px 15px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

.add-user-form button:hover {
  background: #218838;
}

/* Thanh tìm kiếm */
.search-bar {
  margin-bottom: 15px;
}

.search-input {
  padding: 8px;
  width: 100%;
  max-width: 300px;
  border: 1px solid #ddd;
  border-radius: 5px;
}

/* Bảng người dùng */
.table-container {
  overflow-x: auto;
}

.user-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 10px;
  background: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.user-table th, .user-table td {
  padding: 10px;
  text-align: center;
  border-bottom: 1px solid #ddd;
}

.user-table th {
  background: #007bff;
  color: white;
  cursor: pointer;
}

.user-table th:hover {
  background: #0056b3;
}

.user-table tr:hover {
  background: #f1f1f1;
}

/* Nút thao tác */
button {
  padding: 5px 10px;
  border: none;
  border-radius: 5px;
  cursor: pointer;
}

.edit-btn {
  background: #ffc107;
  color: white;
}

.edit-btn:hover {
  background: #e0a800;
}

.save-btn {
  background: #17a2b8;
  color: white;
}

.save-btn:hover {
  background: #138496;
}

.cancel-btn {
  background: #dc3545;
  color: white;
}

.cancel-btn:hover {
  background: #c82333;
}

.delete-btn {
  background: #dc3545;
  color: white;
}

.delete-btn:hover {
  background: #c82333;
}

/* Phân trang */
.pagination {
  margin-top: 15px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
}

.pagination button {
  background: #007bff;
  color: white;
  padding: 8px 12px;
  border-radius: 5px;
}

.pagination button:disabled {
  background: #ccc;
  cursor: not-allowed;
}

</style>
