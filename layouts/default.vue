<template>
  <div class="d-flex flex-column min-vh-100 bg-light">
    <!-- Header / Navbar Umum -->
    <nav class="navbar navbar-expand-lg navbar-light bg-white shadow-sm">
      <div class="container">
        <nuxt-link to="/" class="navbar-brand fw-bold text-primary">
          MyNuxtApp
        </nuxt-link>

        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav ms-auto">
            <li class="nav-item">
              <nuxt-link to="/" class="nav-link" exact>Home</nuxt-link>
            </li>
            <li class="nav-item">
              <nuxt-link to="/about" class="nav-link">About</nuxt-link>
            </li>
            <li class="nav-item">
              <nuxt-link to="/login" class="btn btn-primary btn-sm ms-2">
                Login
              </nuxt-link>
            </li>
          </ul>
        </div>
      </div>
    </nav>

    <!-- Main Content -->
    <main class="flex-fill">
      <Nuxt />
    </main>

    <!-- Footer -->
    <footer class="bg-white text-center py-3 border-top mt-auto">
      <small class="text-muted">
        &copy; {{ new Date().getFullYear() }} MyNuxtApp. All rights reserved.
      </small>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'DefaultLayout'
}
</script>

<style scoped>
.navbar-brand {
  letter-spacing: 0.5px;
}
main {
  padding-top: 2rem;
  padding-bottom: 2rem;
}
footer {
  font-size: 0.9rem;
}
</style>
