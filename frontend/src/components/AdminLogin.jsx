import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, GraduationCap } from 'lucide-react';
import { mockLoginUsers } from '../data/mock';

const AdminLogin = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Mock admin login validation
    if (
      formData.email === mockLoginUsers.admin.email &&
      formData.password === mockLoginUsers.admin.password
    ) {
      localStorage.setItem('userRole', 'admin');
      localStorage.setItem('userEmail', formData.email);
      alert('Admin login successful!');
      navigate('/');
    } else {
      setError('Invalid admin credentials. Try admin@platform.com / admin123');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg-section py-12 px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2 text-text-primary font-semibold text-xl mb-4">
            <GraduationCap className="h-8 w-8 text-accent-primary" />
            <span>EduManage</span>
          </Link>
          <h1 className="heading-2 mb-2">Admin Login</h1>
          <p className="body-medium text-text-secondary">
            Platform administrator access
          </p>
        </div>

        <div className="product-card">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="email" className="block body-medium text-text-primary mb-2">
                Admin Email
              </label>
              <input
                id="email"
                type="email"
                required
                className="w-full px-4 py-3 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-primary bg-white"
                placeholder="admin@platform.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="password" className="block body-medium text-text-primary mb-2">
                Admin Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  className="w-full px-4 py-3 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-primary bg-white pr-12"
                  placeholder="Enter admin password"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-text-muted"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn-primary w-full">
              Admin Sign In
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="body-small text-text-secondary">
              Not an admin?{' '}
              <Link to="/login" className="link-text">
                School login
              </Link>
            </p>
          </div>

          <div className="mt-6 p-4 bg-accent-wash rounded-lg">
            <p className="body-small text-text-secondary mb-2 font-medium">Demo Admin Credentials:</p>
            <p className="caption text-text-muted">Email: admin@platform.com</p>
            <p className="caption text-text-muted">Password: admin123</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
