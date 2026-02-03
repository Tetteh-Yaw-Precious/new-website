'use client';

import { motion } from 'framer-motion';
import { 
  UserCheck, 
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
  MapPin,
  Calendar,
  Heart,
  Star,
  Smartphone,
  Activity
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import SectionHeading from '@/components/ui/SectionHeading';

const dailyTasks = [
  'ADL documentation',
  'Vital signs tracking',
  'Intake & output logging',
  'Repositioning schedules',
  'Meal assistance notes',
  'Mobility documentation',
];

const features = [
  {
    icon: FileText,
    title: 'Quick ADL Documentation',
    description: 'Tap-based documentation for activities of daily living. No typing required.',
  },
  {
    icon: Activity,
    title: 'Vitals Entry',
    description: 'Fast vitals logging with normal range indicators and trend tracking.',
  },
  {
    icon: Clock,
    title: 'Task Reminders',
    description: 'Never miss a repositioning, medication reminder, or scheduled task.',
  },
  {
    icon: MapPin,
    title: 'Visit Verification',
    description: 'GPS clock-in/out for home care assignments.',
  },
  {
    icon: Calendar,
    title: 'Shift Management',
    description: 'View your schedule, swap shifts, and manage availability.',
  },
  {
    icon: Heart,
    title: 'Care Notes',
    description: 'Quick notes about resident preferences and care observations.',
  },
];

const benefits = [
  { value: '70%', label: 'Faster documentation' },
  { value: '4.9★', label: 'CNA satisfaction' },
  { value: '100%', label: 'Task completion tracking' },
];

export default function CNAsPage() {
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
                <Badge variant="coral">For CNAs</Badge>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mt-6 font-display text-display-sm md:text-display-md font-bold text-navy-900"
              >
                Built for the{' '}
                <span className="text-gradient-accent">Backbone of Care</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-6 text-lg text-navy-600"
              >
                CNAs provide the hands-on care that makes all the difference. MyNursePal 
                is designed for your workflow—fast documentation, easy vitals entry, and 
                task management that keeps you focused on your residents.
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
                  <UserCheck className="w-16 h-16 text-coral-500" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Daily Tasks */}
      <section className="section-sm bg-white">
        <div className="container-custom">
          <div className="text-center mb-8">
            <h2 className="font-display text-xl font-bold text-navy-900">
              Document Everything You Do, Faster
            </h2>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {dailyTasks.map((task) => (
              <div key={task} className="flex items-center gap-2 px-4 py-2 rounded-full bg-coral-50 border border-coral-100">
                <CheckCircle2 className="w-4 h-4 text-coral-500" />
                <span className="text-sm text-navy-700">{task}</span>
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
            title="Designed for Your Workflow"
            description="Every feature built with CNAs in mind—fast, simple, and practical."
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
            Ready to Simplify Your Shift?
          </h2>
          <p className="text-lg text-coral-100 mb-8 max-w-xl mx-auto">
            Join thousands of CNAs who've made documentation easier. 
            Download MyNursePal free today.
          </p>
          <Button href="/download" size="lg" className="bg-white text-coral-600 hover:bg-coral-50" rightIcon={<ArrowRight className="w-5 h-5" />}>
            Download Free
          </Button>
        </div>
      </section>
    </main>
  );
}
