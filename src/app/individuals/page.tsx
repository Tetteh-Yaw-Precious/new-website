'use client';

import { motion } from 'framer-motion';
import { 
  User, 
  ArrowRight,
  CheckCircle2,
  Pill,
  Calendar,
  Bell,
  Heart,
  Users,
  FileText,
  Shield,
  Smartphone,
  Clock
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import SectionHeading from '@/components/ui/SectionHeading';

const whoItsFor = [
  {
    title: 'Managing Chronic Conditions',
    description: 'Track medications, symptoms, and appointments for ongoing health management.',
    icon: Heart,
  },
  {
    title: 'Family Caregivers',
    description: 'Coordinate care for aging parents or loved ones with health needs.',
    icon: Users,
  },
  {
    title: 'Post-Surgery Recovery',
    description: 'Stay on top of recovery tasks, medications, and follow-up appointments.',
    icon: Clock,
  },
];

const features = [
  {
    icon: Pill,
    title: 'Medication Tracking',
    description: 'Never miss a dose. Set reminders and track your medication history.',
  },
  {
    icon: Calendar,
    title: 'Appointment Management',
    description: 'Keep all your healthcare appointments organized in one place.',
  },
  {
    icon: Bell,
    title: 'Care Reminders',
    description: 'Custom reminders for medications, exercises, and health tasks.',
  },
  {
    icon: FileText,
    title: 'Health Journal',
    description: 'Log symptoms, vitals, and notes to share with your care team.',
  },
  {
    icon: Users,
    title: 'Care Circle',
    description: 'Invite family members to help coordinate and stay informed.',
  },
  {
    icon: Shield,
    title: 'Secure & Private',
    description: 'Your health information is encrypted and protected.',
  },
];

const benefits = [
  'Track medications and never miss a dose',
  'Manage appointments across all providers',
  'Share updates with family members',
  'Keep health records organized',
  'Set custom reminders and alerts',
  'Access your info anywhere, anytime',
];

export default function IndividualsPage() {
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
                <Badge>For Individuals</Badge>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mt-6 font-display text-display-sm md:text-display-md font-bold text-navy-900"
              >
                Take Control of{' '}
                <span className="text-gradient-primary">Your Health</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-6 text-lg text-navy-600"
              >
                Whether you're managing a chronic condition, coordinating care for a loved one, 
                or simply want to stay organized with your health—MyNursePal helps you track 
                medications, manage appointments, and keep your entire care team informed.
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
                  Learn More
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
                  <Heart className="w-5 h-5 text-teal-500" />
                  <span className="text-sm text-navy-600">Free to Use</span>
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
                  <User className="w-16 h-16 text-teal-500" />
                </div>
                
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute top-12 right-12 bg-white rounded-xl p-3 shadow-soft"
                >
                  <Pill className="w-6 h-6 text-teal-500" />
                </motion.div>
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                  className="absolute bottom-16 left-12 bg-white rounded-xl p-3 shadow-soft"
                >
                  <Calendar className="w-6 h-6 text-coral-500" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section className="section bg-white">
        <div className="container-custom">
          <SectionHeading
            badge="Who It's For"
            title="Your Personal Health Companion"
            description="MyNursePal helps anyone who wants to stay organized with their health."
          />

          <div className="mt-16 grid md:grid-cols-3 gap-8">
            {whoItsFor.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="text-center p-8 rounded-2xl bg-gradient-to-br from-cream-50 to-white border border-navy-100"
              >
                <div className="w-16 h-16 rounded-2xl bg-teal-50 flex items-center justify-center mx-auto mb-6">
                  <item.icon className="w-8 h-8 text-teal-600" />
                </div>
                <h3 className="font-display text-xl font-bold text-navy-900 mb-3">{item.title}</h3>
                <p className="text-navy-600">{item.description}</p>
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
            title="Everything You Need"
            description="Simple, powerful tools to manage your health."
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
              Why Choose MyNursePal?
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
            Start Managing Your Health Today
          </h2>
          <p className="text-lg text-teal-100 mb-8 max-w-xl mx-auto">
            Download MyNursePal free and take control of your health journey.
          </p>
          <Button href="/download" variant="secondary" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
            Download Free
          </Button>
        </div>
      </section>
    </main>
  );
}
