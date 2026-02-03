'use client';

import { motion } from 'framer-motion';
import { 
  Smartphone, 
  Monitor, 
  Puzzle, 
  Cloud,
  ArrowRight,
  CheckCircle2,
  Layers,
  RefreshCw,
  Shield,
  Zap
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import SectionHeading from '@/components/ui/SectionHeading';

const ecosystemParts = [
  {
    icon: Smartphone,
    title: 'Mobile App',
    description: 'Native iOS & Android apps for nurses in the field. Document care, manage schedules, and stay connected—all from your phone.',
    color: 'coral',
    href: '/product/mobile-app',
  },
  {
    icon: Monitor,
    title: 'Pro Command Center',
    description: 'Web-based dashboard for supervisors and administrators. Monitor operations, manage teams, and gain insights in real-time.',
    color: 'teal',
    href: '/product/pro-command-center',
  },
  {
    icon: Puzzle,
    title: 'Integrations',
    description: 'Connect with EHRs, payroll systems, and healthcare tools. Build a unified care ecosystem that works for your organization.',
    color: 'navy',
    href: '/product/integrations',
  },
  {
    icon: Cloud,
    title: 'Cloud Infrastructure',
    description: 'Enterprise-grade cloud platform with 99.9% uptime, automatic scaling, and global data centers for fast, reliable access.',
    color: 'teal',
    href: '#',
  },
];

const capabilities = [
  {
    icon: RefreshCw,
    title: 'Real-Time Sync',
    description: 'Every action syncs instantly across all devices. Your entire team stays aligned, always.',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'HIPAA compliant with end-to-end encryption, SOC 2 Type II certified, and regular security audits.',
  },
  {
    icon: Zap,
    title: 'Offline-First',
    description: 'Work without internet. All changes sync automatically when connectivity returns.',
  },
  {
    icon: Layers,
    title: 'Modular Design',
    description: 'Start with what you need, add more as you grow. Our platform scales with your organization.',
  },
];

export default function PlatformPage() {
  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="section bg-gradient-to-b from-cream-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="blob blob-teal w-[500px] h-[500px] -top-48 -right-48 opacity-20" />
          <div className="blob blob-coral w-[300px] h-[300px] bottom-0 -left-24 opacity-20" />
        </div>
        
        <div className="container-custom relative">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge>Platform Overview</Badge>
            </motion.div>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-6 font-display text-display-md md:text-display-lg font-bold text-navy-900"
            >
              One Platform,{' '}
              <span className="text-gradient-primary">Complete Care</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-lg text-navy-600 max-w-2xl mx-auto"
            >
              MyNursePal brings together mobile tools, management dashboards, and 
              integrations into a unified ecosystem designed for modern care coordination.
            </motion.p>
          </div>

          {/* Ecosystem Diagram */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-16"
          >
            <div className="relative bg-navy-950 rounded-3xl p-8 md:p-12 overflow-hidden">
              {/* Background grid */}
              <div className="absolute inset-0 opacity-10">
                <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <defs>
                    <pattern id="grid-platform" width="10" height="10" patternUnits="userSpaceOnUse">
                      <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5" />
                    </pattern>
                  </defs>
                  <rect width="100" height="100" fill="url(#grid-platform)" />
                </svg>
              </div>

              <div className="relative grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {ecosystemParts.map((part, index) => (
                  <motion.a
                    key={part.title}
                    href={part.href}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                    className="group block"
                  >
                    <div className={`h-full p-6 rounded-2xl border transition-all duration-300 ${
                      part.color === 'coral' 
                        ? 'bg-coral-500/10 border-coral-500/30 hover:bg-coral-500/20' 
                        : part.color === 'teal'
                        ? 'bg-teal-500/10 border-teal-500/30 hover:bg-teal-500/20'
                        : 'bg-white/5 border-white/10 hover:bg-white/10'
                    }`}>
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                        part.color === 'coral' 
                          ? 'bg-coral-500/20' 
                          : part.color === 'teal'
                          ? 'bg-teal-500/20'
                          : 'bg-white/10'
                      }`}>
                        <part.icon className={`w-6 h-6 ${
                          part.color === 'coral' 
                            ? 'text-coral-400' 
                            : part.color === 'teal'
                            ? 'text-teal-400'
                            : 'text-white'
                        }`} />
                      </div>
                      <h3 className="font-display font-semibold text-white mb-2">{part.title}</h3>
                      <p className="text-sm text-navy-300">{part.description}</p>
                    </div>
                  </motion.a>
                ))}
              </div>

              {/* Center connection indicator */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 hidden lg:flex items-center justify-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-teal-500 to-coral-500 flex items-center justify-center animate-pulse-soft">
                  <RefreshCw className="w-8 h-8 text-white" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Capabilities Section */}
      <section className="section bg-white">
        <div className="container-custom">
          <SectionHeading
            badge="Built for Scale"
            title="Enterprise-Grade Capabilities"
            description="Every component of MyNursePal is built with reliability, security, and performance in mind."
          />

          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {capabilities.map((capability, index) => (
              <motion.div
                key={capability.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-teal-50 flex items-center justify-center mx-auto mb-4">
                  <capability.icon className="w-8 h-8 text-teal-600" />
                </div>
                <h3 className="font-display font-semibold text-navy-900 mb-2">{capability.title}</h3>
                <p className="text-sm text-navy-600">{capability.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="section bg-gradient-to-b from-white to-cream-50">
        <div className="container-custom">
          <SectionHeading
            badge="How It Works"
            title="Seamless Data Flow"
            description="See how MyNursePal connects every part of your care operation."
          />

          <div className="mt-16 space-y-8">
            {[
              {
                step: '01',
                title: 'Nurses Document Care',
                description: 'Frontline staff use the mobile app to document visits, capture vitals, and update care plans in real-time.',
                icon: Smartphone,
              },
              {
                step: '02',
                title: 'Data Syncs Instantly',
                description: 'All information flows to the cloud and syncs across devices within seconds, even from areas with poor connectivity.',
                icon: Cloud,
              },
              {
                step: '03',
                title: 'Supervisors Monitor',
                description: 'Managers use the Pro Command Center to track progress, spot issues, and ensure quality care delivery.',
                icon: Monitor,
              },
              {
                step: '04',
                title: 'Systems Stay Connected',
                description: 'Integrations push data to EHRs, billing systems, and other tools, eliminating double-entry and errors.',
                icon: Puzzle,
              },
            ].map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex items-center gap-8 ${index % 2 === 1 ? 'flex-row-reverse' : ''}`}
              >
                <div className="flex-1">
                  <div className="bg-white rounded-2xl p-8 border border-navy-100 shadow-soft">
                    <span className="text-5xl font-display font-bold text-navy-100">{step.step}</span>
                    <h3 className="font-display text-xl font-bold text-navy-900 mt-4 mb-2">{step.title}</h3>
                    <p className="text-navy-600">{step.description}</p>
                  </div>
                </div>
                <div className="hidden md:flex w-20 h-20 rounded-2xl bg-teal-500 items-center justify-center flex-shrink-0 shadow-glow-teal">
                  <step.icon className="w-10 h-10 text-white" />
                </div>
                <div className="flex-1" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-white">
        <div className="container-narrow text-center">
          <h2 className="font-display text-display-sm md:text-display-md font-bold text-navy-900 mb-6">
            Ready to Unify Your Care Coordination?
          </h2>
          <p className="text-lg text-navy-600 mb-8 max-w-2xl mx-auto">
            See how MyNursePal can transform your organization. Schedule a personalized 
            demo with our team.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/demo" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
              Request Demo
            </Button>
            <Button href="/pricing" variant="outline" size="lg">
              View Pricing
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
