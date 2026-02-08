import React from 'react';
import { Users, CheckCircle, Shield, BarChart, MessageSquare, Calendar } from 'lucide-react';
import { mockFeatures } from '../data/mock';

const iconMap = {
  users: Users,
  checkCircle: CheckCircle,
  shield: Shield,
  barChart: BarChart,
  messageSquare: MessageSquare,
  calendar: Calendar
};

const Features = () => {
  return (
    <section id="features" className="py-24">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="heading-2 mb-4">Powerful Features</h2>
          <p className="body-large text-text-secondary max-w-2xl mx-auto">
            Everything you need to run your educational institution efficiently
          </p>
        </div>

        {/* Features Grid */}
        <div className="ai-grid mb-16">
          {mockFeatures.map((feature) => {
            const Icon = iconMap[feature.icon];
            return (
              <div key={feature.id} className="product-card">
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-accent-wash">
                    <Icon className="h-6 w-6 text-accent-text" />
                  </div>
                  <h3 className="product-card-title text-base">{feature.title}</h3>
                </div>
                <p className="product-card-description">{feature.description}</p>
              </div>
            );
          })}
        </div>

        {/* Feature Images */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <div className="rounded-lg overflow-hidden border border-border-light shadow-md">
            <img
              src="https://images.unsplash.com/photo-1758270704534-fd9715bffc0e?w=600&h=400&fit=crop"
              alt="Students using technology"
              className="w-full h-64 object-cover"
            />
          </div>
          <div className="rounded-lg overflow-hidden border border-border-light shadow-md">
            <img
              src="https://images.unsplash.com/photo-1575388902449-6bca946ad549?w=600&h=400&fit=crop"
              alt="Analytics dashboard"
              className="w-full h-64 object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
