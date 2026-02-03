'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronDown, 
  Menu, 
  X, 
  Heart,
  Building2,
  Home,
  Users,
  Hospital,
  Stethoscope,
  UserCheck,
  HandHeart,
  User,
  HeartPulse,
  Layers,
  Smartphone,
  Monitor,
  Plug,
} from 'lucide-react';

const navigation = {
  product: {
    label: 'Product',
    description: 'Explore our platform and features',
    items: [
      { 
        name: 'Platform Overview', 
        href: '/product/platform', 
        icon: Layers,
        description: 'See how MyNursePal works' 
      },
      { 
        name: 'Mobile App', 
        href: '/product/mobile-app', 
        icon: Smartphone,
        description: 'For nurses and caregivers on the go' 
      },
      { 
        name: 'Pro Command Center', 
        href: '/product/pro-command-center', 
        icon: Monitor,
        description: 'Web dashboard for organizations' 
      },
      { 
        name: 'Integrations', 
        href: '/product/integrations', 
        icon: Plug,
        description: 'Connect with your existing tools' 
      },
    ],
  },
  organizations: {
    label: 'For Organizations',
    description: 'MyNursePal Pro platform for care businesses',
    items: [
      { 
        name: 'Solo Practitioners', 
        href: '/organizations/solo-practitioners', 
        icon: User,
        description: 'Independent nurses and care providers' 
      },
      { 
        name: 'Home Care Businesses', 
        href: '/organizations/home-care', 
        icon: Home,
        description: 'Home health agencies and providers' 
      },
      { 
        name: 'HCBS Businesses', 
        href: '/organizations/hcbs', 
        icon: HandHeart,
        description: 'Home & community-based services' 
      },
      { 
        name: 'Long-Term Care Facilities', 
        href: '/organizations/long-term-care', 
        icon: Building2,
        description: 'Nursing homes and assisted living' 
      },
      { 
        name: 'Care Organizations', 
        href: '/organizations/care-organizations', 
        icon: Users,
        description: 'Multi-site and enterprise operations' 
      },
      { 
        name: 'Acute Care at Home', 
        href: '/organizations/acute-care', 
        icon: Hospital,
        description: 'Hospital-at-home programs' 
      },
    ],
  },
  professionals: {
    label: 'For Professionals',
    description: 'MyNursePal Mobile App for caregivers',
    items: [
      { 
        name: 'Nurses', 
        href: '/professionals/nurses', 
        icon: Stethoscope,
        description: 'RNs, LPNs, and nurse practitioners' 
      },
      { 
        name: 'CNAs', 
        href: '/professionals/cnas', 
        icon: UserCheck,
        description: 'Certified Nursing Assistants' 
      },
      { 
        name: 'DSS', 
        href: '/professionals/dss', 
        icon: HandHeart,
        description: 'Direct Support Specialists' 
      },
      { 
        name: 'Lifestyle Aides', 
        href: '/professionals/lifestyle-aides', 
        icon: HeartPulse,
        description: 'Personal care and lifestyle support' 
      },
    ],
  },
  individuals: {
    label: 'For Individuals',
    description: 'Personal health & care tracking',
    items: [
      { 
        name: 'Chronic Conditions', 
        href: '/individuals/chronic-conditions', 
        icon: HeartPulse,
        description: 'Managing ongoing health conditions' 
      },
      { 
        name: 'Wellness & Lifestyle', 
        href: '/individuals/wellness', 
        icon: User,
        description: 'Track sleep, activity & daily health' 
      },
    ],
  },
};

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/80 backdrop-blur-xl shadow-soft'
          : 'bg-transparent'
      }`}
    >
      <nav className="container-custom">
        <div className="flex items-center justify-between h-18 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500 to-teal-600 flex items-center justify-center shadow-glow-teal/50 group-hover:shadow-glow-teal transition-shadow duration-300">
              <Heart className="w-5 h-5 text-white" fill="currentColor" />
            </div>
            <span className="font-display font-bold text-xl text-navy-900">
              MyNurse<span className="text-teal-600">Pal</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-0.5 xl:gap-1">
            {/* Product */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('product')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="nav-link flex items-center gap-1 px-4 py-2 rounded-lg hover:bg-teal-50/50">
                {navigation.product.label}
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === 'product' ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {activeDropdown === 'product' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 pt-2"
                  >
                    <div className="bg-white rounded-2xl shadow-soft-lg border border-navy-100/50 p-2 min-w-[300px]">
                      <div className="px-3 py-2 mb-1">
                        <p className="text-xs font-semibold text-navy-600 uppercase tracking-wider">Features</p>
                        <p className="text-xs text-navy-400">{navigation.product.description}</p>
                      </div>
                      {navigation.product.items.map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          className="flex items-start gap-3 p-3 rounded-xl hover:bg-teal-50 transition-colors group"
                        >
                          <div className="w-10 h-10 rounded-lg bg-teal-100 flex items-center justify-center flex-shrink-0 group-hover:bg-teal-200 transition-colors">
                            <item.icon className="w-5 h-5 text-teal-600" />
                          </div>
                          <div>
                            <div className="font-medium text-navy-900 text-sm">{item.name}</div>
                            <div className="text-xs text-navy-500 mt-0.5">{item.description}</div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* For Organizations */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('organizations')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="nav-link flex items-center gap-1 px-4 py-2 rounded-lg hover:bg-teal-50/50">
                {navigation.organizations.label}
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === 'organizations' ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {activeDropdown === 'organizations' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 pt-2"
                  >
                    <div className="bg-white rounded-2xl shadow-soft-lg border border-navy-100/50 p-2 min-w-[320px]">
                      <div className="px-3 py-2 mb-1">
                        <p className="text-xs font-semibold text-teal-600 uppercase tracking-wider">MyNursePal Pro</p>
                        <p className="text-xs text-navy-400">{navigation.organizations.description}</p>
                      </div>
                      {navigation.organizations.items.map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          className="flex items-start gap-3 p-3 rounded-xl hover:bg-teal-50 transition-colors group"
                        >
                          <div className="w-10 h-10 rounded-lg bg-teal-100 flex items-center justify-center flex-shrink-0 group-hover:bg-teal-200 transition-colors">
                            <item.icon className="w-5 h-5 text-teal-600" />
                          </div>
                          <div>
                            <div className="font-medium text-navy-900 text-sm">{item.name}</div>
                            <div className="text-xs text-navy-500 mt-0.5">{item.description}</div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* For Professionals */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('professionals')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="nav-link flex items-center gap-1 px-4 py-2 rounded-lg hover:bg-teal-50/50">
                {navigation.professionals.label}
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === 'professionals' ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {activeDropdown === 'professionals' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 pt-2"
                  >
                    <div className="bg-white rounded-2xl shadow-soft-lg border border-navy-100/50 p-2 min-w-[300px]">
                      <div className="px-3 py-2 mb-1">
                        <p className="text-xs font-semibold text-coral-500 uppercase tracking-wider">MyNursePal App</p>
                        <p className="text-xs text-navy-400">{navigation.professionals.description}</p>
                      </div>
                      {navigation.professionals.items.map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          className="flex items-start gap-3 p-3 rounded-xl hover:bg-coral-50 transition-colors group"
                        >
                          <div className="w-10 h-10 rounded-lg bg-coral-100 flex items-center justify-center flex-shrink-0 group-hover:bg-coral-200 transition-colors">
                            <item.icon className="w-5 h-5 text-coral-500" />
                          </div>
                          <div>
                            <div className="font-medium text-navy-900 text-sm">{item.name}</div>
                            <div className="text-xs text-navy-500 mt-0.5">{item.description}</div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* For Individuals */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('individuals')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button className="nav-link flex items-center gap-1 px-4 py-2 rounded-lg hover:bg-teal-50/50">
                {navigation.individuals.label}
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${activeDropdown === 'individuals' ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {activeDropdown === 'individuals' && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-full left-0 pt-2"
                  >
                    <div className="bg-white rounded-2xl shadow-soft-lg border border-navy-100/50 p-2 min-w-[300px]">
                      <div className="px-3 py-2 mb-1">
                        <p className="text-xs font-semibold text-teal-600 uppercase tracking-wider">Personal Health</p>
                        <p className="text-xs text-navy-400">{navigation.individuals.description}</p>
                      </div>
                      {navigation.individuals.items.map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          className="flex items-start gap-3 p-3 rounded-xl hover:bg-teal-50 transition-colors group"
                        >
                          <div className="w-10 h-10 rounded-lg bg-teal-100 flex items-center justify-center flex-shrink-0 group-hover:bg-teal-200 transition-colors">
                            <item.icon className="w-5 h-5 text-teal-600" />
                          </div>
                          <div>
                            <div className="font-medium text-navy-900 text-sm">{item.name}</div>
                            <div className="text-xs text-navy-500 mt-0.5">{item.description}</div>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Pricing */}
            <Link href="/pricing" className="nav-link px-4 py-2 rounded-lg hover:bg-teal-50/50">
              Pricing
            </Link>
          </div>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3 pl-4 xl:pl-6 border-l border-navy-200/60 ml-1 xl:ml-2">
            <Link href="/download" className="btn btn-outline btn-sm">
              Download App
            </Link>
            <Link href="/demo" className="btn btn-primary btn-sm">
              Request Demo
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-lg hover:bg-navy-100/50 transition-colors"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6 text-navy-900" />
            ) : (
              <Menu className="w-6 h-6 text-navy-900" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-navy-100 max-h-[80vh] overflow-y-auto"
          >
            <div className="container-custom py-6 space-y-4">
              {/* Product */}
              <div>
                <button
                  onClick={() => setMobileExpanded(mobileExpanded === 'product' ? null : 'product')}
                  className="flex items-center justify-between w-full py-2 text-left"
                >
                  <span className="font-display font-semibold text-navy-900">{navigation.product.label}</span>
                  <ChevronDown className={`w-5 h-5 text-navy-400 transition-transform ${mobileExpanded === 'product' ? 'rotate-180' : ''}`} />
                </button>
                {mobileExpanded === 'product' && (
                  <div className="pl-4 space-y-1 mt-2">
                    <p className="text-xs text-navy-500 font-semibold uppercase tracking-wider mb-2">Features</p>
                    {navigation.product.items.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="flex items-center gap-3 p-2 rounded-lg hover:bg-teal-50"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <item.icon className="w-5 h-5 text-teal-600" />
                        <span className="text-navy-700">{item.name}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* For Organizations */}
              <div>
                <button
                  onClick={() => setMobileExpanded(mobileExpanded === 'organizations' ? null : 'organizations')}
                  className="flex items-center justify-between w-full py-2 text-left"
                >
                  <span className="font-display font-semibold text-navy-900">{navigation.organizations.label}</span>
                  <ChevronDown className={`w-5 h-5 text-navy-400 transition-transform ${mobileExpanded === 'organizations' ? 'rotate-180' : ''}`} />
                </button>
                {mobileExpanded === 'organizations' && (
                  <div className="pl-4 space-y-1 mt-2">
                    <p className="text-xs text-teal-600 font-semibold uppercase tracking-wider mb-2">MyNursePal Pro</p>
                    {navigation.organizations.items.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="flex items-center gap-3 p-2 rounded-lg hover:bg-teal-50"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <item.icon className="w-5 h-5 text-teal-600" />
                        <span className="text-navy-700">{item.name}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* For Professionals */}
              <div>
                <button
                  onClick={() => setMobileExpanded(mobileExpanded === 'professionals' ? null : 'professionals')}
                  className="flex items-center justify-between w-full py-2 text-left"
                >
                  <span className="font-display font-semibold text-navy-900">{navigation.professionals.label}</span>
                  <ChevronDown className={`w-5 h-5 text-navy-400 transition-transform ${mobileExpanded === 'professionals' ? 'rotate-180' : ''}`} />
                </button>
                {mobileExpanded === 'professionals' && (
                  <div className="pl-4 space-y-1 mt-2">
                    <p className="text-xs text-coral-500 font-semibold uppercase tracking-wider mb-2">MyNursePal App</p>
                    {navigation.professionals.items.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="flex items-center gap-3 p-2 rounded-lg hover:bg-coral-50"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <item.icon className="w-5 h-5 text-coral-500" />
                        <span className="text-navy-700">{item.name}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* For Individuals */}
              <div>
                <button
                  onClick={() => setMobileExpanded(mobileExpanded === 'individuals' ? null : 'individuals')}
                  className="flex items-center justify-between w-full py-2 text-left"
                >
                  <span className="font-display font-semibold text-navy-900">{navigation.individuals.label}</span>
                  <ChevronDown className={`w-5 h-5 text-navy-400 transition-transform ${mobileExpanded === 'individuals' ? 'rotate-180' : ''}`} />
                </button>
                {mobileExpanded === 'individuals' && (
                  <div className="pl-4 space-y-1 mt-2">
                    <p className="text-xs text-teal-600 font-semibold uppercase tracking-wider mb-2">Personal Health</p>
                    {navigation.individuals.items.map((item) => (
                      <Link
                        key={item.name}
                        href={item.href}
                        className="flex items-center gap-3 p-2 rounded-lg hover:bg-teal-50"
                        onClick={() => setMobileMenuOpen(false)}
                      >
                        <item.icon className="w-5 h-5 text-teal-600" />
                        <span className="text-navy-700">{item.name}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Pricing */}
              <Link
                href="/pricing"
                className="block py-2 font-display font-semibold text-navy-900"
                onClick={() => setMobileMenuOpen(false)}
              >
                Pricing
              </Link>

              {/* Mobile CTAs */}
              <div className="flex flex-col gap-3 pt-4 border-t border-navy-100">
                <Link href="/download" className="btn btn-outline w-full justify-center" onClick={() => setMobileMenuOpen(false)}>
                  Download App
                </Link>
                <Link href="/demo" className="btn btn-primary w-full justify-center" onClick={() => setMobileMenuOpen(false)}>
                  Request Demo
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
