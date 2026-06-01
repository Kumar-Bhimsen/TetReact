import { useState } from 'react'

const initialRoleMappingForm = {
  erName: '',
  erEmail: '',
  role: '',
  status: 'Active',
}

function RoleMapping({ editingMapping, onSaveRoleMapping }) {
  const [roleMappingForm, setRoleMappingForm] = useState(
    editingMapping || initialRoleMappingForm,
  )
  const [message, setMessage] = useState('')

  function handleChange(event) {
    const { name, value } = event.target

    setRoleMappingForm((current) => ({
      ...current,
      [name]: value,
    }))
    setMessage('')
  }

  function handleSubmit(event) {
    event.preventDefault()

    onSaveRoleMapping(roleMappingForm)
    setRoleMappingForm(initialRoleMappingForm)
    setMessage(
      editingMapping
        ? 'Role mapping updated successfully.'
        : 'Role mapping saved successfully.',
    )
  }

  return (
    <section className="user-form-panel" aria-labelledby="role-mapping-title">
      <div className="panel-heading">
        <div>
          <h2 id="role-mapping-title">
            {editingMapping ? 'Edit Role Mapping' : 'Role Mapping'}
          </h2>
          <span>Map an ER to a role and save it for review.</span>
        </div>
      </div>

      <form className="user-details-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="erName">ER Name</label>
          <input
            id="erName"
            name="erName"
            type="text"
            placeholder="Enter ER name"
            value={roleMappingForm.erName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="erEmail">ER Email</label>
          <input
            id="erEmail"
            name="erEmail"
            type="email"
            placeholder="er@example.com"
            value={roleMappingForm.erEmail}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="role">Role</label>
          <select
            id="role"
            name="role"
            value={roleMappingForm.role}
            onChange={handleChange}
            required
          >
            <option value="" disabled>
              Select role
            </option>
            <option value="Admin">Admin</option>
            <option value="Manager">Manager</option>
            <option value="Editor">Editor</option>
            <option value="Viewer">Viewer</option>
          </select>
        </div>

        <div className="form-field">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            name="status"
            value={roleMappingForm.status}
            onChange={handleChange}
            required
          >
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>

        <button className="submit-user-button" type="submit">
          {editingMapping ? 'Update Mapping' : 'Submit Mapping'}
        </button>

        {message && (
          <p className="success-message user-form-message" role="status">
            {message}
          </p>
        )}
      </form>
    </section>
  )
}

export default RoleMapping
