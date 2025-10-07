<template>
  <div class="wrapper">
    <div class="card">
      <div class="card-header">
        <h1 class="title">Tambah User</h1>
        <nuxt-link to="/users" class="btn btn-back">← Kembali</nuxt-link>
      </div>

      <div class="card-body">
        <div v-if="message" :class="['alert', messageType]">{{ message }}</div>

        <form @submit.prevent="createUser" class="form">
          <label class="field">
            <span class="label">Name</span>
            <input v-model="form.name" type="text" placeholder="Nama lengkap" />
          </label>

          <label class="field">
            <span class="label">Email</span>
            <input v-model="form.email" type="email" placeholder="email@contoh.com" />
          </label>

          <label class="field">
            <span class="label">Password</span>
            <input v-model="form.password" type="password" placeholder="Minimal 6 karakter" />
            <small class="hint">Kosongkan jika tidak ingin menyet password sekarang.</small>
          </label>

          <!-- ✅ Multi select modern -->
          <label class="field">
            <span class="label">Roles</span>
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
            />
            <small class="hint">Kamu bisa memilih lebih dari satu role.</small>
          </label>

          <div class="form-actions">
            <button :disabled="submitting" type="submit" class="btn btn-add">
              <span v-if="submitting" class="spinner-sm"></span>
              <span v-if="!submitting">Simpan</span>
              <span v-else> Menyimpan... </span>
            </button>

            <nuxt-link to="/users" class="btn btn-cancel">Batal</nuxt-link>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script src="@/assets/js/users/create.js"></script>
<style scoped src="@/assets/css/users/create.css"></style>
