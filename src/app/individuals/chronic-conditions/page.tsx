'use client';

import { motion } from 'framer-motion';
import { 
  HeartPulse, 
  ArrowRight,
  CheckCircle2,
  Pill,
  Calendar,
  Bell,
  TrendingUp,
  FileText,
  Shield,
  Smartphone,
  Activity,
  Syringe,
  Droplets,
  Brain
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import SectionHeading from '@/components/ui/SectionHeading';

const conditions = [
  {
    title: 'Diabetes Management',
    description: 'Track blood sugar levels, insulin doses, meals, and A1C trends over time.',
    icon: Droplets,
  },
  {
    title: 'Heart Health',
    description: 'Monitor blood pressure, heart rate, medications, and cardiac symptoms.',
    icon: HeartPulse,
  },
  {
    title: 'Autoimmune Conditions',
    description: 'Log flare-ups, track medications, and identify symptom patterns.',
    icon: Activity,
  },
  {
    title: 'Mental Health',
    description: 'Track mood, medications, therapy appointments, and daily wellness.',
    icon: Brain,
  },
];

const features = [
  {
    icon: Pill,
    title: 'Medication Management',
    description: 'Complex medication schedules made simple. Track doses, refills, and interactions.',
  },
  {
    icon: TrendingUp,
    title: 'Symptom Tracking',
    description: 'Log symptoms daily and visualize patterns to share with your care team.',
  },
  {
    icon: Calendar,
    title: 'Appointment Coordination',
    description: 'Manage multiple specialists, labs, and follow-ups in one place.',
  },
  {
    icon: FileText,
    title: 'Health Reports',
    description: 'Generate reports to share with doctors showing trends and adherence.',
  },
  {
    icon: Bell,
    title: 'Smart Reminders',
    description: 'Never miss a dose, appointment, or important health task.',
  },
  {
    icon: Shield,
    title: 'Secure Health Vault',
    description: 'Store lab results, prescriptions, and medical records securely.',
  },
];

const benefits = [
  'Track multiple conditions in one app',
  'Visualize health trends over time',
  'Share reports with your care team',
  'Coordinate care across specialists',
  'Set medication and appointment reminders',
  'Store and access health records anywhere',
  'Identify symptom patterns and triggers',
  'Stay compliant with treatment plans',
];

export default function ChronicConditionsPage() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="section bg-gradient-to-br from-teal-50 via-cream-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="blob blob-teal w-[400px] h-[400px] -top-24 -right-24 opacity-30" />
          <div className="blob blob-coral w-[300px] h-[300px] bottom-0 left-0 opacity-20" />
        </div>

        <div className="container-custom relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Badge>Chronic Conditions</Badge>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mt-6 font-display text-display-sm md:text-display-md font-bold text-navy-900"
              >
                Manage Your Health{' '}
                <span className="text-gradient-primary">With Confidence</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-6 text-lg text-navy-600"
              >
                Living with a chronic condition means staying on top of medications, 
                appointments, and symptoms every day. MyNursePal helps you track it all, 
                spot patterns, and keep your care team informed—so you can focus on living well.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mt-8 flex flex-wrap gap-4"
              >
                <Button href="/download" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                  Download Free
                </Button>
                <Button href="/product/mobile-app" variant="outline" size="lg">
                  See How It Works
                </Button>
              </motion.div>

              {/* Trust indicators */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="mt-10 flex flex-wrap gap-6"
              >
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-teal-500" />
                  <span className="text-sm text-navy-600">HIPAA Compliant</span>
                </div>
                <div className="flex items-center gap-2">
                  <Smartphone className="w-5 h-5 text-teal-500" />
                  <span className="text-sm text-navy-600">iOS & Android</span>
                </div>
                <div className="flex items-center gap-2">
                  <HeartPulse className="w-5 h-5 text-teal-500" />
                  <span className="text-sm text-navy-600">Always Free</span>
                </div>
              </motion.div>
            </div>

            {/* Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="relative"
            >
              <div className="aspect-square bg-gradient-to-br from-teal-100 to-teal-50 rounded-3xl flex items-center justify-center relative">
                <div className="w-32 h-32 rounded-3xl bg-white shadow-soft-xl flex items-center justify-center">
                  <HeartPulse className="w-16 h-16 text-teal-500" />
                </div>
                
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute top-12 right-12 bg-white rounded-xl p-3 shadow-soft"
                >
                  <TrendingUp className="w-6 h-6 text-teal-500" />
                </motion.div>
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                  className="absolute bottom-16 left-12 bg-white rounded-xl p-3 shadow-soft"
                >
                  <Pill className="w-6 h-6 text-coral-500" />
                </motion.div>
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
                  className="absolute top-1/2 right-8 bg-white rounded-xl p-3 shadow-soft"
                >
                  <Activity className="w-6 h-6 text-teal-600" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Conditions We Help Manage */}
      <section className="section bg-white">
        <div className="container-custom">
          <SectionHeading
            badge="Conditions"
            title="Built for Complex Health Needs"
            description="Whether you're managing one condition or several, MyNursePal adapts to your needs."
          />

          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {conditions.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="text-center p-6 rounded-2xl bg-gradient-to-br from-cream-50 to-white border border-navy-100 hover:border-teal-200 transition-colors"
              >
                <div className="w-14 h-14 rounded-2xl bg-teal-50 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-7 h-7 text-teal-600" />
                </div>
                <h3 className="font-display text-lg font-bold text-navy-900 mb-2">{item.title}</h3>
                <p className="text-sm text-navy-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section bg-gradient-to-b from-white to-cream-50">
        <div className="container-custom">
          <SectionHeading
            badge="Features"
            title="Tools for Better Health Management"
            description="Everything you need to stay on top of your chronic condition."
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

      {/* Benefits List */}
      <section className="section bg-cream-50">
        <div className="container-narrow">
          <div className="bg-white rounded-3xl p-8 md:p-12 border border-navy-100">
            <h2 className="font-display text-2xl font-bold text-navy-900 text-center mb-8">
              Why MyNursePal for Chronic Conditions?
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-teal-500 flex-shrink-0" />
                  <span className="text-navy-700">{benefit}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-teal-600">
        <div className="container-narrow text-center">
          <h2 className="font-display text-display-sm md:text-display-md font-bold text-white mb-6">
            Take Control of Your Condition
          </h2>
          <p className="text-lg text-teal-100 mb-8 max-w-xl mx-auto">
            Download MyNursePal free and start managing your health with confidence today.
          </p>
          <Button href="/download" variant="secondary" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
            Download Free
          </Button>
        </div>
      </section>
    </main>
  );
}
