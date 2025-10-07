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
    link: [{ rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }]
  },

  // =====================================================
  // 🎨 Global CSS
  // =====================================================
  css: [
    '@/assets/css/users/index.css',
    '@/assets/css/users/create.css',
    '@/assets/css/users/detail.css',
    '@/assets/css/users/edit.css',
    '@/assets/css/roles/index.css',
    '@/assets/css/roles/create.css',
    '@/assets/css/roles/detail.css',
    '@/assets/css/roles/edit.css'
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
  // baseURL diatur langsung di plugin/api.js, jadi tidak perlu di sini
  axios: {
    credentials: false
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
