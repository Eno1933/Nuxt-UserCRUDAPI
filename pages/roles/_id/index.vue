<template>
  <div class="wrapper">
    <div class="card">
      <div class="card-header">
        <h1 class="title">Detail Role</h1>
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

        <div v-else-if="role" class="card-body">
          <table class="detail-table">
            <tr><th>ID</th><td>{{ role.id }}</td></tr>
            <tr><th>Name</th><td>{{ role.name }}</td></tr>
            <tr><th>Created</th><td>{{ role.created_at || '-' }}</td></tr>
          </table>

          <div class="action-row">
            <nuxt-link :to="`/roles/${role.id}/edit`" class="btn btn-edit">Edit</nuxt-link>
            <button @click="deleteRole(role.id)" class="btn btn-delete">Delete</button>
          </div>
        </div>

        <div v-else class="empty">
          <p>Role tidak ditemukan...</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script src="@/assets/js/roles/detail.js"></script>
<style src="@/assets/css/roles/detail.css" scoped></style>
