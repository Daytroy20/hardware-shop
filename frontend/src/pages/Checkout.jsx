export default function Checkout({ cart }) {
    const total = cart.reduce((sum, item) => sum + item.qty * item.selling_price, 0);
  
    return (
      <div>
        <h2 className="mb-4">💳 Checkout</h2>
        {cart.length === 0 ? (
          <p>No items in cart to checkout.</p>
        ) : (
          <>
            <p>Review and confirm your purchase:</p>
            <ul className="list-group mb-3">
              {cart.map(item => (
                <li key={item.id} className="list-group-item d-flex justify-content-between align-items-center">
                  <span>{item.name} (x{item.qty})</span>
                  <span>KES {(item.qty * item.selling_price).toFixed(2)}</span>
                </li>
              ))}
            </ul>
            <h5 className="text-end">Total: KES {total.toFixed(2)}</h5>
            <button className="btn btn-primary w-100 mt-3">
              <i className="bi bi-cash me-2"></i> Pay Now
            </button>
          </>
        )}
      </div>
    );
  }
  