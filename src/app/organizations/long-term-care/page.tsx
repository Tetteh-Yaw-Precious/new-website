'use client';

import { motion } from 'framer-motion';
import { 
  Building2, 
  ArrowRight,
  CheckCircle2,
  Users,
  FileCheck,
  Clock,
  BarChart3,
  Shield,
  Bell,
  ClipboardList
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import SectionHeading from '@/components/ui/SectionHeading';

const facilityTypes = [
  'Skilled Nursing Facilities',
  'Assisted Living Communities',
  'Memory Care Units',
  'Rehabilitation Centers',
  'Continuing Care Communities',
];

const features = [
  {
    icon: ClipboardList,
    title: 'Resident Care Management',
    description: 'Comprehensive care plans, assessments, and daily documentation for each resident.',
  },
  {
    icon: Users,
    title: 'Staff Coordination',
    description: 'Manage shifts, assignments, and handoffs across your entire care team.',
  },
  {
    icon: Bell,
    title: 'Real-Time Alerts',
    description: 'Instant notifications for care tasks, incidents, and important updates.',
  },
  {
    icon: FileCheck,
    title: 'Survey Readiness',
    description: 'Always prepared for state surveys with complete, organized documentation.',
  },
  {
    icon: BarChart3,
    title: 'Quality Metrics',
    description: 'Track and report on quality measures, incidents, and outcomes.',
  },
  {
    icon: Shield,
    title: 'Compliance Dashboard',
    description: 'Monitor compliance across regulations, certifications, and policies.',
  },
];

const benefits = [
  { value: '45%', label: 'Less documentation time' },
  { value: '30%', label: 'Fewer missed tasks' },
  { value: '99%', label: 'Survey readiness' },
  { value: '24/7', label: 'Care continuity' },
];

export default function LongTermCarePage() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="section bg-gradient-to-br from-navy-900 via-navy-900 to-navy-950 text-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="blob blob-teal w-[500px] h-[500px] -top-48 -right-48 opacity-10" />
        </div>

        <div className="container-custom relative">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge variant="teal" className="bg-teal-500/20 text-teal-300">For Long-Term Care Facilities</Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-6 font-display text-display-sm md:text-display-md lg:text-display-lg font-bold"
            >
              Elevate Resident Care with{' '}
              <span className="text-teal-400">Modern Tools</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-lg text-navy-300 max-w-2xl mx-auto"
            >
              MyNursePal Pro helps skilled nursing facilities and assisted living 
              communities deliver consistent, high-quality care while streamlining 
              operations and maintaining compliance.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-10 flex flex-wrap items-center justify-center gap-4"
            >
              <Button href="/demo" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                Request Demo
              </Button>
              <Button href="/pricing" variant="outline" size="lg" className="border-navy-600 text-white hover:bg-navy-800">
                View Pricing
              </Button>
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {benefits.map((benefit) => (
              <div key={benefit.label} className="text-center p-4 rounded-xl bg-navy-800/50 border border-navy-700">
                <div className="text-2xl md:text-3xl font-display font-bold text-teal-400 mb-1">{benefit.value}</div>
                <div className="text-xs text-navy-400">{benefit.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Facility Types */}
      <section className="section-sm bg-white">
        <div className="container-custom">
          <div className="text-center mb-8">
            <h2 className="font-display text-xl font-bold text-navy-900">
              Trusted by Facilities of All Types
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {facilityTypes.map((type) => (
              <div key={type} className="flex items-center gap-2 px-4 py-2 rounded-full bg-navy-50 border border-navy-100">
                <Building2 className="w-4 h-4 text-teal-600" />
                <span className="text-sm text-navy-700">{type}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section bg-gradient-to-b from-white to-cream-50">
        <div className="container-custom">
          <SectionHeading
            badge="Platform Features"
            title="Comprehensive Facility Management"
            description="Tools designed for the unique needs of long-term care environments."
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

      {/* Survey Readiness */}
      <section className="section bg-cream-50">
        <div className="container-custom">
          <div className="bg-white rounded-3xl p-8 md:p-12 border border-navy-100">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <Badge>Always Ready</Badge>
                <h2 className="mt-4 font-display text-display-sm font-bold text-navy-900">
                  Survey-Ready, Every Day
                </h2>
                <p className="mt-4 text-navy-600">
                  With MyNursePal Pro, your documentation is always complete, organized, 
                  and audit-ready. No more scrambling before state surveys.
                </p>
                <ul className="mt-6 space-y-3">
                  {['Complete care documentation', 'Organized resident records', 'Incident tracking and reporting', 'Staff credential monitoring'].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-teal-500" />
                      <span className="text-navy-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex justify-center">
                <div className="w-48 h-48 rounded-3xl bg-teal-50 flex items-center justify-center">
                  <Shield className="w-24 h-24 text-teal-500" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-white">
        <div className="container-narrow text-center">
          <h2 className="font-display text-display-sm md:text-display-md font-bold text-navy-900 mb-6">
            Ready to Modernize Your Facility?
          </h2>
          <p className="text-lg text-navy-600 mb-8 max-w-xl mx-auto">
            See how MyNursePal Pro can transform care delivery at your facility. 
            Schedule a personalized demo today.
          </p>
          <Button href="/demo" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
            Request Demo
          </Button>
        </div>
      </section>
    </main>
  );
}
