'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { 
  User, 
  Users, 
  Building2, 
  Heart,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import Button from '@/components/ui/Button';
import SectionHeading from '@/components/ui/SectionHeading';

const audiences = [
  {
    id: 'nurses',
    icon: User,
    label: 'Nurses',
    title: 'Individual Nurses & Clinicians',
    description: 'Whether you\'re a traveling nurse, home health aide, or clinic-based practitioner, MyNursePal helps you manage your daily workflow with ease.',
    benefits: [
      'Quick patient documentation on mobile',
      'Secure messaging with care teams',
      'Medication tracking and reminders',
      'Shift scheduling and management',
      'Professional development resources',
    ],
    cta: { label: 'Download the App', href: '/download' },
    color: 'teal',
  },
  {
    id: 'care-teams',
    icon: Users,
    label: 'Care Teams',
    title: 'Home Care & Long-Term Care Providers',
    description: 'Coordinate care across your team with shared patient records, real-time updates, and streamlined handoffs that ensure continuity of care.',
    benefits: [
      'Shared patient care plans',
      'Real-time team communication',
      'Visit verification and tracking',
      'Automated scheduling',
      'Family portal for updates',
    ],
    cta: { label: 'See Team Features', href: '/solutions/care-teams' },
    color: 'coral',
  },
  {
    id: 'organizations',
    icon: Building2,
    label: 'Care Organizations',
    title: 'Enterprise & Multi-Site Operations',
    description: 'Scale your care operations with powerful oversight tools, analytics dashboards, and compliance management built for growing organizations.',
    benefits: [
      'Centralized command center',
      'Real-time operational dashboards',
      'Compliance and audit tools',
      'Staff performance analytics',
      'Multi-location management',
    ],
    cta: { label: 'Request a Demo', href: '/demo' },
    color: 'navy',
  },
];

export default function WhoWeServe() {
  const [activeAudience, setActiveAudience] = useState(audiences[0]);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="section bg-white" ref={ref}>
      <div className="container-custom">
        <SectionHeading
          badge="Who We Serve"
          title="Built for Every Level of Care"
          description="From individual practitioners to enterprise organizations, MyNursePal scales with your needs."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12"
        >
          {/* Audience Selector Tabs */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {audiences.map((audience) => (
              <button
                key={audience.id}
                onClick={() => setActiveAudience(audience)}
                className={`flex items-center gap-2 px-6 py-3 rounded-full font-display font-medium text-sm transition-all duration-300 ${
                  activeAudience.id === audience.id
                    ? 'bg-teal-600 text-white shadow-glow-teal'
                    : 'bg-navy-50 text-navy-600 hover:bg-navy-100'
                }`}
              >
                <audience.icon className="w-4 h-4" />
                {audience.label}
              </button>
            ))}
          </div>

          {/* Content Panel */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeAudience.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid lg:grid-cols-2 gap-12 items-center"
            >
              {/* Text Content */}
              <div>
                <div className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium mb-4 ${
                  activeAudience.color === 'teal' ? 'bg-teal-100 text-teal-700' :
                  activeAudience.color === 'coral' ? 'bg-coral-100 text-coral-700' :
                  'bg-navy-100 text-navy-700'
                }`}>
                  <activeAudience.icon className="w-3 h-3" />
                  {activeAudience.label}
                </div>
                
                <h3 className="font-display text-display-sm font-bold text-navy-900 mb-4">
                  {activeAudience.title}
                </h3>
                
                <p className="text-navy-600 leading-relaxed mb-8">
                  {activeAudience.description}
                </p>

                <ul className="space-y-4 mb-8">
                  {activeAudience.benefits.map((benefit, index) => (
                    <motion.li
                      key={benefit}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3"
                    >
                      <CheckCircle2 className={`w-5 h-5 mt-0.5 flex-shrink-0 ${
                        activeAudience.color === 'teal' ? 'text-teal-500' :
                        activeAudience.color === 'coral' ? 'text-coral-500' :
                        'text-navy-500'
                      }`} />
                      <span className="text-navy-700">{benefit}</span>
                    </motion.li>
                  ))}
                </ul>

                <Button
                  href={activeAudience.cta.href}
                  variant={activeAudience.color === 'coral' ? 'secondary' : 'primary'}
                  rightIcon={<ArrowRight className="w-4 h-4" />}
                >
                  {activeAudience.cta.label}
                </Button>
              </div>

              {/* Visual/Illustration */}
              <div className="relative">
                <div className={`aspect-square rounded-3xl overflow-hidden ${
                  activeAudience.color === 'teal' ? 'bg-gradient-to-br from-teal-50 to-teal-100' :
                  activeAudience.color === 'coral' ? 'bg-gradient-to-br from-coral-50 to-coral-100' :
                  'bg-gradient-to-br from-navy-50 to-navy-100'
                }`}>
                  {/* Decorative Elements */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className={`w-48 h-48 rounded-full ${
                      activeAudience.color === 'teal' ? 'bg-teal-200/50' :
                      activeAudience.color === 'coral' ? 'bg-coral-200/50' :
                      'bg-navy-200/50'
                    } animate-pulse-soft`} />
                  </div>
                  
                  {/* Icon Display */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className={`w-32 h-32 rounded-3xl flex items-center justify-center ${
                      activeAudience.color === 'teal' ? 'bg-white shadow-glow-teal' :
                      activeAudience.color === 'coral' ? 'bg-white shadow-glow-coral' :
                      'bg-white shadow-soft-lg'
                    }`}>
                      <activeAudience.icon className={`w-16 h-16 ${
                        activeAudience.color === 'teal' ? 'text-teal-500' :
                        activeAudience.color === 'coral' ? 'text-coral-500' :
                        'text-navy-500'
                      }`} />
                    </div>
                  </div>

                  {/* Floating Elements */}
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute top-12 right-12 w-16 h-16 bg-white rounded-2xl shadow-soft flex items-center justify-center"
                  >
                    <Heart className={`w-8 h-8 ${
                      activeAudience.color === 'teal' ? 'text-teal-400' :
                      activeAudience.color === 'coral' ? 'text-coral-400' :
                      'text-navy-400'
                    }`} fill="currentColor" />
                  </motion.div>

                  <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                    className="absolute bottom-16 left-12 w-12 h-12 bg-white rounded-xl shadow-soft flex items-center justify-center"
                  >
                    <CheckCircle2 className="w-6 h-6 text-teal-500" />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
