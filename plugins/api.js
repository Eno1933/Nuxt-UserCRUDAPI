export default function ({ $axios }, inject) {
  const api = $axios.create({
    baseURL: 'http://localhost:8080', 
    headers: {
      common: {
        'Content-Type': 'application/json'
      }
    }
  })

  // 🔹 Interceptor: tambahkan token (jika ada)
  api.onRequest((config) => {
    const token = localStorage.getItem('auth-key')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  })

  // 🔹 Tangani error global
  api.onError((error) => {
    const code = error.response?.status
    if (code === 401) {
      console.warn('⚠️ Token tidak valid atau kedaluwarsa.')
    }
    return Promise.reject(error)
  })

  // 🔹 Injek ke Nuxt context & Vue instance
  inject('api', api)
}
