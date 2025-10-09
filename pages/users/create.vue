<template>
  <div class="create-user-page">
    <div class="card border-0 shadow-lg rounded-4 overflow-hidden">
      <!-- Header -->
      <div
        class="card-header bg-gradient-primary text-white d-flex flex-column flex-md-row justify-content-between align-items-md-center p-4"
      >
        <div class="mb-3 mb-md-0">
          <h1 class="h4 fw-bold mb-1">➕ Tambah User</h1>
          <small class="text-light opacity-75">
            Lengkapi informasi pengguna baru dan tentukan perannya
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
        <!-- Pesan sukses/gagal -->
        <div v-if="message" :class="['alert', messageType, 'rounded-3', 'shadow-sm', 'mb-4']">
          {{ message }}
        </div>

        <form @submit.prevent="createUser" class="form">
          <!-- Name -->
          <div class="mb-3">
            <label class="form-label fw-semibold">Nama Lengkap</label>
            <input
              v-model="form.name"
              type="text"
              class="form-control rounded-3 shadow-sm border-0"
              placeholder="Nama lengkap"
              required
            />
          </div>

          <!-- Email -->
          <div class="mb-3">
            <label class="form-label fw-semibold">Email</label>
            <input
              v-model="form.email"
              type="email"
              class="form-control rounded-3 shadow-sm border-0"
              placeholder="email@contoh.com"
              required
            />
          </div>

          <!-- Password -->
          <div class="mb-3">
            <label class="form-label fw-semibold">Password</label>
            <input
              v-model="form.password"
              type="password"
              class="form-control rounded-3 shadow-sm border-0"
              placeholder="Minimal 6 karakter"
            />
            <small class="text-secondary fst-italic">
              Kosongkan jika tidak ingin menyet password sekarang.
            </small>
          </div>

          <!-- Roles -->
          <div class="mb-3">
            <label class="form-label fw-semibold">Roles</label>
            <multiselect
              v-model="selectedRoles"
              :options="allRoles"
              :multiple="true"
              :close-on-select="false"
              :clear-on-select="false"
              :preserve-search="true"
              placeholder="Pilih role..."
              label="name"
              track-by="id"
              class="shadow-sm rounded-3"
            />
            <small class="text-secondary fst-italic">
              Kamu bisa memilih lebih dari satu role.
            </small>
          </div>

          <!-- Tombol Aksi -->
          <div class="d-flex flex-wrap gap-2 mt-4">
            <button
              :disabled="submitting"
              type="submit"
              class="btn btn-primary rounded-pill shadow-sm px-4"
            >
              <span v-if="submitting" class="spinner-border spinner-border-sm me-1"></span>
              <span v-if="!submitting">💾 Simpan</span>
              <span v-else> Menyimpan... </span>
            </button>

            <nuxt-link
              to="/users"
              class="btn btn-outline-secondary rounded-pill shadow-sm px-4"
            >
              Batal
            </nuxt-link>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import logic from '@/assets/js/users/create.js'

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
.create-user-page {
  padding: 1.5rem;
  background-color: #f8f9fa;
  min-height: 100vh;
}

/* Card halus dan elegan */
.card {
  backdrop-filter: blur(6px);
  border-radius: 1rem;
  overflow: hidden;
  border: none;
}

/* Input */
.form-control {
  transition: all 0.2s ease;
}
.form-control:focus {
  box-shadow: 0 0 0 0.25rem rgba(0, 123, 255, 0.25);
}

/* Multiselect lebih rapi */
.multiselect {
  border-radius: 0.75rem;
  background-color: #fff;
}

/* Tombol animasi lembut */
.btn {
  font-weight: 500;
  transition: all 0.2s ease;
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
}
</style>
