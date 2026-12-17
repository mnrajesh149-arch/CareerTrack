const API_URL = 'http://localhost:5000/api'

export async function getApplications() {
  const response = await fetch(`${API_URL}/applications`)
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}`)
  }
  return response.json()
}

export async function createApplication(application) {
  const response = await fetch(`${API_URL}/applications`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(application),
  })
  const data = await response.json()
  if (!response.ok) {
    throw new Error(data.details?.join(', ') || data.error || 'Could not save application')
  }
  return data
}