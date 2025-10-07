<template>
  <div class="wrapper">
    <div class="card">
      <div class="card-header">
        <h1 class="title">Daftar Users</h1>

        <div class="actions">
          <input
            v-model="q"
            type="search"
            placeholder="Cari nama atau email..."
            class="search"
            @input="onSearch"
          />

          <nuxt-link to="/users/create" class="btn btn-add">
            + Tambah User
          </nuxt-link>
        </div>
      </div>

      <div v-if="loading" class="loading">
        <div class="spinner"></div>
        <div>Loading...</div>
      </div>

      <div v-else>
        <div v-if="error" class="error">{{ error }}</div>

        <div v-else>
          <div class="table-wrap" v-if="filteredUsers.length">
            <table class="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Roles</th>
                  <th class="actions-col">Action</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="user in filteredUsers" :key="user.id">
                  <td>{{ user.id }}</td>
                  <td class="name-col">
                    <nuxt-link :to="`/users/${user.id}`" class="link">
                      {{ user.name }}
                    </nuxt-link>
                  </td>
                  <td>{{ user.email }}</td>
                  <td>
                    <span v-if="user.roles && user.roles.length">
                      {{ user.roles.map(r => r.name).join(', ') }}
                    </span>
                    <span v-else>-</span>
                  </td>
                  <td class="actions-col">
                    <nuxt-link
                      :to="`/users/${user.id}/edit`"
                      class="btn btn-edit"
                      title="Edit"
                    >
                      Edit
                    </nuxt-link>
                    <button
                      @click="deleteUser(user.id)"
                      class="btn btn-delete"
                      title="Delete"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div v-else class="empty">
            <p>Tidak ada user yang cocok.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script src="@/assets/js/users/index.js"></script>
<style scoped src="@/assets/css/users/index.css"></style>
