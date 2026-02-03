'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Download, Sparkles } from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gradient Orbs */}
        <div className="blob blob-teal w-[600px] h-[600px] -top-48 -right-48" />
        <div className="blob blob-coral w-[400px] h-[400px] top-1/3 -left-48" />
        <div className="blob blob-teal w-[300px] h-[300px] bottom-24 right-1/4 opacity-20" />
        
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230f1623' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="container-custom relative">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Badge variant="teal" className="gap-2">
              <Sparkles className="w-3 h-3" />
              The Complete Care Coordination Platform
            </Badge>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-6 font-display text-display-md md:text-display-lg lg:text-display-xl font-bold text-navy-900 text-balance"
          >
            Empowering{' '}
            <span className="text-gradient-primary">Nurses</span> &{' '}
            <span className="text-gradient-accent">Care Teams</span>{' '}
            Worldwide
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-lg md:text-xl text-navy-600 max-w-2xl mx-auto leading-relaxed"
          >
            From individual practitioners to large care organizations, MyNursePal 
            provides the tools you need to coordinate care, streamline workflows, 
            and deliver exceptional patient outcomes.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button href="/demo" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
              Request Demo
            </Button>
            <Button href="/download" variant="outline" size="lg" leftIcon={<Download className="w-5 h-5" />}>
              Download App
            </Button>
          </motion.div>

          {/* Product Cards */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-16 grid md:grid-cols-2 gap-6 max-w-3xl mx-auto"
          >
            {/* Pro Command Center Card */}
            <div className="group relative bg-gradient-to-br from-navy-900 to-navy-950 rounded-3xl p-6 text-left overflow-hidden hover:shadow-soft-xl transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-teal-500/10 rounded-full blur-2xl" />
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-teal-500/20 flex items-center justify-center mb-4 group-hover:bg-teal-500/30 transition-colors">
                  <svg className="w-6 h-6 text-teal-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="font-display font-bold text-xl text-white mb-2">
                  MyNursePal Pro
                </h3>
                <p className="text-navy-300 text-sm mb-4">
                  Command center for care organizations. Manage teams, track operations, and gain insights at scale.
                </p>
                <Button 
                  href="/demo" 
                  variant="ghost" 
                  size="sm" 
                  className="text-teal-400 hover:text-white hover:bg-teal-500/20 p-0"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Request Demo
                </Button>
              </div>
            </div>

            {/* Mobile App Card */}
            <div className="group relative bg-gradient-to-br from-white to-cream-100 rounded-3xl p-6 text-left border border-navy-100 hover:shadow-soft-xl transition-all duration-300">
              <div className="absolute top-0 right-0 w-32 h-32 bg-coral-500/10 rounded-full blur-2xl" />
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-coral-500/10 flex items-center justify-center mb-4 group-hover:bg-coral-500/20 transition-colors">
                  <svg className="w-6 h-6 text-coral-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="font-display font-bold text-xl text-navy-900 mb-2">
                  MyNursePal App
                </h3>
                <p className="text-navy-600 text-sm mb-4">
                  Your daily companion for care coordination. Manage patients, document care, and stay connected.
                </p>
                <Button 
                  href="/download" 
                  variant="ghost" 
                  size="sm" 
                  className="text-coral-500 hover:text-coral-600 hover:bg-coral-50 p-0"
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  Download Free
                </Button>
              </div>
            </div>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-16 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-sm text-navy-500"
          >
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-teal-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>HIPAA Compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-teal-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>10,000+ Active Users</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-teal-500" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>24/7 Support</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
