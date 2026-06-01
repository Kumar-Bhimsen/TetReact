import { useState } from 'react'
import AddOrder from './addOrder'
import './App.css'
import ItemDetails from './itemDetails'
import OrderDetails from './orderDetails'
import RoleMapping from './roleMapping'
import RoleMappingDetails from './roleMappingDetails'

const initialForm = {
  email: '',
  password: '',
  role: 'user',
}

const initialUserForm = {
  userName: '',
  userEmail: '',
  mobile: '',
  gender: '',
  address: '',
  imageName: '',
}

const modules = [
  {
    name: 'Projects',
    value: '24 active',
    detail: '6 launches scheduled this week',
  },
  {
    name: 'Revenue',
    value: '$84.2k',
    detail: 'Up 12% from last month',
  },
  {
    name: 'Customers',
    value: '1,248',
    detail: '38 new accounts added',
  },
  {
    name: 'Support',
    value: '17 tickets',
    detail: 'Average response time 2h 10m',
  },
]

const activities = [
  'Website redesign moved to review',
  'New customer onboarding completed',
  'Billing report exported by finance',
]

function validateForm(values) {
  const errors = {}
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!values.email.trim()) {
    errors.email = 'Email is required.'
  } else if (!emailPattern.test(values.email)) {
    errors.email = 'Enter a valid email address.'
  }

  if (!values.password) {
    errors.password = 'Password is required.'
  } else if (values.password.length < 8) {
    errors.password = 'Password must be at least 8 characters.'
  } else if (!/[A-Za-z]/.test(values.password) || !/[0-9]/.test(values.password)) {
    errors.password = 'Use at least one letter and one number.'
  }

  return errors
}

function MenuIcon({ open }) {
  return (
    <span className="menu-icon" aria-hidden="true">
      <span className={open ? 'line line-one open' : 'line line-one'} />
      <span className={open ? 'line line-two open' : 'line line-two'} />
      <span className={open ? 'line line-three open' : 'line line-three'} />
    </span>
  )
}

function Navbar({ currentPage, onNavigate }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  function navigate(page) {
    onNavigate(page)
    setIsMenuOpen(false)
  }

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Primary navigation">
        <button className="brand" type="button" onClick={() => navigate('home')}>
          <span className="brand-mark">A</span>
          <span>Arborly</span>
        </button>

        <div className={isMenuOpen ? 'nav-links open' : 'nav-links'}>
          <button
            className={currentPage === 'home' ? 'nav-link active' : 'nav-link'}
            type="button"
            onClick={() => navigate('home')}
          >
            Home
          </button>
          <button
            className={
              currentPage === 'userDashboard' ? 'nav-link active' : 'nav-link'
            }
            type="button"
            onClick={() => navigate('userDashboard')}
          >
            Item Details
          </button>
          <button
            className={currentPage === 'login' ? 'nav-link active' : 'nav-link'}
            type="button"
            onClick={() => navigate('login')}
          >
            Login
          </button>
        </div>

        <button
          className="menu-button"
          type="button"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((current) => !current)}
        >
          <MenuIcon open={isMenuOpen} />
        </button>
      </nav>
    </header>
  )
}

function HomePage({ onLoginClick }) {
  return (
    <main className="home-page">
      <section className="hero-section">
        <p className="eyebrow">Responsive React navigation</p>
        <h1>Simple home page with a working login link.</h1>
        <p>
          Use the navigation menu above to switch between this home page and the
          login page. On small screens, the links move into a mobile menu.
        </p>
        <button className="hero-button" type="button" onClick={onLoginClick}>
          Go to login
        </button>
        <button
          className="hero-button secondary"
          type="button"
          onClick={() => onLoginClick('userDashboard')}
        >
          View item details
        </button>
      </section>
    </main>
  )
}

function LoginPage({ onLoginSuccess }) {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  function handleChange(event) {
    const { name, value } = event.target

    setForm((current) => ({
      ...current,
      [name]: value,
    }))

    if (errors[name]) {
      setErrors((current) => ({
        ...current,
        [name]: '',
      }))
    }

    setSubmitted(false)
  }

  function handleSubmit(event) {
    event.preventDefault()

    const nextErrors = validateForm(form)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true)
      onLoginSuccess(form.role)
    } else {
      setSubmitted(false)
    }
  }

  return (
    <main className="login-page">
      <section className="login-panel" aria-labelledby="login-title">
        <div className="login-copy">
          <p className="eyebrow">Secure access</p>
          <h1 id="login-title">Welcome back Bhimsen</h1>
          <p>
            Sign in to continue to your dashboard. The form checks for a valid
            email and a password with at least eight characters, including a
            letter and number.
          </p>
        </div>

        <form className="login-form" onSubmit={handleSubmit} noValidate>
          <label htmlFor="email">Email address</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
          />
          {errors.email && (
            <p className="field-error" id="email-error">
              {errors.email}
            </p>
          )}

          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            value={form.password}
            onChange={handleChange}
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? 'password-error' : undefined}
          />
          {errors.password && (
            <p className="field-error" id="password-error">
              {errors.password}
            </p>
          )}

          <label htmlFor="role">Login as</label>
          <select
            id="role"
            name="role"
            value={form.role}
            onChange={handleChange}
          >
            <option value="user">User</option>
            <option value="admin">Admin</option>
          </select>

          <div className="form-row">
            <label className="remember">
              <input type="checkbox" />
              <span>Remember me</span>
            </label>
            <a href="#forgot-password">Forgot password?</a>
          </div>

          <button type="submit">Log in</button>

          {submitted && (
            <p className="success-message" role="status">
              Login form validated successfully.
            </p>
          )}
        </form>
      </section>
    </main>
  )
}

function DashboardPage({ onLogout }) {
  const [activeSection, setActiveSection] = useState('Overview')
  const [users, setUsers] = useState([])
  const [editingUser, setEditingUser] = useState(null)
  const [orders, setOrders] = useState([])
  const [editingOrder, setEditingOrder] = useState(null)
  const [roleMappings, setRoleMappings] = useState([])
  const [editingRoleMapping, setEditingRoleMapping] = useState(null)
  const sidebarItems = [
    'Overview',
    'Analytics',
    'Projects',
    'Messages',
    'Reports',
    'Add/Edit New User',
    'User Details',
    'Add/Edit Order',
    'Order Details',
    'Item Details',
    'Role Mapping',
    'Role Mapping Details',
  ]

  function saveUser(user) {
    if (editingUser) {
      setUsers((currentUsers) =>
        currentUsers.map((currentUser) =>
          currentUser.id === editingUser.id
            ? {
                ...user,
                id: editingUser.id,
              }
            : currentUser,
        ),
      )
      setEditingUser(null)
    } else {
      setUsers((currentUsers) => [
        ...currentUsers,
        {
          ...user,
          id: crypto.randomUUID(),
        },
      ])
    }

    setActiveSection('User Details')
  }

  function editUser(user) {
    setEditingUser(user)
    setActiveSection('Add/Edit New User')
  }

  function startAddUser() {
    setEditingUser(null)
    setActiveSection('Add/Edit New User')
  }

  function deleteUser(userId) {
    setUsers((currentUsers) =>
      currentUsers.filter((currentUser) => currentUser.id !== userId),
    )

    if (editingUser?.id === userId) {
      setEditingUser(null)
    }
  }

  function saveOrder(order) {
    if (editingOrder) {
      setOrders((currentOrders) =>
        currentOrders.map((currentOrder) =>
          currentOrder.id === editingOrder.id
            ? {
                ...order,
                id: editingOrder.id,
              }
            : currentOrder,
        ),
      )
      setEditingOrder(null)
    } else {
      setOrders((currentOrders) => [
        ...currentOrders,
        {
          ...order,
          id: crypto.randomUUID(),
        },
      ])
    }

    setActiveSection('Order Details')
  }

  function editOrder(order) {
    setEditingOrder(order)
    setActiveSection('Add/Edit Order')
  }

  function startAddOrder() {
    setEditingOrder(null)
    setActiveSection('Add/Edit Order')
  }

  function deleteOrder(orderId) {
    setOrders((currentOrders) =>
      currentOrders.filter((currentOrder) => currentOrder.id !== orderId),
    )

    if (editingOrder?.id === orderId) {
      setEditingOrder(null)
    }
  }

  function saveRoleMapping(roleMapping) {
    if (editingRoleMapping) {
      setRoleMappings((currentMappings) =>
        currentMappings.map((currentMapping) =>
          currentMapping.id === editingRoleMapping.id
            ? {
                ...roleMapping,
                id: editingRoleMapping.id,
              }
            : currentMapping,
        ),
      )
      setEditingRoleMapping(null)
    } else {
      setRoleMappings((currentMappings) => [
        ...currentMappings,
        {
          ...roleMapping,
          id: crypto.randomUUID(),
        },
      ])
    }

    setActiveSection('Role Mapping Details')
  }

  function editRoleMapping(roleMapping) {
    setEditingRoleMapping(roleMapping)
    setActiveSection('Role Mapping')
  }

  function startAddRoleMapping() {
    setEditingRoleMapping(null)
    setActiveSection('Role Mapping')
  }

  function deleteRoleMapping(roleMappingId) {
    setRoleMappings((currentMappings) =>
      currentMappings.filter(
        (currentMapping) => currentMapping.id !== roleMappingId,
      ),
    )

    if (editingRoleMapping?.id === roleMappingId) {
      setEditingRoleMapping(null)
    }
  }

  return (
    <main className="dashboard-shell">
      <aside className="dashboard-sidebar" aria-label="Dashboard sidebar">
        <button className="dashboard-brand" type="button">
          <span className="brand-mark">A</span>
          <span>Arborly</span>
        </button>

        <nav className="sidebar-nav" aria-label="Dashboard sections">
          {sidebarItems.map(
            (item) => (
              <button
                className={activeSection === item ? 'sidebar-link active' : 'sidebar-link'}
                type="button"
                key={item}
                onClick={() => setActiveSection(item)}
              >
                {item}
              </button>
            ),
          )}
        </nav>

        <button className="logout-button" type="button" onClick={onLogout}>
          Logout
        </button>
      </aside>

      <section className="dashboard-main">
        <header className="dashboard-topbar">
          <div>
            <p className="eyebrow">Dashboard</p>
            <h1>{activeSection}</h1>
          </div>

          <div className="topbar-actions">
            <button className="icon-button" type="button" aria-label="Settings">
              Settings
            </button>
            <button className="profile-button" type="button">
              <span className="profile-avatar">JD</span>
              <span>
                <strong>John Doe</strong>
                <small>Admin</small>
              </span>
            </button>
          </div>
        </header>

        {activeSection === 'Add/Edit New User' ? (
          <UserDetailsForm
            key={editingUser?.id || 'new-user'}
            editingUser={editingUser}
            onSaveUser={saveUser}
          />
        ) : activeSection === 'User Details' ? (
          <UserListPage
            users={users}
            onAddUserClick={startAddUser}
            onEditUser={editUser}
            onDeleteUser={deleteUser}
          />
        ) : activeSection === 'Add/Edit Order' ? (
          <AddOrder
            key={editingOrder?.id || 'new-order'}
            editingOrder={editingOrder}
            onSaveOrder={saveOrder}
          />
        ) : activeSection === 'Order Details' ? (
          <OrderDetails
            orders={orders}
            onAddOrderClick={startAddOrder}
            onEditOrder={editOrder}
            onDeleteOrder={deleteOrder}
          />
        ) : activeSection === 'Item Details' ? (
          <ItemDetails />
        ) : activeSection === 'Role Mapping' ? (
          <RoleMapping
            key={editingRoleMapping?.id || 'new-role-mapping'}
            editingMapping={editingRoleMapping}
            onSaveRoleMapping={saveRoleMapping}
          />
        ) : activeSection === 'Role Mapping Details' ? (
          <RoleMappingDetails
            roleMappings={roleMappings}
            onAddRoleMappingClick={startAddRoleMapping}
            onEditRoleMapping={editRoleMapping}
            onDeleteRoleMapping={deleteRoleMapping}
          />
        ) : (
          <>
            <section className="module-grid" aria-label="Module details">
              {modules.map((module) => (
                <article className="module-card" key={module.name}>
                  <p>{module.name}</p>
                  <h2>{module.value}</h2>
                  <span>{module.detail}</span>
                </article>
              ))}
            </section>

            <section className="dashboard-content-grid">
              <article className="content-panel">
                <div className="panel-heading">
                  <h2>Performance</h2>
                  <span>Last 30 days</span>
                </div>
                <div className="chart-bars" aria-label="Performance chart">
                  {[55, 72, 48, 84, 67, 91, 76].map((height) => (
                    <span style={{ height: `${height}%` }} key={height} />
                  ))}
                </div>
              </article>

              <article className="content-panel">
                <div className="panel-heading">
                  <h2>Recent activity</h2>
                  <span>Today</span>
                </div>
                <ul className="activity-list">
                  {activities.map((activity) => (
                    <li key={activity}>{activity}</li>
                  ))}
                </ul>
              </article>
            </section>
          </>
        )}
      </section>
    </main>
  )
}

function CartPage({ cartItems, onBackToItems, onRemoveItem, onPay }) {
  const totalAmount = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  )

  return (
    <section className="cart-panel" aria-labelledby="cart-title">
      <div className="panel-heading user-list-heading">
        <div>
          <h2 id="cart-title">Cart</h2>
          <span>Review selected items before payment.</span>
        </div>
        <button className="submit-user-button" type="button" onClick={onBackToItems}>
          Continue Shopping
        </button>
      </div>

      {cartItems.length === 0 ? (
        <div className="empty-state">
          <h3>Your cart is empty</h3>
          <p>Choose an item from Item Details to add it here.</p>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cartItems.map((item) => (
              <article className="cart-item" key={item.id}>
                <img src={item.imageUrl} alt={item.name} />
                <div>
                  <h3>{item.name}</h3>
                  <p>{item.category}</p>
                  <span>Quantity: {item.quantity}</span>
                </div>
                <strong>${(item.price * item.quantity).toFixed(2)}</strong>
                <button type="button" onClick={() => onRemoveItem(item.id)}>
                  Remove
                </button>
              </article>
            ))}
          </div>

          <aside className="cart-summary" aria-label="Cart summary">
            <h3>Payment Summary</h3>
            <div>
              <span>Subtotal</span>
              <strong>${totalAmount.toFixed(2)}</strong>
            </div>
            <div>
              <span>Tax</span>
              <strong>$0.00</strong>
            </div>
            <div className="cart-total">
              <span>Total</span>
              <strong>${totalAmount.toFixed(2)}</strong>
            </div>
            <button type="button" onClick={onPay}>
              Pay Amount
            </button>
          </aside>
        </div>
      )}
    </section>
  )
}

function UserDashboard({ onLogout }) {
  const [activeUserSection, setActiveUserSection] = useState('Item Details')
  const [cartItems, setCartItems] = useState([])
  const [paymentMessage, setPaymentMessage] = useState('')

  function handlePurchase(product) {
    setCartItems((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === product.id)

      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item,
        )
      }

      return [
        ...currentItems,
        {
          ...product,
          quantity: 1,
        },
      ]
    })
    setPaymentMessage('')
    setActiveUserSection('Cart')
  }

  function removeCartItem(productId) {
    setCartItems((currentItems) =>
      currentItems.filter((item) => item.id !== productId),
    )
    setPaymentMessage('')
  }

  function payAmount() {
    setCartItems([])
    setPaymentMessage('Payment completed successfully.')
    setActiveUserSection('Item Details')
  }

  return (
    <main className="user-dashboard-page">
      <aside className="user-dashboard-sidebar" aria-label="User dashboard">
        <span className="dashboard-brand">
          <span className="brand-mark">U</span>
          <span>User Dashboard</span>
        </span>
        <nav className="sidebar-nav" aria-label="User sections">
          <button
            className={
              activeUserSection === 'Item Details'
                ? 'sidebar-link active'
                : 'sidebar-link'
            }
            type="button"
            onClick={() => setActiveUserSection('Item Details')}
          >
            Item Details
          </button>
          <button
            className={
              activeUserSection === 'Cart' ? 'sidebar-link active' : 'sidebar-link'
            }
            type="button"
            onClick={() => setActiveUserSection('Cart')}
          >
            Cart ({cartItems.length})
          </button>
          <button className="sidebar-link" type="button">
            Profile
          </button>
        </nav>
        <button className="logout-button" type="button" onClick={onLogout}>
          Logout
        </button>
      </aside>

      <section className="dashboard-main">
        <header className="dashboard-topbar">
          <div>
            <p className="eyebrow">User Dashboard</p>
            <h1>{activeUserSection}</h1>
          </div>
          <div className="topbar-actions">
            <button className="profile-button" type="button">
              <span className="profile-avatar">US</span>
              <span>
                <strong>User</strong>
                <small>Customer</small>
              </span>
            </button>
          </div>
        </header>

        {paymentMessage && (
          <p className="success-message dashboard-message" role="status">
            {paymentMessage}
          </p>
        )}

        {activeUserSection === 'Cart' ? (
          <CartPage
            cartItems={cartItems}
            onBackToItems={() => setActiveUserSection('Item Details')}
            onRemoveItem={removeCartItem}
            onPay={payAmount}
          />
        ) : (
          <ItemDetails onPurchase={handlePurchase} />
        )}
      </section>
    </main>
  )
}

function UserDetailsForm({ editingUser, onSaveUser }) {
  const [userForm, setUserForm] = useState(editingUser || initialUserForm)
  const [message, setMessage] = useState('')

  function handleChange(event) {
    const { name, value, files } = event.target

    setUserForm((current) => ({
      ...current,
      [name]: files ? files[0]?.name || '' : value,
    }))
    setMessage('')
  }

  function handleSubmit(event) {
    event.preventDefault()

    onSaveUser(userForm)
    setUserForm(initialUserForm)
    setMessage(editingUser ? 'User updated successfully.' : 'User saved successfully.')
  }

  return (
    <section className="user-form-panel" aria-labelledby="user-form-title">
      <div className="panel-heading">
        <div>
          <h2 id="user-form-title">
            {editingUser ? 'Edit User Details' : 'User Details'}
          </h2>
          <span>
            {editingUser
              ? 'Update the selected user information.'
              : 'Add a new user or edit existing user information.'}
          </span>
        </div>
      </div>

      <form className="user-details-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="userName">User Name</label>
          <input
            id="userName"
            name="userName"
            type="text"
            placeholder="Enter user name"
            value={userForm.userName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="userEmail">Email Id</label>
          <input
            id="userEmail"
            name="userEmail"
            type="email"
            placeholder="user@example.com"
            value={userForm.userEmail}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="mobile">Mobile</label>
          <input
            id="mobile"
            name="mobile"
            type="tel"
            placeholder="Enter mobile number"
            value={userForm.mobile}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="gender">Gender</label>
          <select
            id="gender"
            name="gender"
            value={userForm.gender}
            onChange={handleChange}
            required
          >
            <option value="" disabled>
              Select gender
            </option>
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="form-field full-width">
          <label htmlFor="address">Address</label>
          <textarea
            id="address"
            name="address"
            rows="4"
            placeholder="Enter address"
            value={userForm.address}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field full-width">
          <label htmlFor="profileImage">Image Upload</label>
          <input
            id="profileImage"
            name="imageName"
            type="file"
            accept="image/*"
            onChange={handleChange}
          />
        </div>

        <button className="submit-user-button" type="submit">
          {editingUser ? 'Update' : 'Submit'}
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

function UserListPage({ users, onAddUserClick, onEditUser, onDeleteUser }) {
  return (
    <section className="user-list-panel" aria-labelledby="user-list-title">
      <div className="panel-heading user-list-heading">
        <div>
          <h2 id="user-list-title">User Details</h2>
          <span>List of users added from the Add/Edit New User page.</span>
        </div>
        <button className="submit-user-button" type="button" onClick={onAddUserClick}>
          Add User
        </button>
      </div>

      {users.length === 0 ? (
        <div className="empty-state">
          <h3>No users added yet</h3>
          <p>Click Add User to create your first user record.</p>
        </div>
      ) : (
        <div className="user-table-wrap">
          <table className="user-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Email Id</th>
                <th>Mobile</th>
                <th>Gender</th>
                <th>Address</th>
                <th>Image</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>
                    <span className="table-user">
                      <span className="table-avatar">
                        {user.userName.slice(0, 2).toUpperCase()}
                      </span>
                      {user.userName}
                    </span>
                  </td>
                  <td>{user.userEmail}</td>
                  <td>{user.mobile}</td>
                  <td>{user.gender}</td>
                  <td>{user.address}</td>
                  <td>{user.imageName || 'No image selected'}</td>
                  <td>
                    <div className="table-actions">
                      <button type="button" onClick={() => onEditUser(user)}>
                        Edit
                      </button>
                      <button
                        className="delete-action"
                        type="button"
                        onClick={() => onDeleteUser(user.id)}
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

function App() {
  const [currentPage, setCurrentPage] = useState('home')
  const [userRole, setUserRole] = useState(null)
  const isDashboard = currentPage === 'dashboard'

  function handleLoginSuccess(role) {
    setUserRole(role)
    setCurrentPage(role === 'admin' ? 'dashboard' : 'userDashboard')
  }

  function handleLogout() {
    setUserRole(null)
    setCurrentPage('home')
  }

  return (
    <>
      {!isDashboard && (
        <Navbar currentPage={currentPage} onNavigate={setCurrentPage} />
      )}
      {currentPage === 'dashboard' && userRole === 'admin' ? (
        <DashboardPage onLogout={handleLogout} />
      ) : currentPage === 'userDashboard' ? (
        <UserDashboard onLogout={handleLogout} />
      ) : currentPage === 'login' ? (
        <LoginPage onLoginSuccess={handleLoginSuccess} />
      ) : (
        <HomePage
          onLoginClick={(page = 'login') => setCurrentPage(page)}
        />
      )}
    </>
  )
}

export default App
