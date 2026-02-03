'use client';

import { motion } from 'framer-motion';
import { 
  User, 
  ArrowRight,
  CheckCircle2,
  Moon,
  Calendar,
  Bell,
  TrendingUp,
  Dumbbell,
  Shield,
  Smartphone,
  Activity,
  Apple,
  Droplets,
  Target,
  Sparkles
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import SectionHeading from '@/components/ui/SectionHeading';

const trackingCategories = [
  {
    title: 'Sleep Quality',
    description: 'Track sleep duration, quality, and patterns to optimize your rest.',
    icon: Moon,
  },
  {
    title: 'Activity & Exercise',
    description: 'Log workouts, steps, and daily movement to stay active.',
    icon: Dumbbell,
  },
  {
    title: 'Nutrition & Hydration',
    description: 'Monitor meals, water intake, and nutritional habits.',
    icon: Apple,
  },
  {
    title: 'Daily Wellness',
    description: 'Track energy levels, mood, and overall well-being.',
    icon: Sparkles,
  },
];

const features = [
  {
    icon: TrendingUp,
    title: 'Health Insights',
    description: 'See trends in your sleep, activity, and wellness over time.',
  },
  {
    icon: Target,
    title: 'Personal Goals',
    description: 'Set and track custom health goals that matter to you.',
  },
  {
    icon: Bell,
    title: 'Daily Reminders',
    description: 'Gentle nudges to drink water, move, sleep, or take breaks.',
  },
  {
    icon: Activity,
    title: 'Activity Tracking',
    description: 'Log workouts, walks, and daily movement effortlessly.',
  },
  {
    icon: Moon,
    title: 'Sleep Logging',
    description: 'Track sleep schedules and quality for better rest.',
  },
  {
    icon: Droplets,
    title: 'Hydration Tracking',
    description: 'Stay on top of your water intake throughout the day.',
  },
];

const benefits = [
  'Track sleep, activity, and nutrition in one app',
  'Set personalized health and wellness goals',
  'Visualize your progress with simple charts',
  'Get daily reminders to stay on track',
  'No complex medical features—just wellness',
  'Private and secure—your data, your control',
  'Sync with your daily routine easily',
  'Build healthy habits that stick',
];

export default function WellnessPage() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="section bg-gradient-to-br from-teal-50 via-cream-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="blob blob-teal w-[400px] h-[400px] -top-24 -right-24 opacity-30" />
          <div className="blob blob-coral w-[300px] h-[300px] bottom-0 left-0 opacity-20" />
        </div>

        <div className="container-custom relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Badge variant="coral">Wellness & Lifestyle</Badge>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mt-6 font-display text-display-sm md:text-display-md font-bold text-navy-900"
              >
                Your Daily{' '}
                <span className="text-gradient-primary">Wellness Companion</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-6 text-lg text-navy-600"
              >
                You don't need a chronic condition to care about your health. 
                MyNursePal helps you track sleep, activity, hydration, and daily wellness—so 
                you can build healthy habits and feel your best every day.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mt-8 flex flex-wrap gap-4"
              >
                <Button href="/download" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                  Download Free
                </Button>
                <Button href="/product/mobile-app" variant="outline" size="lg">
                  Explore Features
                </Button>
              </motion.div>

              {/* Trust indicators */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="mt-10 flex flex-wrap gap-6"
              >
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-teal-500" />
                  <span className="text-sm text-navy-600">Private & Secure</span>
                </div>
                <div className="flex items-center gap-2">
                  <Smartphone className="w-5 h-5 text-teal-500" />
                  <span className="text-sm text-navy-600">iOS & Android</span>
                </div>
                <div className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-teal-500" />
                  <span className="text-sm text-navy-600">100% Free</span>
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
              <div className="aspect-square bg-gradient-to-br from-coral-100 to-coral-50 rounded-3xl flex items-center justify-center relative">
                <div className="w-32 h-32 rounded-3xl bg-white shadow-soft-xl flex items-center justify-center">
                  <User className="w-16 h-16 text-coral-500" />
                </div>
                
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute top-12 right-12 bg-white rounded-xl p-3 shadow-soft"
                >
                  <Moon className="w-6 h-6 text-teal-500" />
                </motion.div>
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, delay: 1 }}
                  className="absolute bottom-16 left-12 bg-white rounded-xl p-3 shadow-soft"
                >
                  <Dumbbell className="w-6 h-6 text-coral-500" />
                </motion.div>
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }}
                  className="absolute top-1/2 right-8 bg-white rounded-xl p-3 shadow-soft"
                >
                  <Droplets className="w-6 h-6 text-teal-600" />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What You Can Track */}
      <section className="section bg-white">
        <div className="container-custom">
          <SectionHeading
            badge="Track Everything"
            title="Simple Health Tracking"
            description="No complicated medical jargon—just the basics to help you live healthier."
          />

          <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {trackingCategories.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="text-center p-6 rounded-2xl bg-gradient-to-br from-cream-50 to-white border border-navy-100 hover:border-coral-200 transition-colors"
              >
                <div className="w-14 h-14 rounded-2xl bg-coral-50 flex items-center justify-center mx-auto mb-4">
                  <item.icon className="w-7 h-7 text-coral-500" />
                </div>
                <h3 className="font-display text-lg font-bold text-navy-900 mb-2">{item.title}</h3>
                <p className="text-sm text-navy-600">{item.description}</p>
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
            title="Built for Everyday Wellness"
            description="Simple tools to help you build and maintain healthy habits."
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

      {/* Benefits List */}
      <section className="section bg-cream-50">
        <div className="container-narrow">
          <div className="bg-white rounded-3xl p-8 md:p-12 border border-navy-100">
            <h2 className="font-display text-2xl font-bold text-navy-900 text-center mb-8">
              Why MyNursePal for Wellness?
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={benefit}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-coral-500 flex-shrink-0" />
                  <span className="text-navy-700">{benefit}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-coral-500">
        <div className="container-narrow text-center">
          <h2 className="font-display text-display-sm md:text-display-md font-bold text-white mb-6">
            Start Your Wellness Journey
          </h2>
          <p className="text-lg text-coral-100 mb-8 max-w-xl mx-auto">
            Download MyNursePal free and start building healthier habits today.
          </p>
          <Button href="/download" variant="outline" size="lg" className="bg-white text-coral-600 border-white hover:bg-coral-50" rightIcon={<ArrowRight className="w-5 h-5" />}>
            Download Free
          </Button>
        </div>
      </section>
    </main>
  );
}
