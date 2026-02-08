import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { mockStats } from '../data/mock';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <h1 className="hero-title">
          All-in-One School & Academic Management Platform
        </h1>
        <p className="hero-subtitle">
          Manage students, staff, attendance, fees, and academics from one powerful platform. 
          Trusted by schools, tuition centers, and academies worldwide.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
          <Link to="/register" className="btn-primary flex items-center gap-2">
            Get Started Free
            <ArrowRight className="h-5 w-5" />
          </Link>
          <Link to="/login" className="btn-secondary">
            Login
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mt-16 max-w-4xl mx-auto">
          {mockStats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl font-bold text-text-primary mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-text-secondary">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Hero Image */}
        <div className="mt-16 max-w-5xl mx-auto">
          <img
            src="https://images.unsplash.com/photo-1669023414162-5bb06bbff0ec?w=1200&h=600&fit=crop"
            alt="Educational Management Dashboard"
            className="rounded-lg shadow-2xl border border-border-light w-full"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
