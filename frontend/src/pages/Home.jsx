import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

const API_URL = 'http://127.0.0.1:8000/api/products/';

function Home({ toast, cart, setCart }) {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCat, setSelectedCat] = useState('All');

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch(API_URL, {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,  // Add JWT token here
      },
    })
      .then(res => {
        if (!res.ok) {
          throw new Error('Failed to fetch products - Unauthorized or server error');
        }
        return res.json();
      })
      .then(data => setProducts(data.results ?? data))
      .catch(err => {
        console.error('Error fetching products:', err);
        toast.error(err.message);
      });
  }, [toast]);

  const categories = ['All', ...new Set(products.map(p => p.category))];

  const displayed = products.filter(p => {
    const nameMatch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const catMatch = selectedCat === 'All' || p.category === selectedCat;
    return nameMatch && catMatch;
  });

  const addToCart = product => {
    setCart(prev => {
      const found = prev.find(i => i.id === product.id);
      if (found) {
        if (found.qty >= product.quantity) {
          toast.warning(`Cannot add more. Only ${product.quantity} items available.`);
          return prev;
        }
        return prev.map(i =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      } else {
        return [
          ...prev,
          {
            ...product,
            qty: 1,
            quantity: product.quantity,
            selling_price: Number(product.selling_price),
          },
        ];
      }
    });
    toast.success(`Added "${product.name}" to cart`);
  };

  const cartItemCount = cart.reduce((sum, i) => sum + i.qty, 0);

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)',
      padding: '20px'
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto'
      }}>
        {/* Header Section */}
        <div className="d-flex justify-content-between align-items-center mb-4" style={{
          background: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(20px)',
          padding: '25px 35px',
          borderRadius: '20px',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)'
        }}>
          <div>
            <h1 className="fw-bold mb-0" style={{
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              fontSize: '36px',
              fontWeight: '800',
              textShadow: '0 2px 10px rgba(0, 0, 0, 0.1)'
            }}>
              🛒 Premium Store
            </h1>
            <p style={{
              color: '#64748b',
              margin: '5px 0 0',
              fontSize: '16px'
            }}>
              Discover amazing products at unbeatable prices
            </p>
          </div>
          
          {cart.length > 0 && (
            <div className="d-flex align-items-center" style={{ gap: '15px' }}>
              <span className="fs-6" style={{
                background: 'linear-gradient(135deg, #ff6b6b, #feca57)',
                color: 'white',
                padding: '8px 16px',
                borderRadius: '25px',
                fontSize: '14px',
                fontWeight: '600',
                boxShadow: '0 5px 15px rgba(255, 107, 107, 0.3)'
              }}>
                {cartItemCount} item{cartItemCount !== 1 ? 's' : ''}
              </span>
              <Link className="btn btn-sm" to="/cart" style={{
                background: 'linear-gradient(135deg, #667eea, #764ba2)',
                color: 'white',
                border: 'none',
                padding: '12px 24px',
                borderRadius: '15px',
                fontSize: '14px',
                fontWeight: '600',
                textDecoration: 'none',
                transition: 'all 0.3s ease',
                boxShadow: '0 8px 25px rgba(102, 126, 234, 0.3)'
              }}>
                View Cart 🛍️
              </Link>
            </div>
          )}
        </div>

        {/* Search and Filter Section */}
        <div className="row gy-3 mb-4">
          <div className="col-md-6">
            <div style={{ position: 'relative' }}>
              <span style={{
                position: 'absolute',
                left: '20px',
                top: '50%',
                transform: 'translateY(-50%)',
                fontSize: '20px',
                color: '#64748b',
                zIndex: 2
              }}>
                🔍
              </span>
              <input
                className="form-control form-control-lg"
                style={{
                  paddingLeft: '55px',
                  padding: '18px 20px 18px 55px',
                  fontSize: '16px',
                  border: '2px solid rgba(255, 255, 255, 0.3)',
                  borderRadius: '15px',
                  background: 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(10px)',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                  transition: 'all 0.3s ease'
                }}
                placeholder="Search for amazing products..."
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
          
          <div className="col-md-6">
            <div style={{ position: 'relative' }}>
              <span style={{
                position: 'absolute',
                left: '20px',
                top: '50%',
                transform: 'translateY(-50%)',
                fontSize: '20px',
                color: '#64748b',
                zIndex: 2
              }}>
                📂
              </span>
              <select
                className="form-select form-select-lg"
                style={{
                  paddingLeft: '55px',
                  padding: '18px 20px 18px 55px',
                  fontSize: '16px',
                  border: '2px solid rgba(255, 255, 255, 0.3)',
                  borderRadius: '15px',
                  background: 'rgba(255, 255, 255, 0.9)',
                  backdropFilter: 'blur(10px)',
                  boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
                  transition: 'all 0.3s ease'
                }}
                value={selectedCat}
                onChange={e => setSelectedCat(e.target.value)}
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {displayed.length === 0 ? (
          <div className="text-center py-5" style={{
            background: 'rgba(255, 255, 255, 0.8)',
            backdropFilter: 'blur(20px)',
            borderRadius: '20px',
            border: '1px solid rgba(255, 255, 255, 0.2)',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
            padding: '80px 20px'
          }}>
            <div style={{
              fontSize: '64px',
              marginBottom: '20px',
              opacity: 0.6
            }}>
              🔍
            </div>
            <h3 className="mt-3" style={{
              color: '#64748b',
              marginBottom: '10px',
              fontSize: '24px',
              fontWeight: '600'
            }}>
              No products found
            </h3>
            <p style={{
              color: '#94a3b8',
              fontSize: '16px'
            }}>
              Try adjusting your search or filter criteria
            </p>
          </div>
        ) : (
          <div className="row">
            {displayed.map(p => {
              const cartItem = cart.find(item => item.id === p.id);
              const inCart = cartItem ? cartItem.qty : 0;

              const imageSrc = p.image?.startsWith('http')
                ? p.image
                : `http://127.0.0.1:8000${p.image}`;

              return (
                <div className="col-6 col-md-4 col-lg-3 mb-4" key={p.id}>
                  <div className="card h-100 border-0 position-relative premium-card" style={{
                    background: 'rgba(255, 255, 255, 0.95)',
                    backdropFilter: 'blur(20px)',
                    borderRadius: '20px',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
                    overflow: 'hidden',
                    transition: 'all 0.3s ease'
                  }}>
                    {/* Cart Badge */}
                    {inCart > 0 && (
                      <span className="position-absolute top-0 end-0 translate-middle rounded-pill z-index-1" style={{
                        background: 'linear-gradient(135deg, #10b981, #059669)',
                        color: 'white',
                        width: '35px',
                        height: '35px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '14px',
                        fontWeight: '700',
                        boxShadow: '0 5px 15px rgba(16, 185, 129, 0.4)',
                        top: '15px',
                        right: '15px'
                      }}>
                        {inCart}
                      </span>
                    )}

                    {/* Product Image */}
                    <div style={{
                      position: 'relative',
                      height: '200px',
                      overflow: 'hidden',
                      background: 'linear-gradient(135deg, #f8fafc, #e2e8f0)'
                    }}>
                      <img
                        src={imageSrc}
                        className="card-img-top"
                        alt={p.name}
                        style={{ 
                          height: '200px', 
                          objectFit: 'cover',
                          width: '100%',
                          transition: 'transform 0.3s ease'
                        }}
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://via.placeholder.com/300x200/f1f5f9/64748b?text=No+Image';
                        }}
                      />
                      
                      {/* Stock Status Overlay */}
                      <div style={{
                        position: 'absolute',
                        bottom: '10px',
                        left: '10px'
                      }}>
                        {p.quantity === 0 ? (
                          <span className="mb-1" style={{
                            background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                            color: 'white',
                            padding: '4px 12px',
                            borderRadius: '20px',
                            fontSize: '12px',
                            fontWeight: '600',
                            boxShadow: '0 5px 15px rgba(239, 68, 68, 0.4)'
                          }}>
                            Out of Stock
                          </span>
                        ) : (
                          <span className="mb-1" style={{
                            background: 'linear-gradient(135deg, #10b981, #059669)',
                            color: 'white',
                            padding: '4px 12px',
                            borderRadius: '20px',
                            fontSize: '12px',
                            fontWeight: '600',
                            boxShadow: '0 5px 15px rgba(16, 185, 129, 0.4)'
                          }}>
                            In Stock: {p.quantity}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Product Details */}
                    <div className="card-body d-flex flex-column" style={{ padding: '25px' }}>
                      <div style={{ marginBottom: '12px' }}>
                        <span className="text-dark mb-1" style={{
                          background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                          color: 'white',
                          padding: '4px 12px',
                          borderRadius: '15px',
                          fontSize: '11px',
                          fontWeight: '600',
                          textTransform: 'uppercase',
                          letterSpacing: '0.5px'
                        }}>
                          {p.category}
                        </span>
                      </div>

                      <h5 className="card-title" style={{
                        fontSize: '18px',
                        fontWeight: '700',
                        color: '#1e293b',
                        marginBottom: '8px',
                        lineHeight: '1.3'
                      }}>
                        {p.name}
                      </h5>

                      <h6 className="fw-bold" style={{
                        fontSize: '20px',
                        fontWeight: '800',
                        background: 'linear-gradient(135deg, #10b981, #059669)',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        marginBottom: '12px'
                      }}>
                        KES {Number(p.selling_price).toLocaleString()}
                      </h6>

                      <p className="small flex-grow-1" style={{
                        color: '#64748b',
                        fontSize: '14px',
                        lineHeight: '1.5',
                        marginBottom: '20px'
                      }}>
                        {p.description}
                      </p>

                      <button
                        className="btn btn-sm mt-auto premium-button"
                        disabled={p.quantity === 0 || inCart >= p.quantity}
                        onClick={() => addToCart(p)}
                        style={{
                          width: '100%',
                          padding: '14px',
                          border: 'none',
                          borderRadius: '12px',
                          fontSize: '14px',
                          fontWeight: '600',
                          cursor: p.quantity === 0 || inCart >= p.quantity ? 'not-allowed' : 'pointer',
                          transition: 'all 0.3s ease',
                          background: p.quantity === 0 || inCart >= p.quantity 
                            ? 'linear-gradient(135deg, #94a3b8, #64748b)'
                            : 'linear-gradient(135deg, #667eea, #764ba2)',
                          color: 'white',
                          boxShadow: p.quantity === 0 || inCart >= p.quantity 
                            ? 'none'
                            : '0 8px 25px rgba(102, 126, 234, 0.3)',
                          opacity: p.quantity === 0 || inCart >= p.quantity ? 0.6 : 1
                        }}
                      >
                        🛒 {inCart >= p.quantity ? 'Max Reached' : 'Add to Cart'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Custom CSS for additional effects */}
      <style jsx>{`
        .premium-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.15);
        }
        
        .premium-card img:hover {
          transform: scale(1.05);
        }
        
        .premium-button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 12px 35px rgba(102, 126, 234, 0.4);
        }
        
        .form-control:focus,
        .form-select:focus {
          border-color: #667eea;
          box-shadow: 0 15px 40px rgba(102, 126, 234, 0.2);
        }
      `}</style>
    </div>
  );
}

export default Home;