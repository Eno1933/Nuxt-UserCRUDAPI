<template>
  <div class="sidebar d-flex flex-column h-100 p-3 text-white bg-dark shadow-sm">
    <!-- Header -->
    <div class="mb-4 text-center">
      <h4 class="fw-bold mb-0">
        Admin Panel
      </h4>
    </div>

    <!-- Navigation -->
    <ul class="nav flex-column mb-auto">
      <li>
        <nuxt-link
          to="/users"
          class="nav-link text-white d-flex align-items-center"
          exact-active-class="active"
        >
          <i class="bi bi-people-fill me-2"></i>
          <span>Pengguna</span>
        </nuxt-link>
      </li>
      <li>
        <nuxt-link
          to="/roles"
          class="nav-link text-white d-flex align-items-center"
          exact-active-class="active"
        >
          <i class="bi bi-shield-lock-fill me-2"></i>
          <span>Roles</span>
        </nuxt-link>
      </li>
    </ul>

    <!-- Footer -->
    <div class="mt-auto pt-3 border-top border-secondary">
      <button class="btn btn-outline-light w-100 rounded-pill d-flex align-items-center justify-content-center">
        <i class="bi bi-box-arrow-right me-2"></i>
        Logout
      </button>
    </div>
  </div>
</template>

<style scoped>
.sidebar {
  width: 240px;
  min-height: 100vh;
  position: fixed;
  top: 0;
  left: 0;
  background: #1e1f23;
  border-right: 1px solid rgba(255, 255, 255, 0.1);
}

/* Nav link style */
.nav-link {
  border-radius: 0.5rem;
  padding: 0.6rem 1rem;
  margin-bottom: 0.3rem;
  transition: all 0.2s ease;
  color: #d1d1d1;
}

.nav-link:hover {
  background-color: rgba(255, 255, 255, 0.1);
  color: #fff;
}

.nav-link.active {
  background-color: #0d6efd;
  color: #fff !important;
}

/* Logout button */
button.btn-outline-light {
  border-color: rgba(255, 255, 255, 0.3);
  transition: all 0.2s ease;
}

button.btn-outline-light:hover {
  background-color: #dc3545;
  border-color: #dc3545;
}

/* Responsive: hide sidebar on small screens */
@media (max-width: 768px) {
  .sidebar {
    position: fixed;
    transform: translateX(-100%);
    transition: transform 0.3s ease;
  }

  .sidebar.show {
    transform: translateX(0);
  }
}
</style>
