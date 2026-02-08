import React from 'react';
import { School, BookOpen, GraduationCap } from 'lucide-react';
import { mockServices } from '../data/mock';

const iconMap = {
  school: School,
  bookOpen: BookOpen,
  graduationCap: GraduationCap
};

const Services = () => {
  return (
    <section id="services" className="py-24 bg-bg-section">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="heading-2 mb-4">Our Services</h2>
          <p className="body-large text-text-secondary max-w-2xl mx-auto">
            Comprehensive solutions tailored for different educational institutions
          </p>
        </div>

        <div className="ai-grid">
          {mockServices.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <div key={service.id} className="product-card">
                <div className="flex items-center justify-center w-14 h-14 rounded-full bg-accent-wash mb-6">
                  <Icon className="h-7 w-7 text-accent-text" />
                </div>
                <h3 className="product-card-title">{service.title}</h3>
                <p className="product-card-description">{service.description}</p>
                <button className="mt-6 text-accent-text font-medium text-sm hover:underline">
                  Learn More →
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
