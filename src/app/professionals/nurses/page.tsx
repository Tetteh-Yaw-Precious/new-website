'use client';

import { motion } from 'framer-motion';
import { 
  Stethoscope, 
  ArrowRight,
  CheckCircle2,
  Clock,
  FileText,
  MapPin,
  Calendar,
  Shield,
  Heart,
  Mic,
  Star,
  Smartphone
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import SectionHeading from '@/components/ui/SectionHeading';

const painPoints = [
  {
    problem: 'Hours spent on paperwork after shifts',
    solution: 'Document in real-time with voice-to-text and smart templates',
  },
  {
    problem: 'Juggling multiple apps and systems',
    solution: 'One app for scheduling, documentation, and communication',
  },
  {
    problem: 'No offline access in rural or poor-connectivity areas',
    solution: 'Full offline mode with automatic sync when back online',
  },
  {
    problem: 'Difficulty tracking certifications and requirements',
    solution: 'Automated reminders for renewals and compliance',
  },
];

const features = [
  {
    icon: FileText,
    title: 'Quick Documentation',
    description: 'Smart forms, templates, and voice-to-text make charting fast and accurate.',
  },
  {
    icon: Calendar,
    title: 'Schedule Management',
    description: 'View shifts, accept assignments, and manage your availability in one place.',
  },
  {
    icon: MapPin,
    title: 'Visit Navigation',
    description: 'Get directions, log arrival/departure, and track your visits automatically.',
  },
  {
    icon: Shield,
    title: 'Secure Messaging',
    description: 'HIPAA-compliant communication with care teams and supervisors.',
  },
  {
    icon: Mic,
    title: 'Voice-to-Text',
    description: 'Speak your notes and let AI transcribe them accurately.',
  },
  {
    icon: Heart,
    title: 'Wellness Tools',
    description: 'Self-care reminders, shift tracking, and burnout prevention resources.',
  },
];

const testimonials = [
  {
    quote: "Finally, an app that understands what nurses actually need. I can document while I'm with my patient instead of spending my evening catching up.",
    author: 'Maria Santos, RN',
    role: 'Home Health Nurse',
  },
  {
    quote: "The offline mode is a game-changer. I work in rural areas with spotty service, and MyNursePal just works.",
    author: 'James Wilson, LPN',
    role: 'Traveling Nurse',
  },
];

export default function NursesPage() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="section bg-gradient-to-br from-coral-50 via-cream-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="blob blob-coral w-[400px] h-[400px] -top-24 -right-24 opacity-30" />
        </div>

        <div className="container-custom relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Badge variant="coral">For Nurses</Badge>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mt-6 font-display text-display-sm md:text-display-md font-bold text-navy-900"
              >
                Your Care,{' '}
                <span className="text-gradient-accent">Your Way</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-6 text-lg text-navy-600"
              >
                Whether you're a home health nurse, traveling nurse, or clinic-based 
                practitioner, MyNursePal gives you the tools to work smarter—not harder. 
                Spend less time on paperwork and more time on what matters: your patients.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mt-8 flex flex-wrap gap-4"
              >
                <Button href="/download" variant="secondary" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                  Download Free
                </Button>
                <Button href="/product/mobile-app" variant="outline" size="lg">
                  See Features
                </Button>
              </motion.div>

              {/* Quick stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="mt-10 flex gap-8"
              >
                <div>
                  <div className="text-3xl font-display font-bold text-coral-500">50%</div>
                  <div className="text-sm text-navy-500">Less documentation time</div>
                </div>
                <div>
                  <div className="text-3xl font-display font-bold text-coral-500">4.8★</div>
                  <div className="text-sm text-navy-500">App Store rating</div>
                </div>
              </motion.div>
            </div>

            {/* Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="relative"
            >
              <div className="aspect-square bg-gradient-to-br from-coral-100 to-coral-50 rounded-3xl flex items-center justify-center relative overflow-hidden">
                <div className="w-32 h-32 rounded-3xl bg-white shadow-soft-xl flex items-center justify-center relative z-10">
                  <Stethoscope className="w-16 h-16 text-coral-500" />
                </div>
                
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute top-12 right-12 bg-white rounded-xl p-3 shadow-soft"
                >
                  <Smartphone className="w-6 h-6 text-coral-500" />
                </motion.div>
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                  className="absolute bottom-16 left-12 bg-white rounded-xl p-3 shadow-soft"
                >
                  <Heart className="w-6 h-6 text-coral-500" fill="currentColor" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Problem/Solution */}
      <section className="section bg-white">
        <div className="container-custom">
          <SectionHeading
            badge="We Understand"
            title="Built by Nurses, for Nurses"
            description="We've walked in your shoes. Here's how MyNursePal solves the problems you face every day."
          />

          <div className="mt-16 space-y-6">
            {painPoints.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="grid md:grid-cols-2 gap-6 items-center p-6 rounded-2xl bg-gradient-to-r from-coral-50 to-teal-50"
              >
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-coral-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-coral-600 text-lg">✕</span>
                  </div>
                  <div>
                    <p className="text-sm text-navy-400 uppercase tracking-wider mb-1">The Problem</p>
                    <p className="text-navy-700 font-medium">{item.problem}</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-teal-100 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-5 h-5 text-teal-600" />
                  </div>
                  <div>
                    <p className="text-sm text-navy-400 uppercase tracking-wider mb-1">Our Solution</p>
                    <p className="text-navy-700 font-medium">{item.solution}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section bg-gradient-to-b from-white to-cream-50">
        <div className="container-custom">
          <SectionHeading
            badge="Features"
            title="Everything You Need"
            description="Tools designed to simplify your day and amplify your impact."
          />

          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="bg-white p-6 rounded-2xl border border-navy-100 hover:shadow-soft hover:border-coral-200 transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-coral-50 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-coral-500" />
                </div>
                <h3 className="font-display font-semibold text-navy-900 mb-2">{feature.title}</h3>
                <p className="text-sm text-navy-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section bg-cream-50">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white rounded-2xl p-8 border border-navy-100"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-coral-400" fill="currentColor" />
                  ))}
                </div>
                <blockquote className="text-navy-700 mb-6">"{testimonial.quote}"</blockquote>
                <div>
                  <p className="font-display font-semibold text-navy-900">{testimonial.author}</p>
                  <p className="text-sm text-navy-500">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-coral-500">
        <div className="container-narrow text-center">
          <h2 className="font-display text-display-sm md:text-display-md font-bold text-white mb-6">
            Ready to Work Smarter?
          </h2>
          <p className="text-lg text-coral-100 mb-8 max-w-xl mx-auto">
            Join thousands of nurses who've transformed their workflow. 
            Download MyNursePal free and start documenting smarter today.
          </p>
          <Button href="/download" size="lg" className="bg-white text-coral-600 hover:bg-coral-50" rightIcon={<ArrowRight className="w-5 h-5" />}>
            Download Free
          </Button>
        </div>
      </section>
    </main>
  );
}
