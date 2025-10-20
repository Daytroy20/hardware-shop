import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function CartPage({ toast, cart, setCart }) {
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [receipt, setReceipt] = useState(null);
  const navigate = useNavigate();

  const cartTotal = cart.reduce((sum, i) => sum + i.qty * Number(i.selling_price), 0);
  const cartItemCount = cart.reduce((sum, i) => sum + i.qty, 0);

  const removeFromCart = id => {
    setCart(prev =>
      prev
        .map(i => (i.id === id ? { ...i, qty: i.qty - 1 } : i))
        .filter(i => i.qty > 0)
    );
    toast.info('Item quantity decreased');
  };

  const addToCart = itemToUpdate => {
    setCart(prev => {
      return prev.map(item => {
        if (item.id === itemToUpdate.id) {
          if (item.qty >= item.quantity) {
            toast.warning(`Cannot add more. Only ${item.quantity} items available.`);
            return item;
          }
          return { ...item, qty: item.qty + 1 };
        }
        return item;
      });
    });
    toast.success(`Added one more "${itemToUpdate.name}"`);
  };

  const deleteFromCart = id => {
    const item = cart.find(i => i.id === id);
    setCart(prev => prev.filter(i => i.id !== id));
    toast.success(`Removed "${item?.name}" from cart`);
  };

  const clearCart = () => {
    setCart([]);
    toast.info('Cart cleared');
  };

  const handleCheckout = async () => {
    if (cart.length === 0) {
      toast.warning('Your cart is empty');
      return;
    }

    setIsCheckingOut(true);

    try {
      const orderId = 'ORD-' + Date.now();
      const total = cart.reduce((sum, i) => sum + i.qty * Number(i.selling_price), 0);

      const payload = {
        order_id: orderId,
        total,
        items: cart.map(item => ({
          product: item.id,
          qty: item.qty,
          price: Number(item.selling_price),
          name: item.name,
        })),
      };

      const response = await fetch('http://127.0.0.1:8000/api/orders/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorData = await response.json();
        console.error('Checkout error:', errorData);
        toast.error('Checkout failed. Please try again.');
      } else {
        const data = await response.json();

        // Merge backend response with frontend data to ensure receipt completeness
        const receiptData = {
          ...data,
          total: data.total ?? total,
          items: data.items?.length > 0 ? data.items : payload.items,
          order_id: data.order_id || orderId,
          timestamp: data.timestamp || new Date().toISOString(),
        };

        setReceipt(receiptData);
        setCart([]);
        toast.success(`Order placed successfully! Order ID: ${receiptData.order_id}`);
      }
    } catch (error) {
      console.error('Checkout error:', error);
      toast.error('Something went wrong. Please try again.');
    } finally {
      setIsCheckingOut(false);
    }
  };

  const printReceipt = () => {
    if (!receipt) return;
    const printContent = document.getElementById('receipt-content').innerHTML;
    const originalContents = document.body.innerHTML;

    document.body.innerHTML = printContent;
    window.print();
    document.body.innerHTML = originalContents;
    window.location.reload();
  };

  return (
    <div className="container mt-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="text-primary fw-bold mb-0">🛒 Your Shopping Cart ({cartItemCount} items)</h2>
        {cart.length > 0 && (
          <button className="btn btn-outline-danger btn-sm" onClick={clearCart}>
            <i className="bi bi-trash me-1"></i>Clear All
          </button>
        )}
      </div>

      {cart.length === 0 ? (
        <div className="d-flex flex-column align-items-center justify-content-center py-5 text-center">
          <i className="bi bi-cart-x display-1 text-muted mb-3"></i>
          <h5 className="text-muted">Your cart is empty</h5>
          <p className="text-muted">Add some products to get started!</p>
          <Link to="/" className="btn btn-primary">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="row">
          <div className="col-lg-8">
            <div className="card shadow-sm mb-4">
              <div className="card-header bg-light">
                <h5 className="mb-0">Items in Cart</h5>
              </div>
              <ul className="list-group list-group-flush">
                {cart.map(item => (
                  <li key={item.id} className="list-group-item p-3">
                    <div className="d-flex align-items-center">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="rounded me-3"
                        style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                      />
                      <div className="flex-grow-1">
                        <h6 className="mb-1">{item.name}</h6>
                        <small className="text-muted d-block mb-2">{item.category}</small>
                        <div className="d-flex justify-content-between align-items-center">
                          <div className="btn-group btn-group-sm">
                            <button className="btn btn-outline-secondary" onClick={() => removeFromCart(item.id)}>
                              <i className="bi bi-dash"></i>
                            </button>
                            <span className="btn btn-outline-secondary disabled">{item.qty}</span>
                            <button
                              className="btn btn-outline-secondary"
                              onClick={() => addToCart(item)}
                              disabled={item.qty >= item.quantity}
                            >
                              <i className="bi bi-plus"></i>
                            </button>
                          </div>
                          <button className="btn btn-outline-danger btn-sm" onClick={() => deleteFromCart(item.id)}>
                            <i className="bi bi-trash"></i> Remove
                          </button>
                        </div>
                        <div className="d-flex justify-content-between mt-2">
                          <small>
                            KES {item.selling_price.toFixed(2)} × {item.qty}
                          </small>
                          <strong className="text-success">KES {(item.qty * item.selling_price).toFixed(2)}</strong>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <Link to="/" className="btn btn-link">
              <i className="bi bi-arrow-left me-1"></i> Continue Shopping
            </Link>
          </div>

          <div className="col-lg-4">
            <div className="card shadow-sm p-3">
              <h5 className="card-title mb-3">Order Summary</h5>
              <div className="d-flex justify-content-between mb-2">
                <span>Total Items:</span>
                <strong>{cartItemCount}</strong>
              </div>
              <div className="d-flex justify-content-between mb-3">
                <span>Subtotal:</span>
                <strong>KES {cartTotal.toFixed(2)}</strong>
              </div>
              <hr />
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h4 className="mb-0">Grand Total:</h4>
                <h4 className="mb-0 text-success">KES {cartTotal.toFixed(2)}</h4>
              </div>
              <button
                className="btn btn-success btn-lg w-100"
                onClick={handleCheckout}
                disabled={isCheckingOut || cart.length === 0}
              >
                {isCheckingOut ? (
                  <>
                    <span className="spinner-border spinner-border-sm me-2"></span>
                    Processing...
                  </>
                ) : (
                  <>
                    <i className="bi bi-credit-card me-2"></i>Proceed to Checkout
                  </>
                )}
              </button>
              <small className="text-muted d-block text-center mt-2">Secure payment processing</small>
            </div>
          </div>
        </div>
      )}

      {/* Receipt Modal */}
      {receipt && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
          onClick={() => setReceipt(null)} // click outside closes modal
        >
          <div className="modal-dialog" onClick={e => e.stopPropagation()}>
            <div className="modal-content p-3">
              <div className="modal-header">
                <h5 className="modal-title">Order Receipt</h5>
                <button type="button" className="btn-close" onClick={() => setReceipt(null)} aria-label="Close"></button>
              </div>
              <div className="modal-body" id="receipt-content" style={{ whiteSpace: 'pre-wrap' }}>
                <p>
                  <strong>Order ID:</strong> {receipt.order_id || receipt.id}
                </p>
                <p>
                  <strong>Date:</strong> {new Date(receipt.timestamp || receipt.created_at || Date.now()).toLocaleString()}
                </p>
                <p>
                  <strong>Total:</strong> KES {receipt.total?.toFixed(2) ?? 'N/A'}
                </p>
                <h6>Items:</h6>
                <ul>
                  {(receipt.items || []).map((item, idx) => (
                    <li key={idx}>
                      Qty: {item.qty} - {item.name || `Product ID: ${item.product}`} - Price: KES {item.price?.toFixed(2) ?? 'N/A'}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary me-auto" onClick={printReceipt}>
                  <i className="bi bi-printer"></i> Print Receipt
                </button>
                <button
                  className="btn btn-primary"
                  onClick={() => {
                    setReceipt(null);
                    navigate('/');
                  }}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CartPage;
