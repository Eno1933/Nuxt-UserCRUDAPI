<template>
  <nav class="navbar navbar-light bg-white border-bottom shadow-sm px-4 py-2 sticky-top">
    <div class="container-fluid d-flex justify-content-between align-items-center">
      <!-- Judul Halaman -->
      <h5 class="fw-bold mb-0 text-dark d-flex align-items-center">
        <i class="bi bi-speedometer2 text-primary me-2"></i>
        Dashboard
      </h5>

      <!-- Bagian kanan -->
      <div class="d-flex align-items-center gap-3">
        <!-- Notifikasi -->
        <button class="btn btn-light position-relative rounded-circle shadow-sm border-0">
          <i class="bi bi-bell fs-5 text-secondary"></i>
          <span
            class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
            style="font-size: 0.65rem"
          >
            3
          </span>
        </button>

        <!-- Menu User -->
        <div class="dropdown">
          <button
            class="btn btn-light rounded-circle shadow-sm border-0 d-flex align-items-center justify-content-center"
            type="button"
            id="userMenu"
            data-bs-toggle="dropdown"
            aria-expanded="false"
            style="width: 40px; height: 40px"
          >
            <i class="bi bi-person-fill text-secondary fs-5"></i>
          </button>

          <ul class="dropdown-menu dropdown-menu-end shadow-sm border-0 rounded-3" aria-labelledby="userMenu">
            <li>
              <h6 class="dropdown-header text-muted small">Akun Saya</h6>
            </li>
            <li>
              <a class="dropdown-item d-flex align-items-center" href="#">
                <i class="bi bi-person-circle me-2 text-primary"></i> Profil
              </a>
            </li>
            <li>
              <hr class="dropdown-divider" />
            </li>
            <li>
              <a class="dropdown-item text-danger d-flex align-items-center" href="#">
                <i class="bi bi-box-arrow-right me-2"></i> Logout
              </a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  z-index: 1020; /* agar tidak tertutup sidebar */
  height: 60px;
}

/* Tombol notif efek hover */
.btn-light:hover {
  background-color: #f8f9fa;
}

/* Dropdown menu styling */
.dropdown-menu {
  min-width: 180px;
  font-size: 0.9rem;
}

/* Header dropdown */
.dropdown-header {
  font-weight: 600;
  opacity: 0.8;
}

/* Responsif tampilan mobile */
@media (max-width: 768px) {
  .navbar h5 {
    font-size: 1rem;
  }
  .navbar .btn {
    width: 36px;
    height: 36px;
  }
}
</style>
