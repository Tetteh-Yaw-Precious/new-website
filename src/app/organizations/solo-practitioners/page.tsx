'use client';

import { motion } from 'framer-motion';
import { 
  User, 
  ArrowRight,
  CheckCircle2,
  Calendar,
  FileText,
  DollarSign,
  Clock,
  Shield,
  Smartphone,
  BarChart3
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import SectionHeading from '@/components/ui/SectionHeading';

const challenges = [
  'Managing patient schedules across multiple clients',
  'Tracking billing and payments manually',
  'Maintaining compliance documentation alone',
  'Balancing admin work with patient care',
  'Growing your practice without hiring staff',
];

const features = [
  {
    icon: Calendar,
    title: 'Smart Scheduling',
    description: 'Manage your entire caseload with intelligent scheduling that optimizes your routes and time.',
  },
  {
    icon: FileText,
    title: 'Easy Documentation',
    description: 'Document visits quickly with templates designed for solo practice. Voice-to-text included.',
  },
  {
    icon: DollarSign,
    title: 'Billing & Invoicing',
    description: 'Track hours, generate invoices, and manage payments—all from one place.',
  },
  {
    icon: Shield,
    title: 'Compliance Ready',
    description: 'Stay compliant with automated documentation and audit trails.',
  },
  {
    icon: Smartphone,
    title: 'Mobile-First',
    description: 'Run your practice from your phone. Works offline for visits in any location.',
  },
  {
    icon: BarChart3,
    title: 'Practice Insights',
    description: 'Track your earnings, visits, and growth with simple analytics.',
  },
];

const benefits = [
  { value: '10+', label: 'Hours saved weekly on admin' },
  { value: '50%', label: 'Faster documentation' },
  { value: '100%', label: 'Audit-ready records' },
];

export default function SoloPractitionersPage() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="section bg-gradient-to-br from-teal-50 via-cream-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="blob blob-teal w-[400px] h-[400px] -top-24 -right-24 opacity-30" />
        </div>

        <div className="container-custom relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Badge>For Solo Practitioners</Badge>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mt-6 font-display text-display-sm md:text-display-md font-bold text-navy-900"
              >
                Run Your Practice{' '}
                <span className="text-gradient-primary">Like a Pro</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-6 text-lg text-navy-600"
              >
                You became a nurse to care for patients, not to drown in paperwork. 
                MyNursePal Pro gives independent practitioners the tools to manage 
                scheduling, documentation, and billing—so you can focus on what matters.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mt-8 flex flex-wrap gap-4"
              >
                <Button href="/demo" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                  Start Free Trial
                </Button>
                <Button href="/pricing" variant="outline" size="lg">
                  View Pricing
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
                    <div className="text-2xl font-display font-bold text-teal-600">{benefit.value}</div>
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
              <div className="aspect-square bg-gradient-to-br from-teal-100 to-teal-50 rounded-3xl flex items-center justify-center">
                <div className="w-32 h-32 rounded-3xl bg-white shadow-soft-xl flex items-center justify-center">
                  <User className="w-16 h-16 text-teal-500" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Challenges */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge variant="coral">The Challenge</Badge>
              <h2 className="mt-4 font-display text-display-sm font-bold text-navy-900">
                Running a Solo Practice is Hard
              </h2>
              <p className="mt-4 text-navy-600">
                Independent nurses and care providers wear many hats. You're the caregiver, 
                scheduler, biller, and compliance officer—all at once.
              </p>
            </div>
            <div className="space-y-4">
              {challenges.map((challenge, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  className="flex items-center gap-4 p-4 rounded-xl bg-coral-50 border border-coral-100"
                >
                  <div className="w-8 h-8 rounded-full bg-coral-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-coral-600">✕</span>
                  </div>
                  <p className="text-navy-700">{challenge}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section bg-gradient-to-b from-white to-cream-50">
        <div className="container-custom">
          <SectionHeading
            badge="Features"
            title="Everything You Need to Thrive"
            description="Powerful tools designed specifically for independent practitioners."
          />

          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-white p-6 rounded-2xl border border-navy-100 hover:shadow-soft hover:border-teal-200 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-teal-600" />
                </div>
                <h3 className="font-display font-semibold text-navy-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-navy-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-teal-600">
        <div className="container-narrow text-center">
          <h2 className="font-display text-display-sm md:text-display-md font-bold text-white mb-6">
            Ready to Simplify Your Practice?
          </h2>
          <p className="text-lg text-teal-100 mb-8 max-w-xl mx-auto">
            Join hundreds of solo practitioners who've taken control of their practice 
            with MyNursePal Pro.
          </p>
          <Button href="/demo" variant="secondary" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
            Start Free Trial
          </Button>
        </div>
      </section>
    </main>
  );
}
