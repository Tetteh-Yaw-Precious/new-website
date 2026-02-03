'use client';

import { motion } from 'framer-motion';
import { 
  Monitor, 
  ArrowRight,
  CheckCircle2,
  BarChart3,
  Users,
  Calendar,
  Shield,
  FileCheck,
  MapPin,
  AlertTriangle,
  TrendingUp,
  Clock,
  Building2
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import SectionHeading from '@/components/ui/SectionHeading';

const features = [
  {
    icon: BarChart3,
    title: 'Real-Time Dashboards',
    description: 'Live visibility into visits, staff activity, and key metrics. See your entire operation at a glance.',
  },
  {
    icon: Users,
    title: 'Staff Management',
    description: 'Onboard, schedule, and manage your care team. Track certifications and compliance automatically.',
  },
  {
    icon: Calendar,
    title: 'Intelligent Scheduling',
    description: 'AI-powered scheduling that optimizes routes, balances workloads, and reduces travel time.',
  },
  {
    icon: FileCheck,
    title: 'Compliance Tracking',
    description: 'Automated documentation audits, certification expiration alerts, and regulatory reporting.',
  },
  {
    icon: MapPin,
    title: 'Location Intelligence',
    description: 'Map-based views of active visits, route optimization, and geographic analytics.',
  },
  {
    icon: AlertTriangle,
    title: 'Exception Alerts',
    description: 'Instant notifications for missed visits, late arrivals, and documentation gaps.',
  },
  {
    icon: TrendingUp,
    title: 'Performance Analytics',
    description: 'Track KPIs, identify trends, and generate reports for stakeholders and regulators.',
  },
  {
    icon: Building2,
    title: 'Multi-Location Support',
    description: 'Manage multiple sites, regions, or brands from a single unified interface.',
  },
];

const benefits = [
  {
    stat: '50%',
    label: 'Reduction in admin time',
    description: 'Automated workflows eliminate manual tracking',
  },
  {
    stat: '30%',
    label: 'Improvement in visit compliance',
    description: 'Real-time alerts catch issues early',
  },
  {
    stat: '25%',
    label: 'Decrease in overtime costs',
    description: 'Intelligent scheduling optimizes workloads',
  },
  {
    stat: '99%',
    label: 'Audit readiness',
    description: 'Always prepared with complete documentation',
  },
];

export default function ProCommandCenterPage() {
  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="section bg-gradient-to-br from-navy-900 via-navy-900 to-navy-950 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="blob blob-teal w-[500px] h-[500px] -top-48 -right-48 opacity-10" />
          <div className="blob blob-coral w-[300px] h-[300px] bottom-0 left-0 opacity-10" />
          {/* Grid pattern */}
          <div className="absolute inset-0 opacity-5">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <pattern id="grid-cmd" width="10" height="10" patternUnits="userSpaceOnUse">
                  <path d="M 10 0 L 0 0 0 10" fill="none" stroke="white" strokeWidth="0.5" />
                </pattern>
              </defs>
              <rect width="100" height="100" fill="url(#grid-cmd)" />
            </svg>
          </div>
        </div>

        <div className="container-custom relative">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge variant="teal">Pro Command Center</Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-6 font-display text-display-sm md:text-display-md lg:text-display-lg font-bold text-white"
            >
              Complete Visibility.{' '}
              <span className="text-teal-400">Total Control.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-lg text-navy-300 max-w-2xl mx-auto"
            >
              The Pro Command Center gives supervisors and administrators the tools to 
              monitor operations, manage teams, and drive outcomes—all from a single powerful dashboard.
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
              <Button href="/pricing" variant="outline" size="lg" className="border-navy-600 text-white hover:bg-navy-800 hover:border-navy-500">
                View Pricing
              </Button>
            </motion.div>
          </div>

          {/* Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-16"
          >
            <div className="relative bg-navy-800 rounded-2xl p-4 shadow-soft-xl border border-navy-700">
              {/* Browser chrome */}
              <div className="flex items-center gap-2 mb-4">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-coral-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-teal-500" />
                </div>
                <div className="flex-1 bg-navy-900 rounded-lg px-4 py-1.5 text-xs text-navy-400 font-mono">
                  pro.mynursepal.com/dashboard
                </div>
              </div>

              {/* Dashboard content */}
              <div className="bg-navy-950 rounded-xl p-6">
                <div className="grid md:grid-cols-4 gap-4 mb-6">
                  {[
                    { label: 'Active Visits', value: '47', trend: '+12%', color: 'teal' },
                    { label: 'Staff On Duty', value: '23', trend: '—', color: 'white' },
                    { label: 'Pending Docs', value: '8', trend: '-5%', color: 'coral' },
                    { label: 'Compliance', value: '98%', trend: '+2%', color: 'teal' },
                  ].map((metric) => (
                    <div key={metric.label} className="bg-navy-800/50 rounded-xl p-4 border border-navy-700">
                      <p className="text-xs text-navy-400 mb-1">{metric.label}</p>
                      <p className={`text-2xl font-display font-bold ${
                        metric.color === 'teal' ? 'text-teal-400' : 
                        metric.color === 'coral' ? 'text-coral-400' : 'text-white'
                      }`}>{metric.value}</p>
                      <p className={`text-xs ${
                        metric.trend.includes('+') ? 'text-teal-400' : 
                        metric.trend.includes('-') ? 'text-coral-400' : 'text-navy-500'
                      }`}>{metric.trend}</p>
                    </div>
                  ))}
                </div>

                <div className="grid md:grid-cols-3 gap-4">
                  {/* Chart placeholder */}
                  <div className="md:col-span-2 bg-navy-800/50 rounded-xl p-4 border border-navy-700 h-48">
                    <p className="text-xs text-navy-400 mb-4">Visit Activity (24h)</p>
                    <div className="flex items-end justify-around h-32 gap-2">
                      {[40, 65, 45, 80, 55, 90, 70, 85, 60, 75, 50, 65].map((h, i) => (
                        <div 
                          key={i} 
                          className="flex-1 bg-gradient-to-t from-teal-500 to-teal-400 rounded-t"
                          style={{ height: `${h}%` }}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Alerts */}
                  <div className="bg-navy-800/50 rounded-xl p-4 border border-navy-700">
                    <p className="text-xs text-navy-400 mb-4">Recent Alerts</p>
                    <div className="space-y-3">
                      {[
                        { type: 'warning', text: 'Late arrival: M. Chen' },
                        { type: 'info', text: 'New shift assigned' },
                        { type: 'success', text: 'Documentation complete' },
                      ].map((alert, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs">
                          <div className={`w-2 h-2 rounded-full ${
                            alert.type === 'warning' ? 'bg-coral-400' :
                            alert.type === 'success' ? 'bg-teal-400' : 'bg-navy-400'
                          }`} />
                          <span className="text-navy-300">{alert.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="section bg-white">
        <div className="container-custom">
          <SectionHeading
            badge="Capabilities"
            title="Built for Operations at Scale"
            description="Every feature designed to give you control, visibility, and the insights you need to excel."
          />

          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group p-6 rounded-2xl border border-navy-100 hover:border-teal-200 hover:shadow-soft transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-teal-50 flex items-center justify-center mb-4 group-hover:bg-teal-100 transition-colors">
                  <feature.icon className="w-6 h-6 text-teal-600" />
                </div>
                <h3 className="font-display font-semibold text-navy-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-navy-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section className="section bg-gradient-to-b from-white to-cream-50">
        <div className="container-custom">
          <SectionHeading
            badge="Results"
            title="Measurable Impact"
            description="Organizations using Pro Command Center see significant improvements across key metrics."
          />

          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={benefit.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="font-display text-5xl font-bold text-teal-600 mb-2">{benefit.stat}</div>
                <div className="font-display font-semibold text-navy-900 mb-1">{benefit.label}</div>
                <p className="text-sm text-navy-500">{benefit.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-cream-50">
        <div className="container-narrow text-center">
          <Monitor className="w-16 h-16 text-teal-600 mx-auto mb-6" />
          <h2 className="font-display text-display-sm md:text-display-md font-bold text-navy-900 mb-6">
            See Pro Command Center in Action
          </h2>
          <p className="text-lg text-navy-600 mb-8 max-w-xl mx-auto">
            Schedule a personalized demo with our team. We'll show you how Pro 
            Command Center can transform your care operations.
          </p>
          <Button href="/demo" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
            Request Demo
          </Button>
        </div>
      </section>
    </main>
  );
}
