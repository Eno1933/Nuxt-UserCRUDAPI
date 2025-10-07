<template>
  <div class="wrapper">
    <div class="card">
      <div class="card-header">
        <h1 class="title">Tambah Role</h1>
        <div class="actions">
          <nuxt-link to="/roles" class="btn btn-add">&larr; Kembali</nuxt-link>
        </div>
      </div>

      <div class="card-body">
        <form @submit.prevent="createRole" class="form">
          <label class="field">
            <span class="label">Name</span>
            <input
              v-model="form.name"
              type="text"
              placeholder="Nama role"
              class="input"
            />
          </label>

          <div class="form-actions">
            <button type="submit" class="btn btn-add">Simpan</button>
            <nuxt-link to="/roles" class="btn btn-delete">Batal</nuxt-link>
          </div>

          <div v-if="message" :class="['alert', messageType]">
            {{ message }}
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script src="@/assets/js/roles/create.js"></script>

<style scoped src="@/assets/css/roles/create.css"></style>
