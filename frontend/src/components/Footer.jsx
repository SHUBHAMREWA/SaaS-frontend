import React from 'react';
import { GraduationCap, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-bg-page border-t border-border-light py-12">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* About Section */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center gap-2 text-text-primary font-semibold text-lg mb-4">
              <GraduationCap className="h-6 w-6 text-accent-primary" />
              <span>EduManage</span>
            </Link>
            <p className="body-medium text-text-secondary mb-6 max-w-md">
              The all-in-one school and academic management platform trusted by educational institutions worldwide. 
              Simplify operations, enhance communication, and focus on what matters most - education.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-text-muted hover:text-accent-text" aria-label="Facebook">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-text-muted hover:text-accent-text" aria-label="Twitter">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-text-muted hover:text-accent-text" aria-label="LinkedIn">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-text-muted hover:text-accent-text" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-text-primary mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#services" className="body-small text-text-secondary hover:text-accent-text">Services</a></li>
              <li><a href="#features" className="body-small text-text-secondary hover:text-accent-text">Features</a></li>
              <li><a href="#pricing" className="body-small text-text-secondary hover:text-accent-text">Pricing</a></li>
              <li><a href="#about" className="body-small text-text-secondary hover:text-accent-text">About Us</a></li>
              <li><Link to="/login" className="body-small text-text-secondary hover:text-accent-text">Login</Link></li>
              <li><Link to="/register" className="body-small text-text-secondary hover:text-accent-text">Register</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-text-primary mb-4">Contact Us</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Mail className="h-5 w-5 text-accent-text flex-shrink-0 mt-0.5" />
                <span className="body-small text-text-secondary">support@edumanage.com</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="h-5 w-5 text-accent-text flex-shrink-0 mt-0.5" />
                <span className="body-small text-text-secondary">+1 (555) 123-4567</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-5 w-5 text-accent-text flex-shrink-0 mt-0.5" />
                <span className="body-small text-text-secondary">123 Education Street, Learning City, ED 12345</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border-light pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="body-small text-text-muted">
              © {new Date().getFullYear()} EduManage. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="body-small text-text-muted hover:text-accent-text">Privacy Policy</a>
              <a href="#" className="body-small text-text-muted hover:text-accent-text">Terms of Service</a>
              <a href="#" className="body-small text-text-muted hover:text-accent-text">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
