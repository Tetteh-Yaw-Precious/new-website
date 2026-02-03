'use client';

import { motion } from 'framer-motion';
import { 
  Users, 
  ArrowRight,
  CheckCircle2,
  BarChart3,
  Shield,
  Globe,
  Lock,
  Headphones,
  Building2,
  TrendingUp
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import SectionHeading from '@/components/ui/SectionHeading';

const enterpriseFeatures = [
  {
    icon: Globe,
    title: 'Multi-Location Management',
    description: 'Manage multiple sites, regions, or brands from a unified interface.',
  },
  {
    icon: BarChart3,
    title: 'Executive Dashboards',
    description: 'Real-time visibility into operations across all locations.',
  },
  {
    icon: Users,
    title: 'Workforce Management',
    description: 'Onboard, schedule, and manage staff at scale.',
  },
  {
    icon: Shield,
    title: 'Compliance Automation',
    description: 'Automated audits and regulatory reporting.',
  },
  {
    icon: Lock,
    title: 'Enterprise Security',
    description: 'SSO integration, role-based permissions, audit logs.',
  },
  {
    icon: Headphones,
    title: 'Dedicated Support',
    description: 'Named account manager and priority support.',
  },
];

const outcomes = [
  { value: '50%', label: 'Reduction in admin overhead' },
  { value: '30%', label: 'Improvement in visit compliance' },
  { value: '25%', label: 'Decrease in overtime costs' },
  { value: '99%', label: 'Documentation completeness' },
];

export default function CareOrganizationsPage() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="section bg-gradient-to-br from-navy-900 via-navy-900 to-navy-950 relative overflow-hidden">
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
              <Badge variant="teal" className="bg-teal-500/20 text-teal-300">For Care Organizations</Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-6 font-display text-display-sm md:text-display-md lg:text-display-lg font-bold text-white"
            >
              Scale Your Care Operations with{' '}
              <span className="text-teal-400">Confidence</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-lg text-navy-300 max-w-2xl mx-auto"
            >
              MyNursePal Enterprise gives large care organizations the visibility, control, 
              and scalability needed to deliver consistent, high-quality care across every 
              location, every team, every patient.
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
              <Button href="/company/contact" variant="outline" size="lg" className="border-navy-600 text-white hover:bg-navy-800">
                Contact Sales
              </Button>
            </motion.div>
          </div>

          {/* Outcomes */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {outcomes.map((outcome) => (
              <div key={outcome.label} className="text-center p-4 rounded-xl bg-navy-800/50 border border-navy-700">
                <div className="text-3xl font-display font-bold text-teal-400 mb-1">{outcome.value}</div>
                <div className="text-xs text-navy-400">{outcome.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="section bg-white">
        <div className="container-custom">
          <SectionHeading
            badge="Enterprise Features"
            title="Built for Organizations at Scale"
            description="Everything you need to manage complex care operations with confidence."
          />

          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {enterpriseFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-gradient-to-br from-cream-50 to-white p-8 rounded-2xl border border-navy-100 hover:shadow-soft transition-shadow"
              >
                <div className="w-14 h-14 rounded-2xl bg-teal-50 flex items-center justify-center mb-6">
                  <feature.icon className="w-7 h-7 text-teal-600" />
                </div>
                <h3 className="font-display text-xl font-bold text-navy-900 mb-3">{feature.title}</h3>
                <p className="text-navy-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="section bg-cream-50">
        <div className="container-narrow text-center">
          <Badge>Security & Compliance</Badge>
          <h2 className="mt-4 font-display text-display-sm font-bold text-navy-900 mb-8">
            Enterprise-Grade Security
          </h2>
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {['HIPAA Compliant', 'SOC 2 Type II', 'GDPR Ready', 'ISO 27001'].map((cert) => (
              <div key={cert} className="px-5 py-3 rounded-full bg-white border border-navy-100 shadow-soft">
                <span className="text-sm font-medium text-navy-700">{cert}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-navy-950">
        <div className="container-narrow text-center">
          <Building2 className="w-16 h-16 text-teal-400 mx-auto mb-6" />
          <h2 className="font-display text-display-sm md:text-display-md font-bold text-white mb-6">
            Ready to Transform Your Operations?
          </h2>
          <p className="text-lg text-navy-300 mb-8 max-w-xl mx-auto">
            Let's discuss how MyNursePal can help your organization deliver better care at scale.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/demo" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
              Request Demo
            </Button>
            <Button href="/company/contact" variant="outline" size="lg" className="border-navy-600 text-white hover:bg-navy-800">
              Contact Sales
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
