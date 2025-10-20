import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar({ cart }) {
  const totalItemsInCart = cart.reduce((sum, item) => sum + item.qty, 0);
  const navigate = useNavigate();
  
  const handleLogout = () => {
    localStorage.clear();
    navigate("/auth");
  };
  
  const username = localStorage.getItem("username");
  const isLoggedIn = !!localStorage.getItem("token");

  return (
    <nav 
      className="navbar navbar-expand-lg navbar-light"
      style={{
        background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(255, 255, 255, 0.85) 100%)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 1000
      }}
    >
      <div className="container-fluid" style={{ padding: '15px 30px' }}>
        {/* Brand */}
        <Link 
          className="navbar-brand" 
          to="/"
          style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            fontSize: '28px',
            fontWeight: '800',
            textDecoration: 'none',
            transition: 'all 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}
        >
          <span style={{ fontSize: '32px' }}>🛍️</span>
          NALAI HARDWARE
        </Link>

        {/* Mobile Toggle */}
        <button 
          className="navbar-toggler" 
          type="button" 
          data-bs-toggle="collapse" 
          data-bs-target="#navbarNav"
          style={{
            border: 'none',
            background: 'linear-gradient(135deg, #667eea, #764ba2)',
            borderRadius: '12px',
            padding: '8px 12px',
            boxShadow: '0 5px 15px rgba(102, 126, 234, 0.3)',
            transition: 'all 0.3s ease'
          }}
        >
          <span style={{
            width: '20px',
            height: '20px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-around'
          }}>
            <div style={{ width: '100%', height: '2px', background: 'white', borderRadius: '1px' }}></div>
            <div style={{ width: '100%', height: '2px', background: 'white', borderRadius: '1px' }}></div>
            <div style={{ width: '100%', height: '2px', background: 'white', borderRadius: '1px' }}></div>
          </span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          {/* Navigation Links */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0" style={{ gap: '5px' }}>
            {isLoggedIn && (
              <>
                <li className="nav-item">
                  <Link 
                    className="nav-link" 
                    to="/"
                    style={{
                      color: '#4a5568',
                      fontWeight: '600',
                      padding: '12px 20px',
                      borderRadius: '12px',
                      transition: 'all 0.3s ease',
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = 'linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1))';
                      e.target.style.color = '#667eea';
                      e.target.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = 'transparent';
                      e.target.style.color = '#4a5568';
                      e.target.style.transform = 'translateY(0)';
                    }}
                  >
                    🏠 Home
                  </Link>
                </li>
                <li className="nav-item">
                  <Link 
                    className="nav-link" 
                    to="/about"
                    style={{
                      color: '#4a5568',
                      fontWeight: '600',
                      padding: '12px 20px',
                      borderRadius: '12px',
                      transition: 'all 0.3s ease',
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = 'linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1))';
                      e.target.style.color = '#667eea';
                      e.target.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = 'transparent';
                      e.target.style.color = '#4a5568';
                      e.target.style.transform = 'translateY(0)';
                    }}
                  >
                    ℹ️ About
                  </Link>
                </li>
                <li className="nav-item">
                  <Link 
                    className="nav-link" 
                    to="/contact"
                    style={{
                      color: '#4a5568',
                      fontWeight: '600',
                      padding: '12px 20px',
                      borderRadius: '12px',
                      transition: 'all 0.3s ease',
                      textDecoration: 'none',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '8px'
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = 'linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1))';
                      e.target.style.color = '#667eea';
                      e.target.style.transform = 'translateY(-2px)';
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = 'transparent';
                      e.target.style.color = '#4a5568';
                      e.target.style.transform = 'translateY(0)';
                    }}
                  >
                    📞 Contact
                  </Link>
                </li>
              </>
            )}
          </ul>

          {/* Right Side Actions */}
          <div className="d-flex align-items-center gap-3">
            {isLoggedIn && (
              <Link 
                className="btn position-relative" 
                to="/cart"
                style={{
                  background: 'linear-gradient(135deg, #10b981, #059669)',
                  color: 'white',
                  padding: '12px 20px',
                  borderRadius: '15px',
                  fontWeight: '600',
                  transition: 'all 0.3s ease',
                  boxShadow: '0 8px 25px rgba(16, 185, 129, 0.3)',
                  border: 'none',
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontSize: '14px'
                }}
                onMouseEnter={(e) => {
                  e.target.style.transform = 'translateY(-3px)';
                  e.target.style.boxShadow = '0 12px 35px rgba(16, 185, 129, 0.4)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.transform = 'translateY(0)';
                  e.target.style.boxShadow = '0 8px 25px rgba(16, 185, 129, 0.3)';
                }}
              >
                🛒 View Cart
                {totalItemsInCart > 0 && (
                  <span 
                    className="position-absolute top-0 start-100 translate-middle badge rounded-pill"
                    style={{
                      background: 'linear-gradient(135deg, #ef4444, #dc2626)',
                      color: 'white',
                      fontSize: '11px',
                      fontWeight: '700',
                      padding: '4px 8px',
                      minWidth: '24px',
                      height: '24px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: '0 5px 15px rgba(239, 68, 68, 0.5)',
                      animation: 'cartPulse 2s infinite'
                    }}
                  >
                    {totalItemsInCart}
                  </span>
                )}
              </Link>
            )}

            {isLoggedIn && (
              <>
                {/* User Greeting */}
                <span 
                  className="text-muted small"
                  style={{
                    background: 'rgba(102, 126, 234, 0.1)',
                    color: '#4a5568',
                    padding: '10px 16px',
                    borderRadius: '12px',
                    fontSize: '14px',
                    fontWeight: '600',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    border: '1px solid rgba(102, 126, 234, 0.2)'
                  }}
                >
                  👋 Hi, {username}
                </span>

                {/* Logout Button */}
                <button 
                  onClick={handleLogout} 
                  className="btn btn-sm"
                  style={{
                    background: 'linear-gradient(135deg, rgba(239, 68, 68, 0.1), rgba(220, 38, 38, 0.1))',
                    color: '#ef4444',
                    border: '2px solid rgba(239, 68, 68, 0.3)',
                    padding: '10px 16px',
                    borderRadius: '12px',
                    fontSize: '14px',
                    fontWeight: '600',
                    transition: 'all 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.background = 'linear-gradient(135deg, #ef4444, #dc2626)';
                    e.target.style.color = 'white';
                    e.target.style.transform = 'translateY(-2px)';
                    e.target.style.boxShadow = '0 8px 25px rgba(239, 68, 68, 0.3)';
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.background = 'linear-gradient(135deg, rgba(239, 68, 68, 0.1), rgba(220, 38, 38, 0.1))';
                    e.target.style.color = '#ef4444';
                    e.target.style.transform = 'translateY(0)';
                    e.target.style.boxShadow = 'none';
                  }}
                >
                  🚪 Logout
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Custom CSS */}
      <style jsx>{`
        @keyframes cartPulse {
          0%, 100% { 
            transform: scale(1); 
            opacity: 1;
          }
          50% { 
            transform: scale(1.1); 
            opacity: 0.8;
          }
        }
        
        @media (max-width: 991px) {
          .navbar-nav {
            margin-top: 20px;
            padding-top: 20px;
            border-top: 1px solid rgba(0, 0, 0, 0.1);
          }
          
          .d-flex.align-items-center.gap-3 {
            margin-top: 20px;
            padding-top: 20px;
            border-top: 1px solid rgba(0, 0, 0, 0.1);
            flex-direction: column;
            align-items: stretch !important;
            gap: 10px !important;
          }
          
          .d-flex.align-items-center.gap-3 > * {
            width: 100%;
            text-align: center;
            justify-content: center;
          }
        }
        
        .navbar-toggler:focus {
          box-shadow: 0 0 0 0.25rem rgba(102, 126, 234, 0.25);
        }
      `}</style>
    </nav>
  );
}

export default Navbar;