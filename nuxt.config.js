export default {
  // =====================================================
  // 🏷️ Global Page Headers
  // =====================================================
  head: {
    title: 'My Nuxt2 App',
    htmlAttrs: { lang: 'en' },
    meta: [
      { charset: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      {
        hid: 'description',
        name: 'description',
        content: 'My Nuxt2 App integrated with Slim PHP API'
      },
      { name: 'format-detection', content: 'telephone=no' }
    ],
    link: [
      // ✅ Favicon
      { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
      { rel: 'stylesheet', href: 'https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.css' },
      // ✅ Bootstrap CSS (manual file di static/bootstrap/css/)
      { rel: 'stylesheet', href: '/bootstrap/css/bootstrap.min.css' }
    ],
    script: [
      // ✅ Bootstrap JS (manual file di static/bootstrap/js/)
      // `defer: true` agar dijalankan setelah DOM siap
      { src: '/bootstrap/js/bootstrap.bundle.min.js', defer: true }
    ]
  },

  // =====================================================
  // 🎨 Global CSS
  // =====================================================
  css: [
  ],

  // =====================================================
  // 🔌 Plugins
  // =====================================================
  plugins: [
    '~/plugins/api.js' // ✅ plugin untuk API
  ],

  // =====================================================
  // 🧩 Auto Import Components
  // =====================================================
  components: true,

  // =====================================================
  // 📦 Modules
  // =====================================================
  modules: ['@nuxtjs/axios'],

  // =====================================================
  // 🌐 Axios Configuration
  // =====================================================
  axios: {
    credentials: false
    // baseURL sudah diatur di plugin/api.js
  },

  // =====================================================
  // ⚙️ Build Configuration
  // =====================================================
  build: {
    loaders: {
      cssModules: {
        localIdentName: '[local]_[hash:base64:5]'
      }
    }
  }
}
