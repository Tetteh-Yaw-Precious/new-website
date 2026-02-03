'use client';

import { motion } from 'framer-motion';
import { 
  Home, 
  ArrowRight,
  CheckCircle2,
  Users,
  MapPin,
  FileCheck,
  Clock,
  BarChart3,
  Calendar,
  Shield
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import SectionHeading from '@/components/ui/SectionHeading';

const features = [
  {
    icon: Users,
    title: 'Staff Management',
    description: 'Onboard caregivers, track certifications, and manage your entire workforce from one dashboard.',
  },
  {
    icon: Calendar,
    title: 'Intelligent Scheduling',
    description: 'Auto-match caregivers to clients based on skills, availability, and location.',
  },
  {
    icon: MapPin,
    title: 'Visit Verification',
    description: 'GPS clock-in/out, real-time visit tracking, and electronic visit verification (EVV) compliance.',
  },
  {
    icon: FileCheck,
    title: 'Documentation',
    description: 'Mobile-friendly care notes, assessments, and care plans that sync instantly.',
  },
  {
    icon: BarChart3,
    title: 'Operations Dashboard',
    description: 'Real-time visibility into visits, staff activity, and key performance metrics.',
  },
  {
    icon: Shield,
    title: 'Compliance Tools',
    description: 'Automated compliance tracking, audit trails, and regulatory reporting.',
  },
];

const benefits = [
  { value: '40%', label: 'Reduction in admin time' },
  { value: '98%', label: 'EVV compliance rate' },
  { value: '25%', label: 'Lower overtime costs' },
  { value: '99%', label: 'Documentation completeness' },
];

export default function HomeCareBusinessesPage() {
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
                <Badge>For Home Care Businesses</Badge>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mt-6 font-display text-display-sm md:text-display-md font-bold text-navy-900"
              >
                Scale Your Home Care Agency with{' '}
                <span className="text-gradient-primary">Confidence</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-6 text-lg text-navy-600"
              >
                MyNursePal Pro gives home care agencies the tools to manage staff, 
                coordinate visits, and maintain compliance—all while delivering 
                exceptional care to clients in their homes.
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
                  <Home className="w-16 h-16 text-teal-500" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-sm bg-navy-900">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {benefits.map((benefit) => (
              <div key={benefit.label} className="text-center">
                <div className="font-display text-3xl md:text-4xl font-bold text-teal-400 mb-1">
                  {benefit.value}
                </div>
                <div className="text-sm text-navy-300">{benefit.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section bg-white">
        <div className="container-custom">
          <SectionHeading
            badge="Platform Features"
            title="Built for Home Care Operations"
            description="Everything you need to run and grow your home care agency."
          />

          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-gradient-to-br from-cream-50 to-white p-6 rounded-2xl border border-navy-100 hover:shadow-soft transition-all"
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

      {/* EVV Compliance */}
      <section className="section bg-gradient-to-b from-white to-cream-50">
        <div className="container-custom">
          <div className="bg-teal-600 rounded-3xl p-8 md:p-12 text-white">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <Badge variant="teal" className="bg-white/20 text-white">EVV Compliant</Badge>
                <h2 className="mt-4 font-display text-display-sm font-bold">
                  Electronic Visit Verification Made Easy
                </h2>
                <p className="mt-4 text-teal-100">
                  Meet state and federal EVV requirements effortlessly. Our GPS-verified 
                  check-in/out system captures all required data points automatically.
                </p>
                <ul className="mt-6 space-y-3">
                  {['GPS location verification', 'Time and date stamps', 'Service type documentation', 'Caregiver identification'].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-teal-200" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex justify-center">
                <div className="w-48 h-48 rounded-3xl bg-white/10 flex items-center justify-center">
                  <MapPin className="w-24 h-24 text-white/80" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-cream-50">
        <div className="container-narrow text-center">
          <h2 className="font-display text-display-sm md:text-display-md font-bold text-navy-900 mb-6">
            Ready to Transform Your Home Care Agency?
          </h2>
          <p className="text-lg text-navy-600 mb-8 max-w-xl mx-auto">
            See how MyNursePal Pro can streamline your operations. 
            Schedule a personalized demo with our team.
          </p>
          <Button href="/demo" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
            Request Demo
          </Button>
        </div>
      </section>
    </main>
  );
}
