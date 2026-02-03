'use client';

import { motion } from 'framer-motion';
import { 
  Heart, 
  Users,
  Globe,
  Award,
  ArrowRight,
  Target,
  Eye,
  Sparkles
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import SectionHeading from '@/components/ui/SectionHeading';

const values = [
  {
    icon: Heart,
    title: 'Care First',
    description: 'Every decision we make is guided by one question: does this help caregivers deliver better care?',
  },
  {
    icon: Users,
    title: 'Built Together',
    description: 'We design with nurses, not just for them. Our users shape our product through continuous feedback.',
  },
  {
    icon: Sparkles,
    title: 'Simplicity Wins',
    description: 'Healthcare is complex enough. We strive to make powerful tools that are simple to use.',
  },
  {
    icon: Globe,
    title: 'Global Impact',
    description: 'Quality care coordination should be accessible everywhere, not just in wealthy healthcare systems.',
  },
];

const milestones = [
  { year: '2020', event: 'MyNursePal founded with a mission to simplify nursing workflows' },
  { year: '2021', event: 'Launched mobile app, reached 1,000 active nurses' },
  { year: '2022', event: 'Introduced Pro Command Center for care organizations' },
  { year: '2023', event: 'Expanded to 50+ countries, 10,000+ active users' },
  { year: '2024', event: 'Launched enterprise platform, secured SOC 2 certification' },
  { year: '2025', event: 'Continued global expansion, serving 500+ care organizations' },
];

const stats = [
  { value: '10,000+', label: 'Active Users' },
  { value: '50+', label: 'Countries' },
  { value: '500+', label: 'Care Organizations' },
  { value: '2M+', label: 'Patient Visits' },
];

export default function AboutPage() {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="section bg-gradient-to-b from-cream-50 to-white relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="blob blob-teal w-[500px] h-[500px] -top-48 -right-48 opacity-20" />
        </div>

        <div className="container-custom relative">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge>About Us</Badge>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-6 font-display text-display-md md:text-display-lg font-bold text-navy-900"
            >
              Empowering Caregivers,{' '}
              <span className="text-gradient-primary">Worldwide</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-lg text-navy-600"
            >
              MyNursePal was born from a simple belief: nurses and care teams deserve 
              tools that make their jobs easier, not harder. We're building technology 
              that helps caregivers focus on what matters most—their patients.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-teal-50 to-cream-50 rounded-3xl p-8 md:p-12"
            >
              <div className="w-14 h-14 rounded-2xl bg-teal-500 flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-white" />
              </div>
              <h2 className="font-display text-2xl font-bold text-navy-900 mb-4">Our Mission</h2>
              <p className="text-navy-600 leading-relaxed">
                To simplify care coordination for every nurse, care team, and healthcare 
                organization—so they can spend less time on paperwork and more time 
                delivering exceptional patient care.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-coral-50 to-cream-50 rounded-3xl p-8 md:p-12"
            >
              <div className="w-14 h-14 rounded-2xl bg-coral-500 flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-white" />
              </div>
              <h2 className="font-display text-2xl font-bold text-navy-900 mb-4">Our Vision</h2>
              <p className="text-navy-600 leading-relaxed">
                A world where every caregiver has access to intuitive, powerful tools 
                that help them coordinate care seamlessly—regardless of where they 
                work or the resources available to them.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-gradient-to-b from-white to-cream-50">
        <div className="container-custom">
          <SectionHeading
            badge="Our Values"
            title="What Drives Us"
            description="The principles that guide every decision we make."
          />

          <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 rounded-2xl bg-teal-50 flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-teal-600" />
                </div>
                <h3 className="font-display font-semibold text-navy-900 mb-2">{value.title}</h3>
                <p className="text-sm text-navy-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section bg-navy-900">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="font-display text-4xl md:text-5xl font-bold text-teal-400 mb-2">
                  {stat.value}
                </div>
                <div className="text-navy-300">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section bg-cream-50">
        <div className="container-narrow">
          <SectionHeading
            badge="Our Journey"
            title="Building for Caregivers"
            description="Key milestones in our mission to transform care coordination."
          />

          <div className="mt-16 relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-teal-200 transform md:-translate-x-0.5" />

            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className={`relative flex items-center gap-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 md:left-1/2 w-4 h-4 rounded-full bg-teal-500 transform -translate-x-1.5 md:-translate-x-2" />

                  {/* Content */}
                  <div className={`flex-1 ml-12 md:ml-0 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:pl-12'}`}>
                    <span className="text-2xl font-display font-bold text-teal-600">{milestone.year}</span>
                    <p className="text-navy-600 mt-1">{milestone.event}</p>
                  </div>
                  <div className="hidden md:block flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-white">
        <div className="container-narrow text-center">
          <Heart className="w-16 h-16 text-coral-500 mx-auto mb-6" />
          <h2 className="font-display text-display-sm md:text-display-md font-bold text-navy-900 mb-6">
            Join Us on Our Mission
          </h2>
          <p className="text-lg text-navy-600 mb-8 max-w-xl mx-auto">
            Whether you're a caregiver looking for better tools or want to join our team, 
            we'd love to connect.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button href="/company/careers" size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
              View Careers
            </Button>
            <Button href="/company/contact" variant="outline" size="lg">
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
