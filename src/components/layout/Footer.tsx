import Link from 'next/link';
import { Heart, Linkedin, Twitter, Facebook, Instagram, Mail, MapPin } from 'lucide-react';

const footerNavigation = {
  product: {
    title: 'Product',
    links: [
      { name: 'Platform Overview', href: '/product/platform' },
      { name: 'Mobile App', href: '/product/mobile-app' },
      { name: 'Pro Command Center', href: '/product/pro-command-center' },
      { name: 'Integrations', href: '/product/integrations' },
    ],
  },
  organizations: {
    title: 'For Organizations',
    links: [
      { name: 'Solo Practitioners', href: '/organizations/solo-practitioners' },
      { name: 'Home Care Businesses', href: '/organizations/home-care' },
      { name: 'HCBS Businesses', href: '/organizations/hcbs' },
      { name: 'Long-Term Care', href: '/organizations/long-term-care' },
      { name: 'Care Organizations', href: '/organizations/care-organizations' },
      { name: 'Acute Care at Home', href: '/organizations/acute-care' },
    ],
  },
  professionals: {
    title: 'For Professionals',
    links: [
      { name: 'Nurses', href: '/professionals/nurses' },
      { name: 'CNAs', href: '/professionals/cnas' },
      { name: 'DSS', href: '/professionals/dss' },
      { name: 'Lifestyle Aides', href: '/professionals/lifestyle-aides' },
    ],
  },
  individuals: {
    title: 'For Individuals',
    links: [
      { name: 'Chronic Conditions', href: '/individuals/chronic-conditions' },
      { name: 'Wellness & Lifestyle', href: '/individuals/wellness' },
    ],
  },
  resources: {
    title: 'Resources',
    links: [
      { name: 'Blog & Insights', href: '/resources/blog' },
      { name: 'Help Center', href: '/resources/help' },
      { name: 'Community', href: '/resources/community' },
      { name: 'Platform Overview', href: '/product/platform' },
    ],
  },
  company: {
    title: 'Company',
    links: [
      { name: 'About Us', href: '/company/about' },
      { name: 'Careers', href: '/company/careers' },
      { name: 'Contact', href: '/company/contact' },
      { name: 'Pricing', href: '/pricing' },
    ],
  },
};

const legalLinks = [
  { name: 'Privacy Policy', href: '/legal/privacy' },
  { name: 'Terms of Service', href: '/legal/terms' },
  { name: 'Data & Security', href: '/legal/security' },
  { name: 'Cookie Policy', href: '/legal/cookies' },
];

const socialLinks = [
  { name: 'LinkedIn', href: 'https://linkedin.com/company/mynursepal', icon: Linkedin },
  { name: 'Twitter', href: 'https://twitter.com/mynursepal', icon: Twitter },
  { name: 'Facebook', href: 'https://facebook.com/mynursepal', icon: Facebook },
  { name: 'Instagram', href: 'https://instagram.com/mynursepal', icon: Instagram },
];

export default function Footer() {
  return (
    <footer className="bg-navy-950 text-white">
      {/* Main Footer */}
      <div className="container-custom pt-16 pb-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-8 gap-8 lg:gap-8">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-400 to-teal-500 flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" fill="currentColor" />
              </div>
              <span className="font-display font-bold text-xl">
                MyNurse<span className="text-teal-400">Pal</span>
              </span>
            </Link>
            <p className="text-navy-300 text-sm leading-relaxed mb-6 max-w-xs">
              Empowering nurses, care teams, and care organizations with the tools they need to deliver exceptional care.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <a 
                href="mailto:hello@mynursepal.com" 
                className="flex items-center gap-2 text-sm text-navy-300 hover:text-teal-400 transition-colors"
              >
                <Mail className="w-4 h-4" />
                hello@mynursepal.com
              </a>
              <div className="flex items-start gap-2 text-sm text-navy-300">
                <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                <span>Global Platform<br />Serving Healthcare Worldwide</span>
              </div>
            </div>
          </div>

          {/* Navigation Columns */}
          {Object.entries(footerNavigation).map(([key, section]) => (
            <div key={key}>
              <h3 className="font-display font-semibold text-sm mb-4">{section.title}</h3>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-navy-300 hover:text-teal-400 transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-navy-800">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            {/* Legal Links */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              {legalLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-xs text-navy-400 hover:text-teal-400 transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-navy-800 flex items-center justify-center hover:bg-teal-600 transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-6 pt-6 border-t border-navy-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <p className="text-xs text-navy-400">
              © {new Date().getFullYear()} MyNursePal. All rights reserved.
            </p>
            <p className="text-xs text-navy-500">
              Made with <Heart className="w-3 h-3 inline text-coral-500" fill="currentColor" /> for caregivers everywhere
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
