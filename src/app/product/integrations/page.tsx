'use client';

import { motion } from 'framer-motion';
import { 
  Puzzle, 
  ArrowRight,
  CheckCircle2,
  FileText,
  CreditCard,
  Calendar,
  Database,
  Shield,
  Zap,
  Code,
  Key
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import SectionHeading from '@/components/ui/SectionHeading';

const integrationCategories = [
  {
    title: 'Electronic Health Records',
    description: 'Connect with major EHR systems for seamless data exchange.',
    icon: FileText,
    integrations: ['Epic', 'Cerner', 'Allscripts', 'eClinicalWorks', 'Athenahealth'],
  },
  {
    title: 'Payroll & Billing',
    description: 'Sync time tracking and visit data with your financial systems.',
    icon: CreditCard,
    integrations: ['QuickBooks', 'ADP', 'Gusto', 'PayChex', 'Sage'],
  },
  {
    title: 'Scheduling Systems',
    description: 'Integrate with existing scheduling and workforce management tools.',
    icon: Calendar,
    integrations: ['When I Work', 'Deputy', 'Kronos', 'Homecare Homebase'],
  },
  {
    title: 'Data & Analytics',
    description: 'Export data to your business intelligence platforms.',
    icon: Database,
    integrations: ['Tableau', 'Power BI', 'Looker', 'Custom Data Warehouse'],
  },
];

const apiFeatures = [
  {
    icon: Code,
    title: 'REST API',
    description: 'Full-featured RESTful API with comprehensive documentation and SDKs.',
  },
  {
    icon: Zap,
    title: 'Webhooks',
    description: 'Real-time event notifications for visits, documentation, and staff changes.',
  },
  {
    icon: Key,
    title: 'OAuth 2.0',
    description: 'Secure authentication with industry-standard OAuth 2.0 protocol.',
  },
  {
    icon: Shield,
    title: 'HIPAA Compliant',
    description: 'All integrations maintain full HIPAA compliance and data encryption.',
  },
];

export default function IntegrationsPage() {
  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="section bg-gradient-to-b from-cream-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="blob blob-teal w-[400px] h-[400px] -top-24 -left-24 opacity-20" />
          <div className="blob blob-coral w-[300px] h-[300px] bottom-0 right-0 opacity-20" />
        </div>

        <div className="container-custom relative">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge>Integrations</Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-6 font-display text-display-md md:text-display-lg font-bold text-navy-900"
            >
              Connect{' '}
              <span className="text-gradient-primary">Everything</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-lg text-navy-600 max-w-2xl mx-auto"
            >
              MyNursePal integrates with your existing healthcare tools, EHRs, payroll systems, 
              and more. Build a unified care ecosystem that works for your organization.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-10"
            >
              <Button href="/demo" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                Discuss Your Integration Needs
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Integration Categories */}
      <section className="section bg-white">
        <div className="container-custom">
          <SectionHeading
            badge="Ecosystem"
            title="Pre-Built Integrations"
            description="Connect with popular healthcare and business systems out of the box."
          />

          <div className="mt-16 grid md:grid-cols-2 gap-8">
            {integrationCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-gradient-to-br from-cream-50 to-white rounded-2xl p-8 border border-navy-100"
              >
                <div className="w-14 h-14 rounded-2xl bg-teal-50 flex items-center justify-center mb-6">
                  <category.icon className="w-7 h-7 text-teal-600" />
                </div>
                <h3 className="font-display text-xl font-bold text-navy-900 mb-2">{category.title}</h3>
                <p className="text-navy-600 mb-6">{category.description}</p>
                <div className="flex flex-wrap gap-2">
                  {category.integrations.map((integration) => (
                    <span
                      key={integration}
                      className="px-3 py-1 rounded-full bg-navy-100 text-navy-700 text-sm"
                    >
                      {integration}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* API Section */}
      <section className="section bg-gradient-to-b from-white to-navy-950">
        <div className="container-custom">
          <div className="bg-navy-900 rounded-3xl p-8 md:p-12 text-center">
            <Badge variant="teal" className="bg-teal-500/20 text-teal-300">Developer API</Badge>
            <h2 className="mt-6 font-display text-display-sm md:text-display-md font-bold text-white">
              Build Custom Integrations
            </h2>
            <p className="mt-4 text-navy-300 max-w-2xl mx-auto">
              Our comprehensive API gives developers full access to MyNursePal data and functionality. 
              Build custom workflows, connect proprietary systems, or create entirely new experiences.
            </p>

            <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {apiFeatures.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-navy-800/50 rounded-xl p-6 border border-navy-700"
                >
                  <div className="w-10 h-10 rounded-lg bg-teal-500/20 flex items-center justify-center mb-4 mx-auto">
                    <feature.icon className="w-5 h-5 text-teal-400" />
                  </div>
                  <h3 className="font-display font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-sm text-navy-400">{feature.description}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-10">
              <Button href="/resources/docs" variant="outline" size="lg" className="border-navy-600 text-white hover:bg-navy-800">
                View API Documentation
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section bg-navy-950">
        <div className="container-narrow text-center">
          <Puzzle className="w-16 h-16 text-teal-400 mx-auto mb-6" />
          <h2 className="font-display text-display-sm md:text-display-md font-bold text-white mb-6">
            Need a Custom Integration?
          </h2>
          <p className="text-lg text-navy-300 mb-8 max-w-xl mx-auto">
            Our team can help you connect MyNursePal with any system. 
            Let's discuss your specific integration requirements.
          </p>
          <Button href="/company/contact" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
            Contact Our Team
          </Button>
        </div>
      </section>
    </main>
  );
}
