<template>
  <div class="edit-user-page">
    <div class="card border-0 shadow-lg rounded-4 overflow-hidden">
      <!-- Header -->
      <div
        class="card-header bg-gradient-primary text-white d-flex flex-column flex-md-row justify-content-between align-items-md-center p-4"
      >
        <div class="mb-3 mb-md-0">
          <h1 class="h4 fw-bold mb-1">✏️ Edit User</h1>
          <small class="text-light opacity-75">
            Ubah informasi pengguna dan peran yang dimiliki
          </small>
        </div>

        <nuxt-link
          to="/users"
          class="btn btn-light btn-sm fw-semibold rounded-pill shadow-sm px-3"
        >
          ← Kembali
        </nuxt-link>
      </div>

      <!-- Loading -->
      <div v-if="loading" class="d-flex flex-column align-items-center py-5 bg-light-subtle">
        <div class="spinner-border text-primary mb-3" role="status"></div>
        <p class="text-muted mb-0">Memuat data pengguna...</p>
      </div>

      <!-- Error -->
      <div
        v-else-if="error"
        class="alert alert-danger rounded-3 shadow-sm m-4"
        role="alert"
      >
        {{ error }}
        <div class="mt-3">
          <nuxt-link to="/users" class="btn btn-outline-secondary rounded-pill shadow-sm px-3">
            ← Kembali ke Daftar User
          </nuxt-link>
        </div>
      </div>

      <!-- Form -->
      <div v-else-if="form" class="card-body bg-light-subtle p-4">
        <div
          v-if="message"
          :class="[
            'alert',
            messageType === 'success' ? 'alert-success' : 'alert-danger',
            'rounded-3',
            'shadow-sm',
            'mb-4'
          ]"
        >
          {{ message }}
        </div>

        <form @submit.prevent="updateUser" class="form">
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
              placeholder="Kosongkan jika tidak ingin mengubah"
            />
            <small class="text-secondary fst-italic">
              Kosongkan jika tidak ingin mengubah password.
            </small>
          </div>

          <!-- Roles -->
          <div class="mb-3">
            <label class="form-label fw-semibold">Roles</label>
            <Multiselect
              v-model="selectedRoles"
              :options="allRoles"
              :multiple="true"
              :close-on-select="false"
              :clear-on-select="false"
              :preserve-search="true"
              placeholder="Pilih role..."
              label="name"
              track-by="id"
              class="shadow-sm rounded-3 border-0"
            />
            <small class="text-secondary fst-italic">
              Kamu bisa memilih lebih dari satu role.
            </small>
          </div>

          <!-- Tombol Aksi -->
          <div class="d-flex flex-wrap gap-2 mt-4">
            <button
              type="submit"
              class="btn btn-primary rounded-pill shadow-sm px-4"
              :disabled="submitting"
            >
              <span v-if="submitting" class="spinner-border spinner-border-sm me-1"></span>
              <span v-if="!submitting">💾 Update</span>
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

      <!-- Data kosong -->
      <div v-else class="text-center text-muted py-5">
        <i class="bi bi-person-x display-5 d-block mb-3"></i>
        <p class="fs-5 mb-1">Data user tidak ditemukan</p>
        <nuxt-link
          to="/users"
          class="btn btn-outline-secondary rounded-pill shadow-sm px-3"
        >
          ← Kembali ke Daftar User
        </nuxt-link>
      </div>
    </div>
  </div>
</template>

<script>
import logic from '@/assets/js/users/edit.js'

export default {
  ...logic,
  layout: 'admin', // ✅ gunakan layout admin
}
</script>

<style scoped>
/* 🌈 Gradasi header */
.bg-gradient-primary {
  background: linear-gradient(90deg, #007bff, #0056d2);
}

/* Wrapper */
.edit-user-page {
  padding: 1.5rem;
  background-color: #f8f9fa;
  min-height: 100vh;
}

/* Card */
.card {
  border-radius: 1rem;
  backdrop-filter: blur(6px);
}

/* Input */
.form-control {
  transition: all 0.25s ease;
}
.form-control:focus {
  box-shadow: 0 0 0 0.25rem rgba(0, 123, 255, 0.25);
}

/* Multiselect */
.multiselect {
  border-radius: 0.75rem;
  background-color: #fff;
  padding: 0.25rem 0.5rem;
}

/* Tombol */
.btn {
  font-weight: 500;
  transition: all 0.2s ease-in-out;
}
.btn:hover {
  transform: translateY(-1px);
}

/* Alert lembut */
.alert {
  font-weight: 500;
  transition: all 0.3s ease;
}

/* Loading state */
.spinner-border {
  width: 2rem;
  height: 2rem;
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
