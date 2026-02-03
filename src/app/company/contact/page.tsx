'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  MessageCircle,
  MapPin,
  Phone,
  Send,
  CheckCircle2,
  Clock,
  Building2
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';

const contactOptions = [
  {
    icon: MessageCircle,
    title: 'Sales Inquiries',
    description: 'Interested in MyNursePal for your organization? Let\'s talk.',
    action: 'sales@mynursepal.com',
    type: 'email',
  },
  {
    icon: Mail,
    title: 'General Support',
    description: 'Have a question or need help? Our team is here for you.',
    action: 'support@mynursepal.com',
    type: 'email',
  },
  {
    icon: Building2,
    title: 'Partnerships',
    description: 'Explore integration or partnership opportunities.',
    action: 'partners@mynursepal.com',
    type: 'email',
  },
];

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    organization: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would submit to an API
    setSubmitted(true);
  };

  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="section bg-gradient-to-b from-cream-50 to-white">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge>Contact</Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-6 font-display text-display-md md:text-display-lg font-bold text-navy-900"
            >
              Let's Connect
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-lg text-navy-600"
            >
              Have a question, want a demo, or just want to say hello? 
              We'd love to hear from you.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Contact Options */}
      <section className="section-sm bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {contactOptions.map((option, index) => (
              <motion.a
                key={option.title}
                href={`mailto:${option.action}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.1 }}
                className="group p-6 rounded-2xl bg-gradient-to-br from-cream-50 to-white border border-navy-100 hover:border-teal-200 hover:shadow-soft transition-all text-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-teal-50 flex items-center justify-center mx-auto mb-4 group-hover:bg-teal-100 transition-colors">
                  <option.icon className="w-7 h-7 text-teal-600" />
                </div>
                <h3 className="font-display font-semibold text-navy-900 mb-2">{option.title}</h3>
                <p className="text-sm text-navy-500 mb-4">{option.description}</p>
                <span className="text-teal-600 font-medium text-sm">{option.action}</span>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="section bg-gradient-to-b from-white to-cream-50">
        <div className="container-narrow">
          <div className="bg-white rounded-3xl p-8 md:p-12 border border-navy-100 shadow-soft">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-20 h-20 rounded-full bg-teal-100 flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="w-10 h-10 text-teal-600" />
                </div>
                <h2 className="font-display text-2xl font-bold text-navy-900 mb-4">
                  Message Sent!
                </h2>
                <p className="text-navy-600 mb-8">
                  Thanks for reaching out. We'll get back to you within 24 hours.
                </p>
                <Button onClick={() => setSubmitted(false)} variant="outline">
                  Send Another Message
                </Button>
              </motion.div>
            ) : (
              <>
                <div className="text-center mb-10">
                  <h2 className="font-display text-2xl font-bold text-navy-900 mb-2">
                    Send Us a Message
                  </h2>
                  <p className="text-navy-500">
                    Fill out the form below and we'll get back to you shortly.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-navy-700 mb-2">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-navy-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all"
                        placeholder="Jane Smith"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-navy-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all"
                        placeholder="jane@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-navy-700 mb-2">
                        Organization
                      </label>
                      <input
                        type="text"
                        value={formState.organization}
                        onChange={(e) => setFormState({ ...formState, organization: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-navy-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all"
                        placeholder="Your organization name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-navy-700 mb-2">
                        Subject *
                      </label>
                      <select
                        required
                        value={formState.subject}
                        onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-navy-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all bg-white"
                      >
                        <option value="">Select a topic</option>
                        <option value="demo">Request a Demo</option>
                        <option value="sales">Sales Inquiry</option>
                        <option value="support">Support Question</option>
                        <option value="partnership">Partnership</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-navy-700 mb-2">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-navy-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all resize-none"
                      placeholder="Tell us how we can help..."
                    />
                  </div>

                  <div className="flex items-center justify-between pt-4">
                    <p className="text-sm text-navy-400 flex items-center gap-2">
                      <Clock className="w-4 h-4" />
                      We respond within 24 hours
                    </p>
                    <Button type="submit" size="lg" rightIcon={<Send className="w-5 h-5" />}>
                      Send Message
                    </Button>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="section bg-cream-50">
        <div className="container-narrow">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-8 border border-navy-100">
              <MapPin className="w-8 h-8 text-teal-600 mb-4" />
              <h3 className="font-display font-semibold text-navy-900 mb-2">Location</h3>
              <p className="text-navy-600">
                MyNursePal operates globally with team members around the world. 
                We're a remote-first company serving healthcare organizations in 50+ countries.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 border border-navy-100">
              <Clock className="w-8 h-8 text-teal-600 mb-4" />
              <h3 className="font-display font-semibold text-navy-900 mb-2">Response Time</h3>
              <p className="text-navy-600">
                We aim to respond to all inquiries within 24 hours during business days. 
                For urgent support issues, our help center is available 24/7.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
