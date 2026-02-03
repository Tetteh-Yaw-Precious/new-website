'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Star, Quote, ArrowRight } from 'lucide-react';
import Button from '@/components/ui/Button';
import SectionHeading from '@/components/ui/SectionHeading';

const testimonials = [
  {
    quote: "MyNursePal transformed how our team coordinates care. Documentation time dropped by 50%, and our nurses finally have time to focus on what matters—their patients.",
    author: 'Sarah Mitchell',
    role: 'Director of Nursing',
    organization: 'Sunrise Home Care',
    rating: 5,
  },
  {
    quote: "The Pro Command Center gives me complete visibility into our operations. I can spot issues before they become problems and make data-driven decisions with confidence.",
    author: 'Michael Chen',
    role: 'Operations Manager',
    organization: 'CareFirst Health Services',
    rating: 5,
  },
  {
    quote: "As a traveling nurse, I need tools that work anywhere. MyNursePal's offline mode means I'm never stuck without access to patient information.",
    author: 'Amanda Rodriguez',
    role: 'Registered Nurse',
    organization: 'Independent Practitioner',
    rating: 5,
  },
];

const stats = [
  { value: '10,000+', label: 'Active Users' },
  { value: '500+', label: 'Care Organizations' },
  { value: '2M+', label: 'Patient Visits Logged' },
  { value: '99.9%', label: 'Platform Uptime' },
];

const certifications = [
  { name: 'HIPAA Compliant', icon: '🔒' },
  { name: 'SOC 2 Type II', icon: '✓' },
  { name: 'GDPR Ready', icon: '🌐' },
  { name: 'ISO 27001', icon: '📋' },
];

export default function TrustSignals() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="section bg-white" ref={ref}>
      <div className="container-custom">
        <SectionHeading
          badge="Trusted Worldwide"
          title="Loved by Care Teams Everywhere"
          description="Join thousands of nurses and care organizations who trust MyNursePal to deliver exceptional care."
        />

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6"
        >
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-2xl bg-gradient-to-br from-teal-50 to-cream-50 border border-teal-100"
            >
              <div className="font-display text-3xl md:text-4xl font-bold text-teal-600 mb-1">
                {stat.value}
              </div>
              <div className="text-sm text-navy-600">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Testimonials */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
              className="relative bg-white rounded-3xl p-8 border border-navy-100 shadow-soft hover:shadow-soft-lg transition-shadow duration-300"
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 left-8">
                <div className="w-8 h-8 rounded-full bg-teal-500 flex items-center justify-center shadow-glow-teal/50">
                  <Quote className="w-4 h-4 text-white" />
                </div>
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-4 pt-2">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-coral-400" fill="currentColor" />
                ))}
              </div>

              {/* Quote */}
              <blockquote className="text-navy-700 leading-relaxed mb-6">
                "{testimonial.quote}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-teal-400 to-teal-500 flex items-center justify-center text-white font-display font-bold">
                  {testimonial.author.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <div className="font-display font-semibold text-navy-900">{testimonial.author}</div>
                  <div className="text-xs text-navy-500">{testimonial.role}</div>
                  <div className="text-xs text-teal-600">{testimonial.organization}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-16"
        >
          <div className="text-center mb-8">
            <p className="text-sm font-medium text-navy-500 uppercase tracking-wider">Security & Compliance</p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {certifications.map((cert) => (
              <div
                key={cert.name}
                className="flex items-center gap-2 px-5 py-3 rounded-full bg-navy-50 border border-navy-100"
              >
                <span className="text-lg">{cert.icon}</span>
                <span className="text-sm font-medium text-navy-700">{cert.name}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.7 }}
          className="mt-20 text-center"
        >
          <div className="inline-block bg-gradient-to-r from-teal-600 to-teal-700 rounded-3xl p-12 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/30 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-coral-500/20 rounded-full blur-3xl" />
            
            <div className="relative">
              <h3 className="font-display text-2xl md:text-3xl font-bold text-white mb-4">
                Ready to Transform Your Care Coordination?
              </h3>
              <p className="text-teal-100 mb-8 max-w-lg mx-auto">
                Join thousands of care professionals who've made the switch. 
                Start your free trial today or schedule a personalized demo.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button
                  href="/demo"
                  variant="secondary"
                  size="lg"
                  rightIcon={<ArrowRight className="w-5 h-5" />}
                >
                  Request Demo
                </Button>
                <Button
                  href="/download"
                  variant="ghost"
                  size="lg"
                  className="text-white hover:text-white hover:bg-white/10"
                >
                  Download Free App
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
