'use client';

import { motion } from 'framer-motion';
import { 
  Smartphone, 
  ArrowRight,
  CheckCircle2,
  FileText,
  Bell,
  MapPin,
  Clock,
  Camera,
  Mic,
  WifiOff,
  Calendar,
  MessageCircle,
  Heart
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import SectionHeading from '@/components/ui/SectionHeading';

const features = [
  {
    icon: FileText,
    title: 'Quick Documentation',
    description: 'Document patient visits in minutes with smart forms, templates, and auto-fill suggestions.',
  },
  {
    icon: Mic,
    title: 'Voice-to-Text',
    description: 'Speak your notes and let AI transcribe them accurately. Perfect for hands-free documentation.',
  },
  {
    icon: MapPin,
    title: 'GPS Visit Verification',
    description: 'Automatic location tracking confirms visit times and locations for compliance.',
  },
  {
    icon: WifiOff,
    title: 'Offline Mode',
    description: 'Full functionality without internet. All data syncs automatically when you\'re back online.',
  },
  {
    icon: Calendar,
    title: 'Smart Scheduling',
    description: 'View your schedule, accept shifts, and manage your time with intelligent routing suggestions.',
  },
  {
    icon: MessageCircle,
    title: 'Secure Messaging',
    description: 'HIPAA-compliant messaging with care teams, supervisors, and patient families.',
  },
  {
    icon: Bell,
    title: 'Real-Time Alerts',
    description: 'Get notified about schedule changes, patient updates, and important reminders.',
  },
  {
    icon: Camera,
    title: 'Photo & Wound Documentation',
    description: 'Capture and annotate photos for wound care tracking and visual documentation.',
  },
];

const appHighlights = [
  'Native iOS & Android apps',
  'Optimized for one-handed use',
  'Works on any smartphone',
  'Regular feature updates',
  'Free for individual nurses',
];

export default function MobileAppPage() {
  return (
    <main className="pt-20">
      {/* Hero Section */}
      <section className="section bg-gradient-to-br from-coral-50 via-cream-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="blob blob-coral w-[400px] h-[400px] -top-24 -right-24 opacity-30" />
          <div className="blob blob-teal w-[300px] h-[300px] bottom-0 left-0 opacity-20" />
        </div>

        <div className="container-custom relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Content */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Badge variant="coral">Mobile App</Badge>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mt-6 font-display text-display-sm md:text-display-md font-bold text-navy-900"
              >
                Your Daily Companion for{' '}
                <span className="text-gradient-accent">Exceptional Care</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-6 text-lg text-navy-600"
              >
                The MyNursePal mobile app puts everything you need at your fingertips. 
                Document care, manage your schedule, and stay connected—all designed for 
                the realities of nursing on the go.
              </motion.p>

              <motion.ul
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mt-8 space-y-3"
              >
                {appHighlights.map((highlight) => (
                  <li key={highlight} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-coral-500 flex-shrink-0" />
                    <span className="text-navy-700">{highlight}</span>
                  </li>
                ))}
              </motion.ul>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="mt-10 flex flex-wrap gap-4"
              >
                <Button href="/download" variant="secondary" size="lg">
                  Download for iOS
                </Button>
                <Button href="/download" variant="outline" size="lg">
                  Download for Android
                </Button>
              </motion.div>
            </div>

            {/* Phone Mockup */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="relative"
            >
              <div className="relative mx-auto w-64 md:w-80">
                {/* Phone frame */}
                <div className="relative bg-navy-900 rounded-[3rem] p-3 shadow-soft-xl">
                  {/* Screen */}
                  <div className="bg-gradient-to-br from-coral-50 to-white rounded-[2.25rem] aspect-[9/19] overflow-hidden">
                    {/* Status bar */}
                    <div className="h-8 bg-coral-500 flex items-center justify-center">
                      <span className="text-xs text-white font-medium">MyNursePal</span>
                    </div>
                    
                    {/* App content simulation */}
                    <div className="p-4 space-y-4">
                      {/* Header */}
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs text-navy-400">Good morning</p>
                          <p className="font-display font-semibold text-navy-900">Sarah</p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-coral-100 flex items-center justify-center">
                          <Heart className="w-5 h-5 text-coral-500" />
                        </div>
                      </div>

                      {/* Stats */}
                      <div className="grid grid-cols-2 gap-2">
                        <div className="bg-white rounded-xl p-3 border border-navy-100">
                          <p className="text-xs text-navy-400">Today's Visits</p>
                          <p className="text-xl font-display font-bold text-coral-500">6</p>
                        </div>
                        <div className="bg-white rounded-xl p-3 border border-navy-100">
                          <p className="text-xs text-navy-400">Completed</p>
                          <p className="text-xl font-display font-bold text-teal-500">4</p>
                        </div>
                      </div>

                      {/* Next visit card */}
                      <div className="bg-coral-500 rounded-xl p-4 text-white">
                        <p className="text-xs opacity-80">Next Visit</p>
                        <p className="font-semibold">Martha Johnson</p>
                        <p className="text-xs opacity-80 mt-1">2:30 PM • 15 min away</p>
                      </div>

                      {/* Quick actions */}
                      <div className="grid grid-cols-4 gap-2">
                        {[FileText, Calendar, MessageCircle, Bell].map((Icon, i) => (
                          <div key={i} className="bg-white rounded-xl p-3 border border-navy-100 flex items-center justify-center">
                            <Icon className="w-5 h-5 text-navy-400" />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating elements */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -left-12 top-1/4 bg-white rounded-2xl p-3 shadow-soft-lg border border-navy-100"
                >
                  <WifiOff className="w-6 h-6 text-teal-500" />
                  <span className="text-xs text-navy-600 block mt-1">Offline Ready</span>
                </motion.div>

                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                  className="absolute -right-8 bottom-1/3 bg-white rounded-2xl p-3 shadow-soft-lg border border-navy-100"
                >
                  <Mic className="w-6 h-6 text-coral-500" />
                  <span className="text-xs text-navy-600 block mt-1">Voice Notes</span>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="section bg-white">
        <div className="container-custom">
          <SectionHeading
            badge="Features"
            title="Everything You Need, Nothing You Don't"
            description="Designed by nurses, for nurses. Every feature solves a real problem you face every day."
          />

          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group p-6 rounded-2xl border border-navy-100 hover:border-coral-200 hover:shadow-soft transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-coral-50 flex items-center justify-center mb-4 group-hover:bg-coral-100 transition-colors">
                  <feature.icon className="w-6 h-6 text-coral-500" />
                </div>
                <h3 className="font-display font-semibold text-navy-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-navy-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="section bg-gradient-to-b from-white to-cream-50">
        <div className="container-narrow">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-coral-500 rounded-3xl p-8 md:p-12 text-center text-white relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-coral-400/30 rounded-full blur-3xl" />
            <div className="relative">
              <p className="text-xl md:text-2xl font-display leading-relaxed mb-6">
                "I used to spend 2 hours after every shift on paperwork. With MyNursePal, 
                I document as I go and I'm done when I leave. It's given me my evenings back."
              </p>
              <div className="flex items-center justify-center gap-3">
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center text-lg font-display font-bold">
                  JD
                </div>
                <div className="text-left">
                  <p className="font-display font-semibold">Jennifer Davis, RN</p>
                  <p className="text-coral-100 text-sm">Home Health Nurse, 8 years experience</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Download CTA */}
      <section className="section bg-cream-50">
        <div className="container-narrow text-center">
          <Smartphone className="w-16 h-16 text-coral-500 mx-auto mb-6" />
          <h2 className="font-display text-display-sm md:text-display-md font-bold text-navy-900 mb-6">
            Download MyNursePal Today
          </h2>
          <p className="text-lg text-navy-600 mb-8 max-w-xl mx-auto">
            Join thousands of nurses who've transformed their daily workflow. 
            Free to download, easy to use, powerful to grow with.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/download" variant="secondary" size="lg">
              Download for iOS
            </Button>
            <Button href="/download" variant="outline" size="lg">
              Download for Android
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
