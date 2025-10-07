<template>
  <div class="wrapper">
    <div class="card">
      <div class="card-header">
        <h1 class="title">Detail User</h1>

        <div class="actions">
          <nuxt-link to="/users" class="btn btn-add">&larr; Kembali</nuxt-link>
        </div>
      </div>

      <div v-if="loading" class="loading">
        <div class="spinner"></div>
        <div>Loading...</div>
      </div>

      <div v-else>
        <div v-if="error" class="error">{{ error }}</div>

        <div v-else-if="user" class="card-body">
          <table class="detail-table">
            <tr>
              <th>ID</th>
              <td>{{ user.id }}</td>
            </tr>
            <tr>
              <th>Nama</th>
              <td>{{ user.name }}</td>
            </tr>
            <tr>
              <th>Email</th>
              <td>{{ user.email }}</td>
            </tr>
            <tr>
              <th>Roles</th>
              <td>
                <span v-if="user.roles && user.roles.length">
                  <span
                    v-for="role in user.roles"
                    :key="role.id"
                    class="badge"
                  >
                    {{ role.name }}
                  </span>
                </span>
                <span v-else>-</span>
              </td>
            </tr>
            <tr>
              <th>Dibuat</th>
              <td>{{ user.created_at || '-' }}</td>
            </tr>
          </table>

          <div class="action-row">
            <nuxt-link :to="`/users/${user.id}/edit`" class="btn btn-edit">Edit</nuxt-link>
            <nuxt-link to="/users" class="btn btn-delete">Kembali</nuxt-link>
          </div>
        </div>

        <div v-else class="empty">
          <p>User tidak ditemukan...</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script src="@/assets/js/users/detail.js"></script>

<style scoped src="@/assets/css/users/detail.css"></style>
