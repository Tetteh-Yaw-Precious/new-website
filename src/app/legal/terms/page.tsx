'use client';

import { motion } from 'framer-motion';
import Badge from '@/components/ui/Badge';

export default function TermsPage() {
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
              Terms of Service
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
            <h2>Agreement to Terms</h2>
            <p>
              By accessing or using MyNursePal's mobile application, web platform, and related 
              services (collectively, the "Services"), you agree to be bound by these Terms of 
              Service ("Terms"). If you disagree with any part of these terms, you may not 
              access the Services.
            </p>

            <h2>Description of Services</h2>
            <p>
              MyNursePal provides a care coordination platform designed for nurses, care teams, 
              and healthcare organizations. Our Services include:
            </p>
            <ul>
              <li>Mobile applications for iOS and Android</li>
              <li>Web-based command center and dashboards</li>
              <li>Patient documentation and care planning tools</li>
              <li>Secure messaging and communication features</li>
              <li>Scheduling and workforce management tools</li>
              <li>Reporting and analytics capabilities</li>
            </ul>

            <h2>Account Registration</h2>
            <p>
              To use certain features of our Services, you must register for an account. You agree to:
            </p>
            <ul>
              <li>Provide accurate, current, and complete information</li>
              <li>Maintain and promptly update your account information</li>
              <li>Maintain the security of your account credentials</li>
              <li>Accept responsibility for all activities under your account</li>
              <li>Notify us immediately of any unauthorized use</li>
            </ul>

            <h2>Professional Use</h2>
            <p>
              Our Services are intended for use by healthcare professionals and organizations. 
              By using our Services, you represent and warrant that:
            </p>
            <ul>
              <li>You are a licensed healthcare professional or authorized representative of a healthcare organization</li>
              <li>You will use the Services in compliance with all applicable laws and regulations</li>
              <li>You will maintain appropriate professional standards in your use of the platform</li>
              <li>You have the authority to enter patient information into the system</li>
            </ul>

            <h2>Acceptable Use</h2>
            <p>You agree not to:</p>
            <ul>
              <li>Use the Services for any unlawful purpose</li>
              <li>Violate any applicable healthcare regulations (including HIPAA)</li>
              <li>Share your account credentials with unauthorized users</li>
              <li>Attempt to access another user's account</li>
              <li>Interfere with or disrupt the Services</li>
              <li>Transmit viruses, malware, or other harmful code</li>
              <li>Reverse engineer or attempt to extract source code</li>
              <li>Use automated systems to access the Services without permission</li>
            </ul>

            <h2>Intellectual Property</h2>
            <p>
              The Services and their original content, features, and functionality are owned by 
              MyNursePal and are protected by international copyright, trademark, patent, trade 
              secret, and other intellectual property laws.
            </p>
            <p>
              You retain ownership of any content you create using our Services. By using our 
              Services, you grant us a limited license to use, store, and process your content 
              solely to provide and improve the Services.
            </p>

            <h2>Subscription and Payments</h2>
            <p>
              Some features of our Services require a paid subscription. By subscribing, you agree to:
            </p>
            <ul>
              <li>Pay all fees associated with your subscription plan</li>
              <li>Provide accurate billing information</li>
              <li>Authorize us to charge your payment method</li>
            </ul>
            <p>
              Subscriptions automatically renew unless cancelled before the renewal date. Refunds 
              are provided in accordance with our refund policy.
            </p>

            <h2>Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, MyNursePal shall not be liable for any 
              indirect, incidental, special, consequential, or punitive damages, including but 
              not limited to loss of profits, data, or use.
            </p>
            <p>
              Our Services are tools to assist healthcare professionals. Clinical decisions 
              remain the responsibility of licensed healthcare providers. We do not provide 
              medical advice or make treatment recommendations.
            </p>

            <h2>Disclaimer of Warranties</h2>
            <p>
              The Services are provided "as is" and "as available" without warranties of any 
              kind, either express or implied, including but not limited to implied warranties 
              of merchantability, fitness for a particular purpose, and non-infringement.
            </p>

            <h2>Indemnification</h2>
            <p>
              You agree to indemnify, defend, and hold harmless MyNursePal and its officers, 
              directors, employees, and agents from any claims, liabilities, damages, losses, 
              and expenses arising from your use of the Services or violation of these Terms.
            </p>

            <h2>Termination</h2>
            <p>
              We may terminate or suspend your account and access to the Services immediately, 
              without prior notice, for conduct that we believe violates these Terms or is 
              harmful to other users, us, or third parties.
            </p>

            <h2>Changes to Terms</h2>
            <p>
              We reserve the right to modify these Terms at any time. We will provide notice of 
              significant changes by email or through the Services. Your continued use after 
              changes become effective constitutes acceptance of the new Terms.
            </p>

            <h2>Governing Law</h2>
            <p>
              These Terms shall be governed by and construed in accordance with the laws of 
              the State of Delaware, without regard to its conflict of law provisions.
            </p>

            <h2>Contact Us</h2>
            <p>
              If you have questions about these Terms, please contact us at:
            </p>
            <ul>
              <li>Email: legal@mynursepal.com</li>
              <li>Address: MyNursePal Legal Team</li>
            </ul>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
