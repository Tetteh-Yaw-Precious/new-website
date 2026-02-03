'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { 
  Smartphone, 
  Monitor, 
  Puzzle, 
  ArrowRight,
  Wifi,
  Shield,
  Zap
} from 'lucide-react';
import Button from '@/components/ui/Button';
import SectionHeading from '@/components/ui/SectionHeading';

const platforms = [
  {
    icon: Smartphone,
    name: 'Mobile App',
    tagline: 'Care on the Go',
    description: 'Native iOS and Android apps designed for nurses in the field. Document care, manage schedules, and stay connected—all from your phone.',
    features: ['Offline-first architecture', 'Voice-to-text documentation', 'GPS visit verification', 'Push notifications'],
    href: '/product/mobile-app',
    gradient: 'from-coral-500 to-coral-600',
    bgGradient: 'from-coral-50 to-coral-100',
  },
  {
    icon: Monitor,
    name: 'Pro Command Center',
    tagline: 'Operations at Scale',
    description: 'Web-based dashboard for supervisors and administrators. Monitor your entire operation, manage teams, and gain actionable insights in real-time.',
    features: ['Real-time dashboards', 'Staff management', 'Compliance tracking', 'Advanced analytics'],
    href: '/product/pro-command-center',
    gradient: 'from-teal-500 to-teal-600',
    bgGradient: 'from-teal-50 to-teal-100',
  },
  {
    icon: Puzzle,
    name: 'Integrations',
    tagline: 'Connect Everything',
    description: 'Seamlessly integrate with EHRs, payroll systems, and other healthcare tools. Build a unified care ecosystem that works for your organization.',
    features: ['EHR connectivity', 'API access', 'Custom webhooks', 'SSO support'],
    href: '/product/integrations',
    gradient: 'from-navy-600 to-navy-700',
    bgGradient: 'from-navy-50 to-navy-100',
  },
];

const capabilities = [
  {
    icon: Wifi,
    title: 'Always Connected',
    description: 'Real-time sync across all devices and users',
  },
  {
    icon: Shield,
    title: 'Enterprise Security',
    description: 'HIPAA compliant with end-to-end encryption',
  },
  {
    icon: Zap,
    title: 'Lightning Fast',
    description: 'Built for speed with offline capabilities',
  },
];

export default function PlatformOverview() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="section bg-gradient-to-b from-white to-cream-50" ref={ref}>
      <div className="container-custom">
        <SectionHeading
          badge="Platform"
          title="One Platform, Complete Care"
          description="MyNursePal brings together mobile tools for frontline care and powerful management systems for organizational oversight—all working seamlessly together."
        />

        {/* Platform Cards */}
        <div className="mt-16 grid lg:grid-cols-3 gap-8">
          {platforms.map((platform, index) => (
            <motion.div
              key={platform.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group relative"
            >
              <div className={`h-full bg-gradient-to-br ${platform.bgGradient} rounded-3xl p-8 border border-white/50 hover:shadow-soft-xl transition-all duration-300`}>
                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${platform.gradient} flex items-center justify-center mb-6 shadow-soft group-hover:scale-110 transition-transform duration-300`}>
                  <platform.icon className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <div className="mb-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-navy-400 mb-1">
                    {platform.tagline}
                  </p>
                  <h3 className="font-display text-2xl font-bold text-navy-900 mb-3">
                    {platform.name}
                  </h3>
                  <p className="text-navy-600 text-sm leading-relaxed">
                    {platform.description}
                  </p>
                </div>

                {/* Features */}
                <ul className="space-y-2 mb-8">
                  {platform.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-navy-700">
                      <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${platform.gradient}`} />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Button
                  href={platform.href}
                  variant="ghost"
                  size="sm"
                  className="text-navy-700 hover:text-teal-600 p-0"
                  rightIcon={<ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                >
                  Learn More
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Capabilities Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-16 grid sm:grid-cols-3 gap-6"
        >
          {capabilities.map((capability, index) => (
            <div
              key={capability.title}
              className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-navy-100"
            >
              <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center flex-shrink-0">
                <capability.icon className="w-6 h-6 text-teal-600" />
              </div>
              <div>
                <h4 className="font-display font-semibold text-navy-900">{capability.title}</h4>
                <p className="text-xs text-navy-500">{capability.description}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Visual Connector */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 relative"
        >
          <div className="aspect-[21/9] bg-gradient-to-br from-navy-900 via-navy-900 to-navy-950 rounded-3xl overflow-hidden">
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10">
              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <defs>
                  <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                    <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect width="100" height="100" fill="url(#grid)" />
              </svg>
            </div>

            {/* Content */}
            <div className="relative h-full flex flex-col items-center justify-center p-8 text-center">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-coral-500/20 flex items-center justify-center">
                  <Smartphone className="w-6 h-6 text-coral-400" />
                </div>
                <div className="w-16 h-0.5 bg-gradient-to-r from-coral-400 to-teal-400" />
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                  <Wifi className="w-6 h-6 text-white" />
                </div>
                <div className="w-16 h-0.5 bg-gradient-to-r from-teal-400 to-teal-500" />
                <div className="w-12 h-12 rounded-xl bg-teal-500/20 flex items-center justify-center">
                  <Monitor className="w-6 h-6 text-teal-400" />
                </div>
              </div>
              <h3 className="font-display text-xl md:text-2xl font-bold text-white mb-2">
                Seamless Data Flow
              </h3>
              <p className="text-navy-300 text-sm max-w-md">
                Every action in the mobile app instantly syncs to the command center. 
                Your entire organization stays aligned in real-time.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
