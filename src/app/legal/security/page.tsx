'use client';

import { motion } from 'framer-motion';
import { 
  Shield, 
  Lock,
  Server,
  Eye,
  FileCheck,
  Users,
  RefreshCw,
  AlertTriangle,
  CheckCircle2
} from 'lucide-react';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';

const securityFeatures = [
  {
    icon: Lock,
    title: 'Encryption',
    description: 'All data is encrypted at rest using AES-256 and in transit using TLS 1.3.',
  },
  {
    icon: Server,
    title: 'Infrastructure',
    description: 'Hosted on SOC 2 Type II certified cloud infrastructure with redundant systems.',
  },
  {
    icon: Eye,
    title: 'Access Controls',
    description: 'Role-based access controls with multi-factor authentication options.',
  },
  {
    icon: FileCheck,
    title: 'Audit Logging',
    description: 'Comprehensive audit trails for all data access and system activities.',
  },
  {
    icon: Users,
    title: 'Employee Security',
    description: 'Background checks, security training, and least-privilege access for staff.',
  },
  {
    icon: RefreshCw,
    title: 'Backup & Recovery',
    description: 'Automated backups with tested disaster recovery procedures.',
  },
];

const certifications = [
  { name: 'HIPAA Compliant', description: 'Full compliance with HIPAA Privacy and Security Rules' },
  { name: 'SOC 2 Type II', description: 'Independently audited security controls' },
  { name: 'GDPR Ready', description: 'Data protection for EU users' },
  { name: 'ISO 27001', description: 'Information security management certification' },
];

export default function SecurityPage() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="section bg-gradient-to-b from-navy-900 to-navy-950 text-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge variant="teal" className="bg-teal-500/20 text-teal-300">Security</Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-6 font-display text-display-sm md:text-display-md font-bold"
            >
              Data & Security
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-lg text-navy-300"
            >
              Your data security is our top priority. Learn about the measures we take 
              to protect patient information and ensure compliance.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Security Commitment */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center mb-16">
            <Shield className="w-16 h-16 text-teal-600 mx-auto mb-6" />
            <h2 className="font-display text-display-sm font-bold text-navy-900 mb-4">
              Our Security Commitment
            </h2>
            <p className="text-navy-600 leading-relaxed">
              At MyNursePal, we understand that healthcare data is among the most sensitive 
              information that exists. We've built our platform from the ground up with security 
              as a core principle—not an afterthought. Every feature, every process, and every 
              decision is made with data protection in mind.
            </p>
          </div>

          {/* Security Features Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {securityFeatures.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-6 rounded-2xl bg-gradient-to-br from-cream-50 to-white border border-navy-100"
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

      {/* Certifications */}
      <section className="section bg-gradient-to-b from-white to-cream-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <Badge>Compliance</Badge>
            <h2 className="mt-4 font-display text-display-sm font-bold text-navy-900">
              Certifications & Compliance
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-6 border border-navy-100 text-center"
              >
                <div className="w-12 h-12 rounded-full bg-teal-100 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-6 h-6 text-teal-600" />
                </div>
                <h3 className="font-display font-semibold text-navy-900 mb-2">{cert.name}</h3>
                <p className="text-sm text-navy-500">{cert.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HIPAA Section */}
      <section className="section bg-cream-50">
        <div className="container-narrow">
          <div className="bg-white rounded-3xl p-8 md:p-12 border border-navy-100">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 rounded-2xl bg-teal-500 flex items-center justify-center flex-shrink-0">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold text-navy-900 mb-4">
                  HIPAA Compliance
                </h2>
                <p className="text-navy-600 mb-6">
                  MyNursePal maintains full compliance with the Health Insurance Portability and 
                  Accountability Act (HIPAA). We implement administrative, physical, and technical 
                  safeguards to protect Protected Health Information (PHI).
                </p>
                <div className="space-y-4">
                  <h3 className="font-display font-semibold text-navy-900">Our HIPAA compliance includes:</h3>
                  <ul className="space-y-3">
                    {[
                      'Business Associate Agreements (BAAs) for all covered entities',
                      'Regular risk assessments and vulnerability scans',
                      'Employee training on HIPAA requirements',
                      'Incident response and breach notification procedures',
                      'Access controls and audit trails',
                      'Data encryption at rest and in transit',
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-teal-500 flex-shrink-0 mt-0.5" />
                        <span className="text-navy-700">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Report Vulnerability */}
      <section className="section bg-white">
        <div className="container-narrow text-center">
          <AlertTriangle className="w-12 h-12 text-coral-500 mx-auto mb-6" />
          <h2 className="font-display text-2xl font-bold text-navy-900 mb-4">
            Security Vulnerability Reporting
          </h2>
          <p className="text-navy-600 mb-8 max-w-xl mx-auto">
            We take security seriously and welcome responsible disclosure of any vulnerabilities 
            you may discover. Please report security issues to our security team.
          </p>
          <Button href="mailto:security@mynursepal.com" variant="outline" size="lg">
            Report a Vulnerability
          </Button>
        </div>
      </section>

      {/* Contact */}
      <section className="section bg-gradient-to-b from-white to-cream-50">
        <div className="container-narrow text-center">
          <h2 className="font-display text-2xl font-bold text-navy-900 mb-4">
            Questions About Security?
          </h2>
          <p className="text-navy-600 mb-8">
            Our security team is available to answer any questions about our data protection 
            practices or to provide additional documentation for your compliance needs.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/company/contact" size="lg">
              Contact Security Team
            </Button>
            <Button href="/legal/privacy" variant="outline" size="lg">
              View Privacy Policy
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
