<template>
  <div class="wrapper">
    <div class="card">
      <div class="card-header">
        <h1 class="title">Edit Role</h1>
        <div class="actions">
          <nuxt-link to="/roles" class="btn btn-add">&larr; Kembali</nuxt-link>
        </div>
      </div>

      <div v-if="loading" class="loading">
        <div class="spinner"></div>
        <div>Loading...</div>
      </div>

      <div v-else>
        <div v-if="error" class="error">{{ error }}</div>

        <div v-else-if="form" class="card-body">
          <form @submit.prevent="updateRole" class="form">
            <label class="field">
              <span class="label">Name</span>
              <input
                v-model="form.name"
                type="text"
                class="input"
                placeholder="Nama role"
              />
            </label>

            <div class="form-actions">
              <button type="submit" class="btn btn-edit">Update</button>
              <nuxt-link to="/roles" class="btn btn-delete">Batal</nuxt-link>
            </div>
          </form>
        </div>

        <div v-else class="empty">
          <p>Data role tidak ditemukan...</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script src="@/assets/js/roles/edit.js"></script>

<style src="@/assets/css/roles/edit.css" scoped></style>
