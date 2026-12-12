import axios from 'axios'

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api'

const adminClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  withCredentials: true,
})

export async function fetchAdminUsers() {
  try {
    const { data } = await adminClient.get('/admin/users')
    return Array.isArray(data) ? data : data?.users || []
  } catch {
    return []
  }
}

export async function createAdminUser(payload) {
  const { data } = await adminClient.post('/admin/users', payload)
  return data?.user || data
}

export async function updateAdminUser(userId, patch) {
  const { data } = await adminClient.patch(`/admin/users/${userId}`, patch)
  return data?.user || data
}

export async function deleteAdminUser(userId) {
  await adminClient.delete(`/admin/users/${userId}`)
}
