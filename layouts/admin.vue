<template>
  <div class="admin-layout d-flex">
    <!-- Sidebar -->
    <Sidebar class="sidebar" />

    <!-- Area utama -->
    <div class="main flex-grow-1 d-flex flex-column">
      <!-- Navbar atas -->
      <Navbar class="navbar-top" />

      <!-- Konten halaman -->
      <main class="content flex-grow-1 p-4">
        <div class="content-wrapper shadow-sm bg-white rounded-4 p-4">
          <Nuxt />
        </div>
      </main>
    </div>
  </div>
</template>

<script>
import Sidebar from '~/components/Sidebar.vue'
import Navbar from '~/components/Navbar.vue'

export default {
  components: { Sidebar, Navbar },
}
</script>

<style scoped>
/* Layout dasar */
.admin-layout {
  min-height: 100vh;
  background-color: #f0f2f5;
  overflow: hidden;
}

/* Sidebar */
.sidebar {
  width: 250px;
  background-color: #212529;
  color: white;
  position: fixed;
  left: 0;
  top: 0;
  height: 100vh;
  z-index: 1030;
  transition: all 0.3s ease;
}

/* Area utama (kanan) */
.main {
  margin-left: 250px;
  min-height: 100vh;
  background-color: #f8f9fa;
  transition: all 0.3s ease;
}

/* Navbar */
.navbar-top {
  position: sticky;
  top: 0;
  z-index: 1020;
  background-color: #fff;
  border-bottom: 1px solid #dee2e6;
}

/* Konten utama */
.content {
  flex-grow: 1;
  overflow-y: auto;
  background-color: #f8f9fa;
}

/* Wrapper konten (agar tiap halaman terlihat seperti kartu putih) */
.content-wrapper {
  min-height: calc(100vh - 100px);
  border: 1px solid #e9ecef;
}

/* Responsif */
@media (max-width: 992px) {
  .sidebar {
    left: -250px;
  }

  .sidebar.active {
    left: 0;
  }

  .main {
    margin-left: 0;
  }
}

/* Smooth scroll */
.content {
  scroll-behavior: smooth;
}

/* Scrollbar lembut */
.content::-webkit-scrollbar {
  width: 6px;
}
.content::-webkit-scrollbar-thumb {
  background-color: rgba(0, 0, 0, 0.2);
  border-radius: 3px;
}
</style>
