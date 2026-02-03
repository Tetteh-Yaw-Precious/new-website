'use client';

import { motion } from 'framer-motion';
import { 
  HeartPulse, 
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
  Calendar,
  Heart,
  Home,
  Utensils,
  Car,
  ShoppingBag
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import SectionHeading from '@/components/ui/SectionHeading';

const serviceTypes = [
  'Personal care assistance',
  'Meal preparation',
  'Light housekeeping',
  'Companionship',
  'Transportation',
  'Errand assistance',
];

const features = [
  {
    icon: FileText,
    title: 'Simple Documentation',
    description: 'Quick task logging—tap what you did and move on.',
  },
  {
    icon: Clock,
    title: 'Time Tracking',
    description: 'Easy clock-in/out with automatic hour calculations.',
  },
  {
    icon: Calendar,
    title: 'Schedule View',
    description: 'See all your clients and visits in one place.',
  },
  {
    icon: Home,
    title: 'Client Preferences',
    description: 'Access notes about each client\'s preferences and routines.',
  },
  {
    icon: Car,
    title: 'Mileage Tracking',
    description: 'Log transportation for reimbursement automatically.',
  },
  {
    icon: Heart,
    title: 'Care Notes',
    description: 'Document observations and share updates with families.',
  },
];

const benefits = [
  { value: '5 min', label: 'Average documentation time' },
  { value: 'Easy', label: 'Time tracking' },
  { value: '100%', label: 'Task verification' },
];

export default function LifestyleAidesPage() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="section bg-gradient-to-br from-coral-50 via-cream-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="blob blob-coral w-[400px] h-[400px] -top-24 -right-24 opacity-30" />
        </div>

        <div className="container-custom relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Badge variant="coral">For Lifestyle Aides</Badge>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mt-6 font-display text-display-sm md:text-display-md font-bold text-navy-900"
              >
                Help People Live{' '}
                <span className="text-gradient-accent">Independently</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-6 text-lg text-navy-600"
              >
                Lifestyle aides and personal care assistants help people maintain their 
                independence at home. MyNursePal makes it easy to document your services, 
                track your time, and stay connected with clients and their families.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mt-8 flex flex-wrap gap-4"
              >
                <Button href="/download" variant="secondary" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                  Download Free
                </Button>
                <Button href="/product/mobile-app" variant="outline" size="lg">
                  See Features
                </Button>
              </motion.div>

              {/* Quick stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="mt-10 grid grid-cols-3 gap-6"
              >
                {benefits.map((benefit) => (
                  <div key={benefit.label}>
                    <div className="text-2xl font-display font-bold text-coral-500">{benefit.value}</div>
                    <div className="text-xs text-navy-500">{benefit.label}</div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="relative"
            >
              <div className="aspect-square bg-gradient-to-br from-coral-100 to-coral-50 rounded-3xl flex items-center justify-center">
                <div className="w-32 h-32 rounded-3xl bg-white shadow-soft-xl flex items-center justify-center">
                  <HeartPulse className="w-16 h-16 text-coral-500" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Service Types */}
      <section className="section-sm bg-white">
        <div className="container-custom">
          <div className="text-center mb-8">
            <h2 className="font-display text-xl font-bold text-navy-900">
              Track All the Services You Provide
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {serviceTypes.map((service) => (
              <div key={service} className="flex items-center gap-2 px-4 py-2 rounded-full bg-coral-50 border border-coral-100">
                <CheckCircle2 className="w-4 h-4 text-coral-500" />
                <span className="text-sm text-navy-700">{service}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section bg-gradient-to-b from-white to-cream-50">
        <div className="container-custom">
          <SectionHeading
            badge="Features"
            title="Simple Tools for Daily Care"
            description="Everything you need to document services and manage your day."
          />

          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-white p-6 rounded-2xl border border-navy-100 hover:shadow-soft hover:border-coral-200 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-coral-50 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-coral-500" />
                </div>
                <h3 className="font-display font-semibold text-navy-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-navy-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-coral-500">
        <div className="container-narrow text-center">
          <h2 className="font-display text-display-sm md:text-display-md font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-coral-100 mb-8 max-w-xl mx-auto">
            Download MyNursePal free and see how easy documentation can be.
          </p>
          <Button href="/download" size="lg" className="bg-white text-coral-600 hover:bg-coral-50" rightIcon={<ArrowRight className="w-5 h-5" />}>
            Download Free
          </Button>
        </div>
      </section>
    </main>
  );
}
