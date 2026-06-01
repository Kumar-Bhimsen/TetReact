function RoleMappingDetails({
  roleMappings,
  onAddRoleMappingClick,
  onEditRoleMapping,
  onDeleteRoleMapping,
}) {
  return (
    <section className="user-list-panel" aria-labelledby="role-mapping-list-title">
      <div className="panel-heading user-list-heading">
        <div>
          <h2 id="role-mapping-list-title">Role Mapping Details</h2>
          <span>Saved ER and role mappings from the Role Mapping page.</span>
        </div>
        <button
          className="submit-user-button"
          type="button"
          onClick={onAddRoleMappingClick}
        >
          Add Mapping
        </button>
      </div>

      {roleMappings.length === 0 ? (
        <div className="empty-state">
          <h3>No role mappings added yet</h3>
          <p>Click Add Mapping to map an ER with a role.</p>
        </div>
      ) : (
        <div className="user-table-wrap">
          <table className="user-table role-mapping-table">
            <thead>
              <tr>
                <th>ER Name</th>
                <th>ER Email</th>
                <th>Role</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {roleMappings.map((mapping) => (
                <tr key={mapping.id}>
                  <td>
                    <span className="table-user">
                      <span className="table-avatar">
                        {mapping.erName.slice(0, 2).toUpperCase()}
                      </span>
                      {mapping.erName}
                    </span>
                  </td>
                  <td>{mapping.erEmail}</td>
                  <td>{mapping.role}</td>
                  <td>
                    <span className="status-pill">{mapping.status}</span>
                  </td>
                  <td>
                    <div className="table-actions">
                      <button
                        type="button"
                        onClick={() => onEditRoleMapping(mapping)}
                      >
                        Edit
                      </button>
                      <button
                        className="delete-action"
                        type="button"
                        onClick={() => onDeleteRoleMapping(mapping.id)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

export default RoleMappingDetails
