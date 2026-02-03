'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Monitor, 
  CheckCircle2,
  Calendar,
  Clock,
  Users,
  Building2,
  Send
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';

const benefits = [
  'Personalized walkthrough of features',
  'See how it works for your use case',
  'Get your questions answered live',
  'No commitment required',
];

export default function DemoPage() {
  const [formState, setFormState] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    organization: '',
    organizationType: '',
    teamSize: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="pt-20 min-h-screen bg-gradient-to-b from-cream-50 to-white">
      <section className="section">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Left Column - Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge>Request Demo</Badge>
              <h1 className="mt-6 font-display text-display-sm md:text-display-md font-bold text-navy-900">
                See MyNursePal Pro in Action
              </h1>
              <p className="mt-6 text-lg text-navy-600">
                Schedule a personalized demo with our team. We'll show you how the 
                Pro Command Center can transform your care operations.
              </p>

              <ul className="mt-8 space-y-4">
                {benefits.map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-teal-500 flex-shrink-0" />
                    <span className="text-navy-700">{benefit}</span>
                  </li>
                ))}
              </ul>

              {/* What to Expect */}
              <div className="mt-12 p-6 bg-white rounded-2xl border border-navy-100">
                <h3 className="font-display font-semibold text-navy-900 mb-4">What to Expect</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-5 h-5 text-teal-600" />
                    </div>
                    <div>
                      <p className="font-medium text-navy-900">Schedule at Your Convenience</p>
                      <p className="text-sm text-navy-500">Pick a time that works for you and your team</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5 text-teal-600" />
                    </div>
                    <div>
                      <p className="font-medium text-navy-900">30-45 Minute Session</p>
                      <p className="text-sm text-navy-500">Focused, efficient overview of key features</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-teal-50 flex items-center justify-center flex-shrink-0">
                      <Users className="w-5 h-5 text-teal-600" />
                    </div>
                    <div>
                      <p className="font-medium text-navy-900">Bring Your Team</p>
                      <p className="text-sm text-navy-500">Invite stakeholders to join the demo</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Column - Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="bg-white rounded-3xl p-8 border border-navy-100 shadow-soft"
            >
              {submitted ? (
                <div className="text-center py-12">
                  <div className="w-20 h-20 rounded-full bg-teal-100 flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10 text-teal-600" />
                  </div>
                  <h2 className="font-display text-2xl font-bold text-navy-900 mb-4">
                    Demo Requested!
                  </h2>
                  <p className="text-navy-600 mb-8">
                    Thanks for your interest! Our team will reach out within 24 hours 
                    to schedule your personalized demo.
                  </p>
                  <Button href="/" variant="outline">
                    Return Home
                  </Button>
                </div>
              ) : (
                <>
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl bg-teal-500 flex items-center justify-center">
                      <Monitor className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h2 className="font-display font-semibold text-navy-900">Request Your Demo</h2>
                      <p className="text-sm text-navy-500">Fill out the form to get started</p>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-navy-700 mb-1.5">
                          First Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formState.firstName}
                          onChange={(e) => setFormState({ ...formState, firstName: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-navy-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-navy-700 mb-1.5">
                          Last Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={formState.lastName}
                          onChange={(e) => setFormState({ ...formState, lastName: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-navy-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-navy-700 mb-1.5">
                          Work Email *
                        </label>
                        <input
                          type="email"
                          required
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-navy-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-navy-700 mb-1.5">
                          Phone Number
                        </label>
                        <input
                          type="tel"
                          value={formState.phone}
                          onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-navy-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-navy-700 mb-1.5">
                        Organization Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formState.organization}
                        onChange={(e) => setFormState({ ...formState, organization: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-navy-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-sm"
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-navy-700 mb-1.5">
                          Organization Type *
                        </label>
                        <select
                          required
                          value={formState.organizationType}
                          onChange={(e) => setFormState({ ...formState, organizationType: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-navy-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-sm bg-white"
                        >
                          <option value="">Select type</option>
                          <option value="home-care">Home Care Agency</option>
                          <option value="hospice">Hospice</option>
                          <option value="long-term-care">Long-Term Care Facility</option>
                          <option value="hospital">Hospital/Health System</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-navy-700 mb-1.5">
                          Team Size *
                        </label>
                        <select
                          required
                          value={formState.teamSize}
                          onChange={(e) => setFormState({ ...formState, teamSize: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-navy-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-sm bg-white"
                        >
                          <option value="">Select size</option>
                          <option value="1-10">1-10 staff</option>
                          <option value="11-50">11-50 staff</option>
                          <option value="51-200">51-200 staff</option>
                          <option value="201-500">201-500 staff</option>
                          <option value="500+">500+ staff</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-navy-700 mb-1.5">
                        Anything specific you'd like to see?
                      </label>
                      <textarea
                        rows={3}
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl border border-navy-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 outline-none transition-all text-sm resize-none"
                        placeholder="Tell us about your needs..."
                      />
                    </div>

                    <Button type="submit" className="w-full justify-center" size="lg" rightIcon={<Send className="w-5 h-5" />}>
                      Request Demo
                    </Button>

                    <p className="text-xs text-center text-navy-400">
                      By submitting, you agree to our Privacy Policy and Terms of Service.
                    </p>
                  </form>
                </>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
