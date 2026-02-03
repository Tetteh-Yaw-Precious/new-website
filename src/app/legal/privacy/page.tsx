'use client';

import { motion } from 'framer-motion';
import Badge from '@/components/ui/Badge';

export default function PrivacyPolicyPage() {
  return (
    <main className="pt-20">
      <section className="section bg-gradient-to-b from-cream-50 to-white">
        <div className="container-narrow">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <Badge>Legal</Badge>
            <h1 className="mt-6 font-display text-display-sm md:text-display-md font-bold text-navy-900">
              Privacy Policy
            </h1>
            <p className="mt-4 text-navy-500">
              Last updated: January 29, 2026
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white rounded-3xl p-8 md:p-12 border border-navy-100 prose prose-navy max-w-none"
          >
            <h2>Introduction</h2>
            <p>
              MyNursePal ("we," "our," or "us") is committed to protecting your privacy. This Privacy 
              Policy explains how we collect, use, disclose, and safeguard your information when you 
              use our mobile application, web platform, and related services (collectively, the "Services").
            </p>
            <p>
              Please read this Privacy Policy carefully. By using our Services, you agree to the 
              collection and use of information in accordance with this policy.
            </p>

            <h2>Information We Collect</h2>
            
            <h3>Information You Provide</h3>
            <ul>
              <li><strong>Account Information:</strong> Name, email address, phone number, professional credentials, and organization affiliation.</li>
              <li><strong>Patient Information:</strong> Health records, care notes, visit documentation, and other patient-related data you enter into the platform.</li>
              <li><strong>Communications:</strong> Messages you send through our secure messaging feature.</li>
              <li><strong>Payment Information:</strong> Billing details for paid subscriptions (processed by secure third-party providers).</li>
            </ul>

            <h3>Information Collected Automatically</h3>
            <ul>
              <li><strong>Device Information:</strong> Device type, operating system, unique device identifiers.</li>
              <li><strong>Usage Data:</strong> Features used, time spent, actions taken within the app.</li>
              <li><strong>Location Data:</strong> GPS data for visit verification (only when you enable this feature).</li>
              <li><strong>Log Data:</strong> IP address, browser type, access times, and pages viewed.</li>
            </ul>

            <h2>How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul>
              <li>Provide, maintain, and improve our Services</li>
              <li>Process transactions and send related information</li>
              <li>Send technical notices, updates, and support messages</li>
              <li>Respond to your comments, questions, and requests</li>
              <li>Monitor and analyze trends, usage, and activities</li>
              <li>Detect, investigate, and prevent fraudulent transactions and abuse</li>
              <li>Comply with legal obligations</li>
            </ul>

            <h2>HIPAA Compliance</h2>
            <p>
              MyNursePal is designed to be compliant with the Health Insurance Portability and 
              Accountability Act (HIPAA). We implement appropriate administrative, physical, and 
              technical safeguards to protect Protected Health Information (PHI).
            </p>
            <p>
              For organizations subject to HIPAA, we offer Business Associate Agreements (BAAs) 
              that outline our responsibilities in protecting PHI.
            </p>

            <h2>Data Sharing and Disclosure</h2>
            <p>We may share your information in the following situations:</p>
            <ul>
              <li><strong>With Your Organization:</strong> If you use MyNursePal through a care organization, your administrator may have access to certain data.</li>
              <li><strong>Service Providers:</strong> Third parties who perform services on our behalf (hosting, analytics, customer support).</li>
              <li><strong>Legal Requirements:</strong> When required by law or to protect our rights and safety.</li>
              <li><strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets.</li>
            </ul>
            <p>We do not sell your personal information to third parties.</p>

            <h2>Data Security</h2>
            <p>
              We implement industry-standard security measures to protect your data, including:
            </p>
            <ul>
              <li>256-bit AES encryption for data at rest</li>
              <li>TLS 1.3 encryption for data in transit</li>
              <li>Multi-factor authentication options</li>
              <li>Regular security audits and penetration testing</li>
              <li>SOC 2 Type II certified infrastructure</li>
            </ul>

            <h2>Data Retention</h2>
            <p>
              We retain your information for as long as your account is active or as needed to 
              provide services. We will retain and use your information as necessary to comply 
              with legal obligations, resolve disputes, and enforce agreements.
            </p>

            <h2>Your Rights and Choices</h2>
            <p>Depending on your location, you may have the right to:</p>
            <ul>
              <li>Access the personal information we hold about you</li>
              <li>Correct inaccurate or incomplete information</li>
              <li>Delete your personal information</li>
              <li>Object to or restrict certain processing</li>
              <li>Data portability</li>
              <li>Withdraw consent</li>
            </ul>
            <p>
              To exercise these rights, please contact us at privacy@mynursepal.com.
            </p>

            <h2>International Data Transfers</h2>
            <p>
              Your information may be transferred to and processed in countries other than your 
              own. We ensure appropriate safeguards are in place for such transfers in compliance 
              with applicable laws.
            </p>

            <h2>Children's Privacy</h2>
            <p>
              Our Services are not intended for individuals under 18 years of age. We do not 
              knowingly collect personal information from children.
            </p>

            <h2>Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any 
              changes by posting the new Privacy Policy on this page and updating the "Last 
              updated" date.
            </p>

            <h2>Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy, please contact us at:
            </p>
            <ul>
              <li>Email: privacy@mynursepal.com</li>
              <li>Address: MyNursePal Privacy Team</li>
            </ul>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
