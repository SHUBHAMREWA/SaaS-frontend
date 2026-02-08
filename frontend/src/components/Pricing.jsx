import React from 'react';
import { Check } from 'lucide-react';
import { mockPricingPlans } from '../data/mock';

const Pricing = () => {
  return (
    <section id="pricing" className="py-24 bg-bg-section">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="heading-2 mb-4">Simple, Transparent Pricing</h2>
          <p className="body-large text-text-secondary max-w-2xl mx-auto">
            Choose the perfect plan for your institution. All plans include free updates and support.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {mockPricingPlans.map((plan) => (
            <div
              key={plan.id}
              className={`product-card relative ${
                plan.popular ? 'border-2 border-accent-primary shadow-lg' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-button text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <h3 className="heading-3 mb-2">{plan.name}</h3>
                <p className="body-small text-text-secondary mb-4">{plan.description}</p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-5xl font-bold text-text-primary">${plan.price}</span>
                  <span className="text-text-secondary">/{plan.period}</span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="h-5 w-5 text-accent-primary flex-shrink-0 mt-0.5" />
                    <span className="body-small text-text-body">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={plan.popular ? 'btn-primary w-full' : 'btn-secondary w-full'}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>

        <p className="text-center mt-12 text-text-secondary body-medium">
          Need a custom plan? <a href="#contact" className="link-text">Contact our sales team</a>
        </p>
      </div>
    </section>
  );
};

export default Pricing;
