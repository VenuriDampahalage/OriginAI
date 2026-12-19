import axios from 'axios'

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api'

const authClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  withCredentials: true,
})

export async function loginWithEmail({ email, password }) {
  const { data } = await authClient.post('/auth/login', { email, password })
  return data
}

export async function registerWithEmail({ name, email, password }) {
  const { data } = await authClient.post('/auth/register', {
    name,
    email,
    password,
  })
  return data
}

export async function requestPasswordReset(email) {
  const { data } = await authClient.post('/auth/forgot-password', { email })
  return data
}

export function getGoogleOAuthUrl() {
  return `${API_BASE_URL}/auth/google`
}
