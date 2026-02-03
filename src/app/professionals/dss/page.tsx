'use client';

import { motion } from 'framer-motion';
import { 
  HandHeart, 
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
  Calendar,
  Heart,
  Star,
  Users,
  Target,
  BookOpen
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import SectionHeading from '@/components/ui/SectionHeading';

const supportAreas = [
  'Daily living skills',
  'Community integration',
  'Behavioral support',
  'Health monitoring',
  'Social activities',
  'Goal tracking',
];

const features = [
  {
    icon: Target,
    title: 'Goal Tracking',
    description: 'Document progress toward individual goals and habilitation objectives.',
  },
  {
    icon: FileText,
    title: 'Service Documentation',
    description: 'Easy logging of support activities, community outings, and skill building.',
  },
  {
    icon: Users,
    title: 'Person-Centered Notes',
    description: 'Capture preferences, interests, and what makes each person unique.',
  },
  {
    icon: Clock,
    title: 'Shift Tracking',
    description: 'Clock in/out, track hours, and document services delivered.',
  },
  {
    icon: BookOpen,
    title: 'Training Resources',
    description: 'Access to DSS-specific training materials and best practices.',
  },
  {
    icon: Heart,
    title: 'Incident Reporting',
    description: 'Quick incident documentation with required notifications.',
  },
];

const benefits = [
  { value: '60%', label: 'Less paperwork' },
  { value: '100%', label: 'ISP goal tracking' },
  { value: 'Easy', label: 'Waiver compliance' },
];

export default function DSSPage() {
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
                <Badge variant="coral">For Direct Support Specialists</Badge>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mt-6 font-display text-display-sm md:text-display-md font-bold text-navy-900"
              >
                Support People to{' '}
                <span className="text-gradient-accent">Live Their Best Lives</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-6 text-lg text-navy-600"
              >
                Direct Support Specialists make independence possible. MyNursePal helps you 
                document the meaningful work you do—tracking goals, logging activities, and 
                staying compliant with waiver requirements.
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
                  <HandHeart className="w-16 h-16 text-coral-500" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Support Areas */}
      <section className="section-sm bg-white">
        <div className="container-custom">
          <div className="text-center mb-8">
            <h2 className="font-display text-xl font-bold text-navy-900">
              Document All Areas of Support
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {supportAreas.map((area) => (
              <div key={area} className="flex items-center gap-2 px-4 py-2 rounded-full bg-coral-50 border border-coral-100">
                <CheckCircle2 className="w-4 h-4 text-coral-500" />
                <span className="text-sm text-navy-700">{area}</span>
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
            title="Tools for Person-Centered Support"
            description="Features designed for the unique work of direct support professionals."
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
            Ready to Simplify Documentation?
          </h2>
          <p className="text-lg text-coral-100 mb-8 max-w-xl mx-auto">
            Join DSS professionals who spend less time on paperwork and more time 
            supporting the people they serve.
          </p>
          <Button href="/download" size="lg" className="bg-white text-coral-600 hover:bg-coral-50" rightIcon={<ArrowRight className="w-5 h-5" />}>
            Download Free
          </Button>
        </div>
      </section>
    </main>
  );
}
