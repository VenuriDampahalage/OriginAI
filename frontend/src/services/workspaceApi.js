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

export async function updateCurrentUser(patch) {
  const { data } = await apiClient.patch('/auth/me', patch)
  return data?.user || data
}

export async function fetchProjects() {
  try {
    const { data } = await apiClient.get('/projects')
    return Array.isArray(data) ? data : data?.projects || []
  } catch {
    return []
  }
}

export async function createProject(payload) {
  const { data } = await apiClient.post('/projects', payload)
  return data?.project || data
}

export async function updateProject(projectId, patch) {
  const { data } = await apiClient.patch(`/projects/${projectId}`, patch)
  return data?.project || data
}

export async function deleteProject(projectId) {
  await apiClient.delete(`/projects/${projectId}`)
}

export async function fetchDocuments() {
  try {
    const { data } = await apiClient.get('/documents')
    return Array.isArray(data) ? data : data?.documents || []
  } catch {
    return []
  }
}

export async function uploadDocument(file, { projectId = null, conversationId = null } = {}) {
  const formData = new FormData()
  formData.append('file', file)
  if (projectId) formData.append('project_id', projectId)
  if (conversationId) formData.append('conversation_id', conversationId)

  const { data } = await apiClient.post('/documents/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data?.document || data
}

export async function deleteDocument(docId) {
  await apiClient.delete(`/documents/${docId}`)
}

export async function fetchConversations() {
  try {
    const { data } = await apiClient.get('/conversations')
    return Array.isArray(data) ? data : data?.conversations || []
  } catch {
    return []
  }
}

export async function updateConversation(conversationId, patch) {
  const { data } = await apiClient.patch(`/conversations/${conversationId}`, patch)
  return data?.conversation || data
}

export async function deleteConversation(conversationId) {
  await apiClient.delete(`/conversations/${conversationId}`)
}

export async function fetchSavedResearch() {
  try {
    const { data } = await apiClient.get('/saved')
    return Array.isArray(data) ? data : data?.items || []
  } catch {
    return []
  }
}

export async function saveResearchAnswer(payload) {
  const { data } = await apiClient.post('/saved', payload)
  return data?.item || data
}

export async function deleteSavedResearch(savedId) {
  await apiClient.delete(`/saved/${savedId}`)
}

export async function sendResearchQuery({
  conversationId,
  projectId,
  query,
  documentIds = [],
}) {
  const { data } = await apiClient.post('/research/query', {
    conversation_id: conversationId,
    project_id: projectId,
    query,
    document_ids: documentIds,
  })
  return data
}
