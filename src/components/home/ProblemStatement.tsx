'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { AlertTriangle, Clock, Users, FileX, TrendingDown, Globe } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';

const problems = [
  {
    icon: FileX,
    title: 'Fragmented Documentation',
    description: 'Critical patient information scattered across multiple systems, leading to gaps in care continuity.',
  },
  {
    icon: Clock,
    title: 'Time-Consuming Admin',
    description: 'Nurses spend up to 40% of their time on administrative tasks instead of patient care.',
  },
  {
    icon: Users,
    title: 'Poor Team Coordination',
    description: 'Care teams struggle to communicate effectively, causing delays and duplicated efforts.',
  },
  {
    icon: TrendingDown,
    title: 'Limited Visibility',
    description: 'Organizations lack real-time insights into operations, staffing, and patient outcomes.',
  },
  {
    icon: AlertTriangle,
    title: 'Compliance Risks',
    description: 'Manual processes increase the risk of documentation errors and regulatory non-compliance.',
  },
  {
    icon: Globe,
    title: 'Scaling Challenges',
    description: 'Growing care organizations struggle to maintain quality as they expand operations.',
  },
];

export default function ProblemStatement() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="section bg-gradient-to-b from-cream-50 to-white" ref={ref}>
      <div className="container-custom">
        <SectionHeading
          badge="The Challenge"
          title="Care Coordination is Broken"
          description="Healthcare teams worldwide face the same obstacles. Disconnected tools, overwhelming paperwork, and lack of visibility create barriers to delivering the quality care patients deserve."
        />

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {problems.map((problem, index) => (
            <motion.div
              key={problem.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative bg-white rounded-2xl p-6 border border-navy-100 hover:border-coral-200 hover:shadow-soft transition-all duration-300"
            >
              {/* Decorative corner accent */}
              <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-coral-50 to-transparent rounded-tr-2xl rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-coral-50 flex items-center justify-center mb-4 group-hover:bg-coral-100 transition-colors">
                  <problem.icon className="w-6 h-6 text-coral-500" />
                </div>
                <h3 className="font-display font-semibold text-lg text-navy-900 mb-2">
                  {problem.title}
                </h3>
                <p className="text-sm text-navy-600 leading-relaxed">
                  {problem.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-16 bg-gradient-to-r from-navy-900 to-navy-950 rounded-3xl p-8 md:p-12"
        >
          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            <div className="text-center">
              <div className="font-display text-4xl md:text-5xl font-bold text-coral-400 mb-2">40%</div>
              <p className="text-navy-300 text-sm">of nursing time spent on documentation</p>
            </div>
            <div className="text-center">
              <div className="font-display text-4xl md:text-5xl font-bold text-teal-400 mb-2">70%</div>
              <p className="text-navy-300 text-sm">of care errors due to miscommunication</p>
            </div>
            <div className="text-center">
              <div className="font-display text-4xl md:text-5xl font-bold text-white mb-2">$12B</div>
              <p className="text-navy-300 text-sm">lost annually to care coordination failures</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
