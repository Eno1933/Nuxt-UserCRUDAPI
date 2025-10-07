<template>
  <div class="wrapper">
    <div class="card">
      <div class="card-header">
        <h1 class="title">Edit User</h1>
        <nuxt-link to="/users" class="btn btn-back">← Kembali</nuxt-link>
      </div>

      <div v-if="loading" class="loading">
        <div class="spinner"></div>
        <div>Memuat data...</div>
      </div>

      <div v-else>
        <div v-if="error" class="alert error">{{ error }}</div>

        <div v-else-if="form" class="card-body">
          <form @submit.prevent="updateUser" class="form">
            <label class="field">
              <span class="label">Name</span>
              <input v-model="form.name" type="text" class="input" placeholder="Nama lengkap" />
            </label>

            <label class="field">
              <span class="label">Email</span>
              <input v-model="form.email" type="email" class="input" placeholder="email@contoh.com" />
            </label>

            <label class="field">
              <span class="label">Password</span>
              <input v-model="form.password" type="password" class="input" placeholder="Kosongkan jika tidak ganti" />
              <small class="hint">Kosongkan jika tidak ingin mengubah password.</small>
            </label>

            <!-- ✅ Ganti select biasa dengan vue-multiselect -->
            <label class="field">
              <span class="label">Roles</span>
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
                class="input-multiselect"
              />
              <small class="hint">Kamu bisa memilih lebih dari satu role.</small>
            </label>

            <div class="form-actions">
              <button type="submit" class="btn btn-add" :disabled="submitting">
                <span v-if="submitting" class="spinner-sm"></span>
                <span v-else>Update</span>
              </button>
              <nuxt-link to="/users" class="btn btn-cancel">Batal</nuxt-link>
            </div>

            <div v-if="message" :class="['alert', messageType]">{{ message }}</div>
          </form>
        </div>

        <div v-else class="empty">
          <p>Data user tidak ditemukan...</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script src="@/assets/js/users/edit.js"></script>
<style scoped src="@/assets/css/users/edit.css"></style>
