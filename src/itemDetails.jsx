const products = [
  {
    id: 'P-1001',
    name: 'Wireless Headphones',
    category: 'Electronics',
    price: 89.99,
    stock: 'In Stock',
    description: 'Noise-isolating headphones with 32-hour battery life.',
    imageUrl:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'P-1002',
    name: 'Smart Watch',
    category: 'Wearables',
    price: 149.99,
    stock: 'In Stock',
    description: 'Track activity, notifications, heart rate, and sleep.',
    imageUrl:
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'P-1003',
    name: 'Office Backpack',
    category: 'Accessories',
    price: 59.5,
    stock: 'Limited Stock',
    description: 'Water-resistant laptop backpack with organized storage.',
    imageUrl:
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'P-1004',
    name: 'Bluetooth Speaker',
    category: 'Audio',
    price: 44.99,
    stock: 'In Stock',
    description: 'Compact speaker with clear sound and portable design.',
    imageUrl:
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'P-1005',
    name: 'Desk Lamp',
    category: 'Home Office',
    price: 34.75,
    stock: 'In Stock',
    description: 'Adjustable LED lamp with warm and cool light modes.',
    imageUrl:
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'P-1006',
    name: 'Travel Mug',
    category: 'Lifestyle',
    price: 19.99,
    stock: 'Out of Stock',
    description: 'Insulated stainless steel mug for hot and cold drinks.',
    imageUrl:
      'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=800&q=80',
  },
]

function ItemDetails({ onPurchase }) {
  return (
    <section className="items-panel" aria-labelledby="items-title">
      <div className="panel-heading user-list-heading">
        <div>
          <h2 id="items-title">Item Details</h2>
          <span>Products available for users to purchase.</span>
        </div>
      </div>

      <div className="product-grid">
        {products.map((product) => (
          <article className="product-card" key={product.id}>
            <div className="product-image">
              <img src={product.imageUrl} alt={product.name} loading="lazy" />
            </div>
            <div className="product-card-body">
              <div className="product-meta">
                <span>{product.category}</span>
                <span>{product.id}</span>
              </div>
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <div className="product-footer">
                <div>
                  <strong>${product.price.toFixed(2)}</strong>
                  <span>{product.stock}</span>
                </div>
                <button
                  type="button"
                  disabled={product.stock === 'Out of Stock'}
                  onClick={() => onPurchase?.(product)}
                >
                  Purchase
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default ItemDetails
