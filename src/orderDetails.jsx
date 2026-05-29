function OrderDetails({ orders, onAddOrderClick, onEditOrder, onDeleteOrder }) {
  return (
    <section className="user-list-panel" aria-labelledby="order-list-title">
      <div className="panel-heading user-list-heading">
        <div>
          <h2 id="order-list-title">Order Details</h2>
          <span>List of orders added from the Add/Edit Order page.</span>
        </div>
        <button className="submit-user-button" type="button" onClick={onAddOrderClick}>
          Add Order
        </button>
      </div>

      {orders.length === 0 ? (
        <div className="empty-state">
          <h3>No orders added yet</h3>
          <p>Click Add Order to create your first order record.</p>
        </div>
      ) : (
        <div className="user-table-wrap">
          <table className="user-table order-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Product</th>
                <th>Quantity</th>
                <th>Order Date</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Shipping Address</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id}>
                  <td>{order.customerName}</td>
                  <td>{order.productName}</td>
                  <td>{order.quantity}</td>
                  <td>{order.orderDate}</td>
                  <td>{Number(order.amount).toFixed(2)}</td>
                  <td>
                    <span className="status-pill">{order.status}</span>
                  </td>
                  <td>{order.shippingAddress}</td>
                  <td>
                    <div className="table-actions">
                      <button type="button" onClick={() => onEditOrder(order)}>
                        Edit
                      </button>
                      <button
                        className="delete-action"
                        type="button"
                        onClick={() => onDeleteOrder(order.id)}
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

export default OrderDetails
