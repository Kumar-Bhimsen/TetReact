import { useState } from 'react'

const initialOrderForm = {
  customerName: '',
  productName: '',
  quantity: '',
  orderDate: '',
  amount: '',
  status: '',
  shippingAddress: '',
}

function AddOrder({ editingOrder, onSaveOrder }) {
  const [orderForm, setOrderForm] = useState(editingOrder || initialOrderForm)
  const [message, setMessage] = useState('')

  function handleChange(event) {
    const { name, value } = event.target

    setOrderForm((current) => ({
      ...current,
      [name]: value,
    }))
    setMessage('')
  }

  function handleSubmit(event) {
    event.preventDefault()

    onSaveOrder(orderForm)
    setOrderForm(initialOrderForm)
    setMessage(
      editingOrder ? 'Order updated successfully.' : 'Order saved successfully.',
    )
  }

  return (
    <section className="user-form-panel" aria-labelledby="order-form-title">
      <div className="panel-heading">
        <div>
          <h2 id="order-form-title">
            {editingOrder ? 'Edit Order' : 'Add Order'}
          </h2>
          <span>
            {editingOrder
              ? 'Update selected order information.'
              : 'Create a new order record.'}
          </span>
        </div>
      </div>

      <form className="user-details-form" onSubmit={handleSubmit}>
        <div className="form-field">
          <label htmlFor="customerName">Customer Name</label>
          <input
            id="customerName"
            name="customerName"
            type="text"
            placeholder="Enter customer name"
            value={orderForm.customerName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="productName">Product Name</label>
          <input
            id="productName"
            name="productName"
            type="text"
            placeholder="Enter product name"
            value={orderForm.productName}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="quantity">Quantity</label>
          <input
            id="quantity"
            name="quantity"
            type="number"
            min="1"
            placeholder="Enter quantity"
            value={orderForm.quantity}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="orderDate">Order Date</label>
          <input
            id="orderDate"
            name="orderDate"
            type="date"
            value={orderForm.orderDate}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="amount">Amount</label>
          <input
            id="amount"
            name="amount"
            type="number"
            min="0"
            step="0.01"
            placeholder="Enter amount"
            value={orderForm.amount}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            name="status"
            value={orderForm.status}
            onChange={handleChange}
            required
          >
            <option value="" disabled>
              Select status
            </option>
            <option value="Pending">Pending</option>
            <option value="Processing">Processing</option>
            <option value="Shipped">Shipped</option>
            <option value="Delivered">Delivered</option>
          </select>
        </div>

        <div className="form-field full-width">
          <label htmlFor="shippingAddress">Shipping Address</label>
          <textarea
            id="shippingAddress"
            name="shippingAddress"
            rows="4"
            placeholder="Enter shipping address"
            value={orderForm.shippingAddress}
            onChange={handleChange}
            required
          />
        </div>

        <button className="submit-user-button" type="submit">
          {editingOrder ? 'Update Order' : 'Submit Order'}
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

export default AddOrder
