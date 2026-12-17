import { useState } from 'react'
import './AddApplicationForm.css'

const emptyForm = { company: '', role: '', appliedDate: '', status: 'Applied', description: '' }

function AddApplicationForm({ onSave, onCancel }) {
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setSaving(true)
    setError('')
    // Leave out an empty date so the backend uses today
    const { appliedDate, ...rest } = form
    try {
      await onSave(appliedDate ? { ...rest, appliedDate } : rest)
    } catch (err) {
      setError(err.message)
      setSaving(false)
    }
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h2>Add application</h2>
      <label>Company
        <input name="company" value={form.company} onChange={handleChange} maxLength={120} required autoFocus />
      </label>
      <label>Job role
        <input name="role" value={form.role} onChange={handleChange} maxLength={160} required />
      </label>
      <label>Applied date
        <input type="date" name="appliedDate" value={form.appliedDate} onChange={handleChange} />
      </label>
      <label>Status
        <select name="status" value={form.status} onChange={handleChange}>
          <option>Applied</option>
          <option>Interview</option>
          <option>Selected</option>
          <option>Rejected</option>
        </select>
      </label>
      <label className="add-form-wide">Notes
        <textarea name="description" value={form.description} onChange={handleChange} maxLength={5000} rows={3} />
      </label>
      {error && <p className="add-form-wide" role="alert">{error}</p>}
      <div className="add-form-actions add-form-wide">
        <button type="button" onClick={onCancel}>Cancel</button>
        <button type="submit" className="add-application-button" disabled={saving}>
          {saving ? 'Saving...' : 'Save'}
        </button>
      </div>
    </form>
  )
}

export default AddApplicationForm