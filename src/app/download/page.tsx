'use client';

import { motion } from 'framer-motion';
import { 
  Smartphone, 
  CheckCircle2,
  Apple,
  Star,
  Download,
  Shield,
  Zap,
  WifiOff
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';

const features = [
  { icon: WifiOff, text: 'Works offline' },
  { icon: Shield, text: 'HIPAA compliant' },
  { icon: Zap, text: 'Lightning fast' },
];

const appFeatures = [
  'Patient documentation',
  'Schedule management',
  'Secure messaging',
  'Voice-to-text notes',
  'GPS visit verification',
  'Push notifications',
  'Photo documentation',
  'Care plan access',
];

export default function DownloadPage() {
  return (
    <main className="pt-20 min-h-screen bg-gradient-to-br from-coral-50 via-cream-50 to-white">
      <section className="section">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Info */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge variant="coral">Download</Badge>
              <h1 className="mt-6 font-display text-display-sm md:text-display-md font-bold text-navy-900">
                Get MyNursePal on Your Phone
              </h1>
              <p className="mt-6 text-lg text-navy-600">
                Download the free MyNursePal app and transform how you document care. 
                Available for iOS and Android.
              </p>

              {/* Quick features */}
              <div className="mt-8 flex flex-wrap gap-4">
                {features.map((feature) => (
                  <div key={feature.text} className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-navy-100">
                    <feature.icon className="w-4 h-4 text-coral-500" />
                    <span className="text-sm text-navy-700">{feature.text}</span>
                  </div>
                ))}
              </div>

              {/* Download Buttons */}
              <div className="mt-10 flex flex-col sm:flex-row gap-4">
                <a
                  href="#"
                  className="flex items-center gap-3 bg-navy-900 text-white px-6 py-4 rounded-xl hover:bg-navy-800 transition-colors"
                >
                  <Apple className="w-8 h-8" />
                  <div className="text-left">
                    <p className="text-xs text-navy-300">Download on the</p>
                    <p className="font-semibold">App Store</p>
                  </div>
                </a>
                <a
                  href="#"
                  className="flex items-center gap-3 bg-navy-900 text-white px-6 py-4 rounded-xl hover:bg-navy-800 transition-colors"
                >
                  <svg className="w-8 h-8" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 010 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"/>
                  </svg>
                  <div className="text-left">
                    <p className="text-xs text-navy-300">Get it on</p>
                    <p className="font-semibold">Google Play</p>
                  </div>
                </a>
              </div>

              {/* Rating */}
              <div className="mt-8 flex items-center gap-4">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-coral-400" fill="currentColor" />
                  ))}
                </div>
                <span className="text-navy-600">4.8 rating • 10,000+ downloads</span>
              </div>
            </motion.div>

            {/* Right Column - Phone Mockup */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative flex justify-center"
            >
              <div className="relative">
                {/* Phone frame */}
                <div className="relative w-64 md:w-72 bg-navy-900 rounded-[3rem] p-3 shadow-soft-xl">
                  {/* Screen */}
                  <div className="bg-gradient-to-br from-coral-50 to-white rounded-[2.25rem] aspect-[9/19] overflow-hidden">
                    {/* Notch */}
                    <div className="h-8 bg-coral-500 flex items-center justify-center">
                      <span className="text-xs text-white font-medium">MyNursePal</span>
                    </div>
                    
                    {/* App content */}
                    <div className="p-4">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <p className="text-xs text-navy-400">Good morning</p>
                          <p className="font-display font-semibold text-navy-900">Sarah</p>
                        </div>
                        <div className="w-10 h-10 rounded-full bg-coral-100" />
                      </div>

                      <div className="bg-coral-500 rounded-xl p-4 text-white mb-4">
                        <p className="text-xs opacity-80">Next Visit</p>
                        <p className="font-semibold">Martha Johnson</p>
                        <p className="text-xs opacity-80 mt-1">2:30 PM • 15 min away</p>
                      </div>

                      <div className="grid grid-cols-2 gap-2 mb-4">
                        <div className="bg-white rounded-xl p-3 border border-navy-100">
                          <p className="text-xs text-navy-400">Today</p>
                          <p className="text-xl font-bold text-coral-500">6</p>
                          <p className="text-xs text-navy-400">visits</p>
                        </div>
                        <div className="bg-white rounded-xl p-3 border border-navy-100">
                          <p className="text-xs text-navy-400">Done</p>
                          <p className="text-xl font-bold text-teal-500">4</p>
                          <p className="text-xs text-navy-400">completed</p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        {['Documentation', 'Schedule', 'Messages'].map((item, i) => (
                          <div key={item} className="flex items-center gap-3 p-3 bg-white rounded-xl border border-navy-100">
                            <div className="w-8 h-8 rounded-lg bg-coral-50" />
                            <span className="text-sm text-navy-700">{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Floating badge */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -right-4 top-1/4 bg-white rounded-xl p-3 shadow-soft border border-navy-100"
                >
                  <Download className="w-6 h-6 text-coral-500" />
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Features List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-20"
          >
            <div className="bg-white rounded-3xl p-8 md:p-12 border border-navy-100">
              <h2 className="font-display text-2xl font-bold text-navy-900 text-center mb-8">
                Everything You Need, Right in Your Pocket
              </h2>
              <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
                {appFeatures.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-teal-500 flex-shrink-0" />
                    <span className="text-navy-700">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
