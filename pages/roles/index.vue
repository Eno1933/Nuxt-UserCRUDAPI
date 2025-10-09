<template>
  <div class="roles-page">
    <!-- Card utama -->
    <div class="card border-0 shadow-lg rounded-4 overflow-hidden">
      <!-- Header -->
      <div
        class="card-header bg-gradient-primary text-white d-flex flex-column flex-md-row justify-content-between align-items-md-center p-4"
      >
        <div class="mb-3 mb-md-0">
          <h1 class="h4 fw-bold mb-1">
            🧩 Daftar Roles
          </h1>
          <small class="text-light opacity-75">
            Kelola peran dan hak akses pengguna sistem
          </small>
        </div>

        <div class="d-flex align-items-center gap-2 flex-wrap justify-content-end">
          <input
            v-model="q"
            type="search"
            placeholder="🔍 Cari nama role..."
            class="form-control form-control-sm shadow-sm border-0 rounded-pill px-3"
            style="width: 260px"
            @input="onSearch"
          />
          <nuxt-link
            to="/roles/create"
            class="btn btn-light btn-sm fw-semibold rounded-pill shadow-sm px-3"
          >
            + Tambah Role
          </nuxt-link>
        </div>
      </div>

      <!-- Loading -->
      <div v-if="loading" class="d-flex flex-column align-items-center py-5 bg-light-subtle">
        <div class="spinner-border text-primary mb-3" role="status"></div>
        <p class="text-muted mb-0">Memuat data role...</p>
      </div>

      <!-- Error -->
      <div
        v-else-if="error"
        class="alert alert-danger rounded-3 shadow-sm m-4"
        role="alert"
      >
        {{ error }}
      </div>

      <!-- Table -->
      <div v-else class="card-body bg-light-subtle">
        <div v-if="filteredRoles.length">
          <div class="table-responsive rounded-3 shadow-sm">
            <table class="table table-hover align-middle mb-0">
              <thead class="table-primary text-secondary fw-semibold">
                <tr>
                  <th class="text-center" width="60">#</th>
                  <th>Nama Role</th>
                  <th>Users</th>
                  <th class="text-center" width="180">Aksi</th>
                </tr>
              </thead>

              <tbody>
                <tr
                  v-for="(role, i) in filteredRoles"
                  :key="role.id"
                  class="align-middle"
                >
                  <td class="text-center fw-bold text-muted">{{ i + 1 }}</td>

                  <td>
                    <nuxt-link
                      :to="`/roles/${role.id}`"
                      class="fw-semibold text-decoration-none text-primary"
                    >
                      {{ role.name }}
                    </nuxt-link>
                  </td>

                  <!-- Daftar user dalam role -->
                  <td>
                    <template v-if="role.users && role.users.length">
                      <span
                        v-for="user in role.users"
                        :key="user.id"
                        class="badge bg-secondary-subtle text-dark me-1 mb-1"
                      >
                        {{ user.name }}
                      </span>
                    </template>
                    <span v-else class="text-muted">-</span>
                  </td>

                  <td class="text-center">
                    <div class="d-flex justify-content-center gap-2 flex-wrap">
                      <nuxt-link
                        :to="`/roles/${role.id}/edit`"
                        class="btn btn-outline-primary btn-sm rounded-pill px-3"
                        title="Edit"
                      >
                        <i class="bi bi-pencil-square me-1"></i> Edit
                      </nuxt-link>
                      <button
                        @click="deleteRole(role.id)"
                        class="btn btn-outline-danger btn-sm rounded-pill px-3"
                        title="Hapus"
                      >
                        <i class="bi bi-trash me-1"></i> Hapus
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Empty state -->
        <div v-else class="text-center text-muted py-5">
          <i class="bi bi-inbox display-5 d-block mb-3"></i>
          <p class="fs-5 mb-1">Tidak ada role ditemukan</p>
          <p class="small text-secondary mb-0">Coba ubah kata pencarian kamu</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import logic from '@/assets/js/roles/index.js'

export default {
  ...logic,
  layout: 'admin', // gunakan layout admin (Sidebar + Navbar)
}
</script>

<style scoped>
/* 🌈 Gradasi header */
.bg-gradient-primary {
  background: linear-gradient(90deg, #007bff, #0056d2);
}

/* Hover table lebih halus */
.table-hover tbody tr:hover {
  background-color: #f3f6ff;
  transition: background-color 0.2s ease;
}

/* Badge user dalam role */
.badge {
  font-weight: 500;
  padding: 0.4em 0.6em;
  border-radius: 0.5rem;
  background-color: #e8e9ec;
}

/* Card transparan elegan */
.card {
  backdrop-filter: blur(6px);
  border-radius: 1rem;
  overflow: hidden;
  border: none;
}

/* Tombol animasi lembut */
.btn {
  font-weight: 500;
  transition: all 0.2s ease;
}
.btn:hover {
  transform: translateY(-1px);
}

/* Responsif header */
@media (max-width: 768px) {
  .card-header {
    flex-direction: column !important;
    align-items: flex-start !important;
    gap: 0.8rem;
  }
  .card-header input {
    width: 100% !important;
  }
}

/* Wrapper halaman */
.roles-page {
  padding: 1.5rem;
  background-color: #f8f9fa;
  min-height: 100vh;
}
</style>
