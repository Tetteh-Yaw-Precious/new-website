'use client';

import { motion } from 'framer-motion';
import { 
  Hospital, 
  ArrowRight,
  CheckCircle2,
  Activity,
  MonitorSmartphone,
  Users,
  FileCheck,
  Clock,
  Shield,
  Stethoscope
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import SectionHeading from '@/components/ui/SectionHeading';

const features = [
  {
    icon: MonitorSmartphone,
    title: 'Remote Patient Monitoring',
    description: 'Integrate with RPM devices to track vitals and alert care teams in real-time.',
  },
  {
    icon: Activity,
    title: 'Clinical Workflows',
    description: 'Structured protocols for acute care delivery in the home setting.',
  },
  {
    icon: Users,
    title: 'Care Team Coordination',
    description: 'Coordinate nurses, physicians, and specialists across home visits.',
  },
  {
    icon: FileCheck,
    title: 'Clinical Documentation',
    description: 'Hospital-grade documentation templates adapted for home settings.',
  },
  {
    icon: Clock,
    title: '24/7 Visibility',
    description: 'Round-the-clock monitoring of patient status and care delivery.',
  },
  {
    icon: Shield,
    title: 'Quality Assurance',
    description: 'Track outcomes, complications, and readmission metrics.',
  },
];

const benefits = [
  'Reduce hospital readmissions',
  'Improve patient satisfaction',
  'Lower cost of care delivery',
  'Extend hospital capacity',
  'Better clinical outcomes',
  'Real-time care visibility',
];

export default function AcuteCarePage() {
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
                <Badge>For Acute Care at Home</Badge>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mt-6 font-display text-display-sm md:text-display-md font-bold text-navy-900"
              >
                Hospital-Level Care,{' '}
                <span className="text-gradient-primary">At Home</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-6 text-lg text-navy-600"
              >
                MyNursePal Pro supports hospital-at-home programs with the tools needed 
                to deliver acute care safely and effectively outside traditional settings. 
                Coordinate complex care, monitor patients remotely, and maintain clinical quality.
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
                <Button href="/company/contact" variant="outline" size="lg">
                  Contact Sales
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
                  <Hospital className="w-16 h-16 text-teal-500" />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Benefits Grid */}
      <section className="section-sm bg-white">
        <div className="container-custom">
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="flex items-center gap-3 p-4 rounded-xl bg-teal-50 border border-teal-100"
              >
                <CheckCircle2 className="w-5 h-5 text-teal-600 flex-shrink-0" />
                <span className="text-navy-700 font-medium">{benefit}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section bg-gradient-to-b from-white to-cream-50">
        <div className="container-custom">
          <SectionHeading
            badge="Platform Features"
            title="Built for Acute Care Complexity"
            description="Tools designed for the high-acuity, high-stakes nature of hospital-at-home programs."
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
          <Stethoscope className="w-16 h-16 text-white mx-auto mb-6" />
          <h2 className="font-display text-display-sm md:text-display-md font-bold text-white mb-6">
            Ready to Launch or Scale Your Hospital-at-Home Program?
          </h2>
          <p className="text-lg text-teal-100 mb-8 max-w-xl mx-auto">
            Our team has experience supporting acute care at home initiatives. 
            Let's discuss how we can help.
          </p>
          <Button href="/demo" variant="secondary" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
            Request Demo
          </Button>
        </div>
      </section>
    </main>
  );
}
