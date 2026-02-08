import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, GraduationCap } from 'lucide-react';
import { mockLoginUsers } from '../data/mock';

const Login = () => {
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

    // Mock login validation
    if (
      formData.email === mockLoginUsers.school.email &&
      formData.password === mockLoginUsers.school.password
    ) {
      localStorage.setItem('userRole', 'school');
      localStorage.setItem('userEmail', formData.email);
      alert('Login successful! Welcome to EduManage.');
      navigate('/');
    } else {
      setError('Invalid email or password. Try demo@school.com / demo123');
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
          <h1 className="heading-2 mb-2">School Login</h1>
          <p className="body-medium text-text-secondary">
            Sign in to your institution dashboard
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
                Email Address
              </label>
              <input
                id="email"
                type="email"
                required
                className="w-full px-4 py-3 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-primary bg-white"
                placeholder="you@institution.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            <div>
              <label htmlFor="password" className="block body-medium text-text-primary mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  className="w-full px-4 py-3 border border-border-light rounded-lg focus:outline-none focus:ring-2 focus:ring-accent-primary bg-white pr-12"
                  placeholder="Enter your password"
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

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded border-border-medium" />
                <span className="body-small text-text-secondary">Remember me</span>
              </label>
              <a href="#" className="body-small link-text">
                Forgot password?
              </a>
            </div>

            <button type="submit" className="btn-primary w-full">
              Sign In
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="body-small text-text-secondary">
              Don't have an account?{' '}
              <Link to="/register" className="link-text">
                Register here
              </Link>
            </p>
            <p className="body-small text-text-secondary mt-2">
              Platform admin?{' '}
              <Link to="/admin-login" className="link-text">
                Admin login
              </Link>
            </p>
          </div>

          <div className="mt-6 p-4 bg-accent-wash rounded-lg">
            <p className="body-small text-text-secondary mb-2 font-medium">Demo Credentials:</p>
            <p className="caption text-text-muted">Email: demo@school.com</p>
            <p className="caption text-text-muted">Password: demo123</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
