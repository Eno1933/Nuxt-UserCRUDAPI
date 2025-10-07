<template>
  <div class="wrapper">
    <div class="card">
      <!-- Header -->
      <div class="card-header">
        <h1 class="title">Daftar Roles</h1>

        <div class="actions">
          <input
            v-model="q"
            type="search"
            placeholder="Cari nama role..."
            class="search"
            @input="onSearch"
          />

          <nuxt-link to="/roles/create" class="btn btn-add">
            + Tambah Role
          </nuxt-link>
        </div>
      </div>

      <!-- Loading -->
      <div v-if="loading" class="loading">
        <div class="spinner"></div>
        <div>Loading...</div>
      </div>

      <!-- Error -->
      <div v-else>
        <div v-if="error" class="error">{{ error }}</div>

        <!-- Table -->
        <div v-else>
          <div class="table-wrap" v-if="filteredRoles.length">
            <table class="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nama Role</th>
                  <th>Users</th>
                  <th class="actions-col">Action</th>
                </tr>
              </thead>

              <tbody>
                <tr v-for="role in filteredRoles" :key="role.id">
                  <td>{{ role.id }}</td>

                  <td class="name-col">
                    <nuxt-link :to="`/roles/${role.id}`" class="link">
                      {{ role.name }}
                    </nuxt-link>
                  </td>

                  <!-- 🔹 Daftar User -->
                  <td>
                    <ul v-if="role.users && role.users.length" class="user-list">
                      <li v-for="user in role.users" :key="user.id">
                        {{ user.name }}
                        <span class="email">({{ user.email }})</span>
                      </li>
                    </ul>
                    <span v-else class="no-users">-</span>
                  </td>

                  <td class="actions-col">
                    <nuxt-link
                      :to="`/roles/${role.id}/edit`"
                      class="btn btn-edit"
                      title="Edit"
                    >
                      Edit
                    </nuxt-link>
                    <button
                      @click="deleteRole(role.id)"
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

          <!-- Jika kosong -->
          <div v-else class="empty">
            <p>Tidak ada role yang cocok.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script src="@/assets/js/roles/index.js"></script>
<style scoped src="@/assets/css/roles/index.css"></style>
