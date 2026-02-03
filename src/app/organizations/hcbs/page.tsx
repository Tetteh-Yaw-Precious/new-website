'use client';

import { motion } from 'framer-motion';
import { 
  HandHeart, 
  ArrowRight,
  CheckCircle2,
  Users,
  FileCheck,
  Clock,
  BarChart3,
  Shield,
  MapPin,
  Heart
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import SectionHeading from '@/components/ui/SectionHeading';

const services = [
  'Personal Care Services',
  'Respite Care',
  'Companion Services',
  'Homemaker Services',
  'Day Habilitation',
  'Supported Employment',
];

const features = [
  {
    icon: Users,
    title: 'Person-Centered Planning',
    description: 'Create and manage individualized service plans that put each person at the center of their care.',
  },
  {
    icon: FileCheck,
    title: 'Waiver Compliance',
    description: 'Built-in tools for Medicaid waiver documentation and state-specific requirements.',
  },
  {
    icon: MapPin,
    title: 'EVV Integration',
    description: 'Meet Electronic Visit Verification mandates with GPS-verified service delivery.',
  },
  {
    icon: Clock,
    title: 'Service Tracking',
    description: 'Track authorized hours, delivered services, and remaining units in real-time.',
  },
  {
    icon: BarChart3,
    title: 'Outcome Reporting',
    description: 'Measure and report on participant outcomes and quality metrics.',
  },
  {
    icon: Shield,
    title: 'Audit Readiness',
    description: 'Complete documentation trails for state audits and quality reviews.',
  },
];

const benefits = [
  { value: '99%', label: 'Billing accuracy' },
  { value: '50%', label: 'Less paperwork' },
  { value: '100%', label: 'EVV compliant' },
];

export default function HCBSPage() {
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
                <Badge>For HCBS Providers</Badge>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mt-6 font-display text-display-sm md:text-display-md font-bold text-navy-900"
              >
                Simplify{' '}
                <span className="text-gradient-primary">HCBS</span>{' '}
                Service Delivery
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-6 text-lg text-navy-600"
              >
                MyNursePal Pro helps Home and Community-Based Services providers 
                deliver person-centered care while meeting complex waiver requirements. 
                Manage services, track outcomes, and stay compliant—all in one platform.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mt-8 flex flex-wrap gap-4"
              >
                <Button href="/demo" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                  Request Demo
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
                  <HandHeart className="w-16 h-16 text-teal-500" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Supported */}
      <section className="section-sm bg-white">
        <div className="container-custom">
          <div className="text-center mb-8">
            <Badge>Services We Support</Badge>
            <h2 className="mt-4 font-display text-2xl font-bold text-navy-900">
              Comprehensive HCBS Coverage
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {services.map((service) => (
              <div key={service} className="flex items-center gap-2 px-4 py-2 rounded-full bg-teal-50 border border-teal-100">
                <Heart className="w-4 h-4 text-teal-500" />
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
            badge="Platform Features"
            title="Built for HCBS Compliance"
            description="Tools designed to meet the unique requirements of waiver-based services."
          />

          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-white p-6 rounded-2xl border border-navy-100 hover:shadow-soft transition-all"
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
            Ready to Streamline Your HCBS Operations?
          </h2>
          <p className="text-lg text-teal-100 mb-8 max-w-xl mx-auto">
            See how MyNursePal Pro can help you deliver better services while 
            meeting all compliance requirements.
          </p>
          <Button href="/demo" variant="secondary" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
            Request Demo
          </Button>
        </div>
      </section>
    </main>
  );
}
