import { Link, useLocation } from 'react-router-dom';

export default function Sidebar() {
  const location = useLocation();
  
  const handleLinkClick = () => {
    // Close the offcanvas manually
    const offcanvasElement = document.getElementById('mobileSidebar');
    const bsOffcanvas = window.bootstrap.Offcanvas.getInstance(offcanvasElement);
    if (bsOffcanvas) {
      bsOffcanvas.hide();
    }
  };

  const links = [
    { to: '/', icon: 'bi-house-door', label: 'Home' },
    { to: '/about', icon: 'bi-info-circle', label: 'About Us' },
    { to: '/contact', icon: 'bi-telephone', label: 'Contact' },
    
  ];

  return (
    <div className="offcanvas offcanvas-start" tabIndex="-1" id="mobileSidebar">
      <div className="offcanvas-header">
        <h5 className="offcanvas-title">Navigation</h5>
        <button type="button" className="btn-close" data-bs-dismiss="offcanvas"></button>
      </div>
      <div className="offcanvas-body">
        <ul className="nav flex-column">
          {links.map(link => (
            <li className="nav-item mb-2" key={link.to}>
              <Link
                className={`nav-link ${location.pathname === link.to ? 'active text-primary fw-bold' : 'text-dark'}`}
                to={link.to}
                onClick={handleLinkClick}
              >
                <i className={`bi ${link.icon} me-2`}></i> {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}