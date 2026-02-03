'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle2, 
  ArrowRight,
  Smartphone,
  Monitor,
  Building2,
  HelpCircle,
  MessageCircle
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';

const plans = [
  {
    name: 'MyNursePal App',
    description: 'For individual nurses and clinicians',
    icon: Smartphone,
    price: 'Free',
    priceDetail: 'Always free for individuals',
    color: 'coral',
    features: [
      'Patient documentation',
      'Schedule management',
      'Secure messaging',
      'Offline mode',
      'Voice-to-text notes',
      'GPS visit verification',
      'Basic reporting',
      'Community access',
    ],
    cta: { label: 'Download Free', href: '/download' },
    highlight: false,
  },
  {
    name: 'Pro Team',
    description: 'For care teams and small agencies',
    icon: Monitor,
    price: '$29',
    priceDetail: 'per user / month',
    color: 'teal',
    features: [
      'Everything in Free, plus:',
      'Pro Command Center access',
      'Team dashboards',
      'Shared care plans',
      'Visit scheduling',
      'Compliance tracking',
      'Basic integrations',
      'Email support',
    ],
    cta: { label: 'Start Free Trial', href: '/demo' },
    highlight: true,
  },
  {
    name: 'Enterprise',
    description: 'For large organizations',
    icon: Building2,
    price: 'Custom',
    priceDetail: 'Contact for pricing',
    color: 'navy',
    features: [
      'Everything in Pro, plus:',
      'Unlimited users',
      'Multi-location management',
      'Advanced analytics',
      'Custom workflows',
      'API access',
      'SSO integration',
      'Dedicated support',
      'Custom onboarding',
    ],
    cta: { label: 'Contact Sales', href: '/company/contact' },
    highlight: false,
  },
];

const faqs = [
  {
    question: 'Is the mobile app really free?',
    answer: 'Yes! The MyNursePal mobile app is completely free for individual nurses and clinicians. We believe every caregiver deserves access to quality tools. The free tier includes all core features for personal use.',
  },
  {
    question: 'What\'s included in the free trial?',
    answer: 'The free trial gives you full access to Pro Team features for 14 days. No credit card required. You can add up to 10 team members during the trial period.',
  },
  {
    question: 'Can I upgrade or downgrade at any time?',
    answer: 'Absolutely. You can upgrade to a higher plan at any time and your new features will be available immediately. If you downgrade, the change takes effect at the end of your billing period.',
  },
  {
    question: 'Do you offer discounts for nonprofits?',
    answer: 'Yes, we offer special pricing for registered nonprofit organizations. Contact our sales team to learn more about our nonprofit program.',
  },
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards, ACH bank transfers, and can arrange invoicing for Enterprise customers. All payments are processed securely.',
  },
  {
    question: 'Is there a contract or commitment?',
    answer: 'Pro Team plans are billed monthly with no long-term commitment. Enterprise plans typically involve annual agreements with custom terms.',
  },
];

export default function PricingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="section bg-gradient-to-b from-cream-50 to-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge>Pricing</Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-6 font-display text-display-md md:text-display-lg font-bold text-navy-900"
            >
              Simple, Transparent Pricing
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-lg text-navy-600"
            >
              Start free, scale as you grow. No hidden fees, no surprises.
            </motion.p>
          </div>

          {/* Pricing Cards */}
          <div className="mt-16 grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                className={`relative rounded-3xl p-8 ${
                  plan.highlight 
                    ? 'bg-gradient-to-br from-teal-600 to-teal-700 text-white shadow-glow-teal' 
                    : 'bg-white border border-navy-100'
                }`}
              >
                {plan.highlight && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-coral-500 text-white text-xs font-semibold px-4 py-1 rounded-full">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${
                  plan.highlight ? 'bg-white/20' : 
                  plan.color === 'coral' ? 'bg-coral-50' : 
                  plan.color === 'teal' ? 'bg-teal-50' : 'bg-navy-50'
                }`}>
                  <plan.icon className={`w-7 h-7 ${
                    plan.highlight ? 'text-white' : 
                    plan.color === 'coral' ? 'text-coral-500' : 
                    plan.color === 'teal' ? 'text-teal-600' : 'text-navy-600'
                  }`} />
                </div>

                <h3 className={`font-display text-xl font-bold ${plan.highlight ? 'text-white' : 'text-navy-900'}`}>
                  {plan.name}
                </h3>
                <p className={`text-sm mt-1 ${plan.highlight ? 'text-teal-100' : 'text-navy-500'}`}>
                  {plan.description}
                </p>

                <div className="mt-6 mb-8">
                  <span className={`font-display text-4xl font-bold ${plan.highlight ? 'text-white' : 'text-navy-900'}`}>
                    {plan.price}
                  </span>
                  <span className={`text-sm ml-2 ${plan.highlight ? 'text-teal-100' : 'text-navy-500'}`}>
                    {plan.priceDetail}
                  </span>
                </div>

                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <CheckCircle2 className={`w-5 h-5 flex-shrink-0 ${
                        plan.highlight ? 'text-teal-200' : 'text-teal-500'
                      }`} />
                      <span className={`text-sm ${plan.highlight ? 'text-white' : 'text-navy-700'}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>

                <Button
                  href={plan.cta.href}
                  variant={plan.highlight ? 'secondary' : plan.color === 'coral' ? 'secondary' : 'primary'}
                  className={`w-full justify-center ${
                    plan.highlight ? 'bg-white text-teal-600 hover:bg-teal-50' : ''
                  }`}
                >
                  {plan.cta.label}
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section bg-white">
        <div className="container-narrow">
          <div className="text-center mb-12">
            <Badge>FAQ</Badge>
            <h2 className="mt-4 font-display text-display-sm font-bold text-navy-900">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="bg-cream-50 rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="font-display font-semibold text-navy-900 pr-4">{faq.question}</span>
                  <HelpCircle className={`w-5 h-5 text-navy-400 flex-shrink-0 transition-transform ${
                    openFaq === index ? 'rotate-180' : ''
                  }`} />
                </button>
                {openFaq === index && (
                  <div className="px-6 pb-6">
                    <p className="text-navy-600">{faq.answer}</p>
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-gradient-to-b from-white to-cream-50">
        <div className="container-narrow text-center">
          <MessageCircle className="w-16 h-16 text-teal-500 mx-auto mb-6" />
          <h2 className="font-display text-display-sm font-bold text-navy-900 mb-4">
            Have Questions?
          </h2>
          <p className="text-navy-600 mb-8 max-w-lg mx-auto">
            Our team is happy to help you find the right plan for your needs. 
            Schedule a call or send us a message.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/demo" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
              Schedule a Call
            </Button>
            <Button href="/company/contact" variant="outline" size="lg">
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
