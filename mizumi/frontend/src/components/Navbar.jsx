import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="bg-white shadow-lg border-b border-gray-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">M</span>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-pink-600 to-purple-600 bg-clip-text text-transparent">
              MizShop
            </span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link 
              to="/" 
              className="text-gray-700 hover:text-pink-600 font-medium transition-colors duration-200"
            >
              Products
            </Link>
            {user && (
              <Link 
                to="/cart" 
                className="text-gray-700 hover:text-pink-600 font-medium transition-colors duration-200"
              >
                Cart
              </Link>
            )}
            {user && (
              <Link 
                to="/orders" 
                className="text-gray-700 hover:text-pink-600 font-medium transition-colors duration-200"
              >
                Orders
              </Link>
            )}
            {user && user.role === 'admin' && (
              <Link 
                to="/admin" 
                className="text-gray-700 hover:text-pink-600 font-medium transition-colors duration-200"
              >
                Admin
              </Link>
            )}
            {!user ? (
              <div className="flex items-center space-x-4">
                <Link 
                  to="/login" 
                  className="text-gray-700 hover:text-pink-600 font-medium transition-colors duration-200"
                >
                  Login
                </Link>
                <Link 
                  to="/register" 
                  className="bg-gradient-to-r from-pink-600 to-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:from-pink-700 hover:to-purple-700 transition-all duration-200 shadow-md hover:shadow-lg"
                >
                  Register
                </Link>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-medium">
                      {user && (user.name && typeof user.name === 'string' && user.name.length > 0
                        ? user.name.charAt(0).toUpperCase()
                        : user.email && typeof user.email === 'string' && user.email.length > 0
                          ? user.email.charAt(0).toUpperCase()
                          : '?')}
                    </span>
                  </div>
                  <div className="hidden sm:block">
                    <div className="text-sm font-medium text-gray-900">
                      {user.name || user.email}
                    </div>
                    <div className="text-xs text-gray-500 capitalize">{user.role}</div>
                  </div>
                </div>
                <button 
                  onClick={handleLogout} 
                  className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-200 transition-colors duration-200"
                >
                  Logout
                </button>
              </div>
            )}
          </nav>

          {/* Mobile menu button */}
          <button 
            className="md:hidden p-2 rounded-lg text-gray-700 hover:text-pink-600 hover:bg-gray-100 transition-colors duration-200" 
            onClick={() => setOpen(!open)}
          >
            <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="md:hidden border-t border-gray-200 bg-white shadow-lg">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link 
                to="/" 
                className="block px-3 py-2 text-gray-700 hover:text-pink-600 hover:bg-gray-50 rounded-lg transition-colors duration-200"
                onClick={() => setOpen(false)}
              >
                Products
              </Link>
              {user && (
                <Link 
                  to="/cart" 
                  className="block px-3 py-2 text-gray-700 hover:text-pink-600 hover:bg-gray-50 rounded-lg transition-colors duration-200"
                  onClick={() => setOpen(false)}
                >
                  Cart
                </Link>
              )}
              {user && (
                <Link 
                  to="/orders" 
                  className="block px-3 py-2 text-gray-700 hover:text-pink-600 hover:bg-gray-50 rounded-lg transition-colors duration-200"
                  onClick={() => setOpen(false)}
                >
                  Orders
                </Link>
              )}
              {user && user.role === 'admin' && (
                <Link 
                  to="/admin" 
                  className="block px-3 py-2 text-gray-700 hover:text-pink-600 hover:bg-gray-50 rounded-lg transition-colors duration-200"
                  onClick={() => setOpen(false)}
                >
                  Admin
                </Link>
              )}
              {!user ? (
                <div className="space-y-2 pt-2">
                  <Link 
                    to="/login" 
                    className="block px-3 py-2 text-gray-700 hover:text-pink-600 hover:bg-gray-50 rounded-lg transition-colors duration-200"
                    onClick={() => setOpen(false)}
                  >
                    Login
                  </Link>
                  <Link 
                    to="/register" 
                    className="block px-3 py-2 bg-gradient-to-r from-pink-600 to-purple-600 text-white rounded-lg font-medium hover:from-pink-700 hover:to-purple-700 transition-all duration-200"
                    onClick={() => setOpen(false)}
                  >
                    Register
                  </Link>
                </div>
              ) : (
                <div className="pt-2 space-y-2">
                  <div className="px-3 py-2 flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-600 rounded-full flex items-center justify-center">
                      <span className="text-white text-sm font-medium">
                        {user && (user.name && typeof user.name === 'string' && user.name.length > 0
                          ? user.name.charAt(0).toUpperCase()
                          : user.email && typeof user.email === 'string' && user.email.length > 0
                            ? user.email.charAt(0).toUpperCase()
                            : '?')}
                      </span>
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">{user.name || user.email}</div>
                      <div className="text-xs text-gray-500 capitalize">{user.role}</div>
                    </div>
                  </div>
                  <button 
                    onClick={() => { setOpen(false); handleLogout(); }} 
                    className="w-full text-left px-3 py-2 text-gray-700 hover:text-pink-600 hover:bg-gray-50 rounded-lg transition-colors duration-200"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

export default Navbar; 