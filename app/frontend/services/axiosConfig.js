import axios from 'axios'

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  // inne opcje, np. timeout, headers itp.
})

api.interceptors.request.use(
  (config) => {
    console.log('Wysyłam zapytanie do API:', config.url)
    // token w nagłówku
    // config.headers.Authorization = `Bearer ${token}`
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

api.interceptors.response.use(
  (response) => {
    console.log('Odpowiedź z API:', response.status, response.data)
    return response
  },
  (error) => {
    console.error('Błąd w odpowiedzi z API:', error)
    return Promise.reject(error)
  }
)

export default api
