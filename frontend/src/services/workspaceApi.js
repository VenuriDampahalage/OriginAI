import axios from 'axios'

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  withCredentials: true,
})

export async function fetchCurrentUser() {
  try {
    const { data } = await apiClient.get('/auth/me')
    return data || null
  } catch {
    return null
  }
}

export async function fetchDocuments() {
  try {
    const { data } = await apiClient.get('/documents')
    return Array.isArray(data) ? data : data?.documents || []
  } catch {
    return []
  }
}

export async function fetchConversations() {
  try {
    const { data } = await apiClient.get('/conversations')
    return Array.isArray(data) ? data : data?.conversations || []
  } catch {
    return []
  }
}

export async function uploadDocument(file) {
  const formData = new FormData()
  formData.append('file', file)

  const { data } = await apiClient.post('/documents/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data
}

export async function sendResearchQuery({
  conversationId,
  query,
  documentIds = [],
}) {
  const { data } = await apiClient.post('/research/query', {
    conversation_id: conversationId,
    query,
    document_ids: documentIds,
  })
  return data
}
