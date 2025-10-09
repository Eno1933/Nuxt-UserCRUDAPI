<template>
  <div class="user-detail-page">
    <div class="card border-0 shadow-lg rounded-4 overflow-hidden">
      <!-- Header -->
      <div
        class="card-header bg-gradient-primary text-white d-flex flex-column flex-md-row justify-content-between align-items-md-center p-4"
      >
        <div class="mb-3 mb-md-0">
          <h1 class="h4 fw-bold mb-1">👤 Detail User</h1>
          <small class="text-light opacity-75">
            Informasi lengkap pengguna dan peran yang dimilikinya
          </small>
        </div>

        <nuxt-link
          to="/users"
          class="btn btn-light btn-sm fw-semibold rounded-pill shadow-sm px-3"
        >
          ← Kembali
        </nuxt-link>
      </div>

      <!-- Body -->
      <div class="card-body bg-light-subtle p-4">
        <!-- Loading -->
        <div v-if="loading" class="text-center py-5">
          <div class="spinner-border text-primary mb-3"></div>
          <div class="fw-semibold text-secondary">Memuat data pengguna...</div>
        </div>

        <!-- Error -->
        <div
          v-else-if="error"
          class="alert alert-danger rounded-3 shadow-sm text-center fw-semibold"
        >
          {{ error }}
        </div>

        <!-- Data User -->
        <div v-else-if="user">
          <div class="table-responsive">
            <table class="table table-borderless align-middle">
              <tbody>
                <tr>
                  <th class="text-secondary fw-semibold" width="180">🆔 ID</th>
                  <td>{{ user.id }}</td>
                </tr>
                <tr>
                  <th class="text-secondary fw-semibold">👤 Nama</th>
                  <td>{{ user.name }}</td>
                </tr>
                <tr>
                  <th class="text-secondary fw-semibold">✉️ Email</th>
                  <td>{{ user.email }}</td>
                </tr>
                <tr>
                  <th class="text-secondary fw-semibold">🔖 Roles</th>
                  <td>
                    <template v-if="user.roles && user.roles.length">
                      <span
                        v-for="role in user.roles"
                        :key="role.id"
                        class="badge bg-primary-subtle text-primary fw-semibold me-1 mb-1"
                      >
                        {{ role.name }}
                      </span>
                    </template>
                    <template v-else>
                      <span class="text-muted fst-italic">Tidak ada role</span>
                    </template>
                  </td>
                </tr>
                <tr>
                  <th class="text-secondary fw-semibold">📅 Dibuat</th>
                  <td>{{ user.created_at || '-' }}</td>
                </tr>
              </tbody>
            </table>
          </div>

          <!-- Aksi -->
          <div class="d-flex flex-wrap gap-2 mt-4">
            <nuxt-link
              :to="`/users/${user.id}/edit`"
              class="btn btn-primary rounded-pill shadow-sm px-4"
            >
              ✏️ Edit
            </nuxt-link>

            <nuxt-link
              to="/users"
              class="btn btn-outline-secondary rounded-pill shadow-sm px-4"
            >
              ← Kembali
            </nuxt-link>
          </div>
        </div>

        <!-- Jika user kosong -->
        <div v-else class="text-center py-5">
          <div class="fw-semibold text-secondary mb-2">Data user tidak ditemukan</div>
          <nuxt-link
            to="/users"
            class="btn btn-outline-primary rounded-pill shadow-sm px-4"
          >
            Kembali ke Daftar User
          </nuxt-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import logic from '@/assets/js/users/detail.js'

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

/* Wrapper */
.user-detail-page {
  padding: 1.5rem;
  background-color: #f8f9fa;
  min-height: 100vh;
}

/* Card tampilan modern */
.card {
  border: none;
  border-radius: 1rem;
  backdrop-filter: blur(8px);
  overflow: hidden;
}

/* Table */
.table th {
  width: 200px;
  font-weight: 600;
  color: #6c757d;
  vertical-align: middle;
}
.table td {
  color: #212529;
}

/* Badges */
.badge {
  font-size: 0.85rem;
  border-radius: 0.5rem;
  padding: 0.4em 0.8em;
}

/* Tombol */
.btn {
  transition: all 0.2s ease;
  font-weight: 500;
}
.btn:hover {
  transform: translateY(-1px);
}

/* Responsif */
@media (max-width: 768px) {
  .card-header {
    flex-direction: column !important;
    align-items: flex-start !important;
    gap: 0.8rem;
  }

  .table th {
    width: 140px;
  }
}
</style>
