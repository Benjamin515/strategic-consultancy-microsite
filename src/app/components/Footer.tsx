import { Linkedin, Twitter, Youtube, Mail } from 'lucide-react';

const footerSections = [
  {
    title: 'Services',
    links: [
      { label: 'Growth Strategy', href: '#services' },
      { label: 'Organizational Design', href: '#services' },
      { label: 'Innovation & Digital', href: '#services' },
      { label: 'Performance Excellence', href: '#services' },
      { label: 'M&A Advisory', href: '#services' },
      { label: 'Rapid Turnaround', href: '#services' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '#team' },
      { label: 'Our Team', href: '#team' },
      { label: 'Case Studies', href: '#case-studies' },
      { label: 'Insights', href: '#insights' },
      { label: 'Careers', href: '#contact' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Blog', href: '#insights' },
      { label: 'Whitepapers', href: '#insights' },
      { label: 'Webinars', href: '#insights' },
      { label: 'Newsletter', href: '#insights' },
      { label: 'FAQs', href: '#contact' },
      { label: 'Support', href: '#contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Cookie Policy', href: '#' },
      { label: 'Data Protection', href: '#' },
      { label: 'Compliance', href: '#' },
    ],
  },
];

const socialLinks = [
  { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
  { icon: Youtube, href: 'https://youtube.com', label: 'YouTube' },
  { icon: Mail, href: 'mailto:contact@stratega.example', label: 'Email' },
];

export function Footer() {
  const scrollToSection = (href: string) => {
    if (href.startsWith('#')) {
      const element = document.getElementById(href.substring(1));
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        {/* Main footer content */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <div className="mb-4">
              <span className="text-2xl tracking-tight">Stratega</span>
              <span className="text-primary-foreground/60">.</span>
            </div>
            <p className="text-sm text-primary-foreground/80 mb-6 max-w-xs">
              Strategic consultancy delivering transformational outcomes for forward-thinking enterprises.
            </p>
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-primary-foreground/10 hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links columns */}
          {footerSections.map((section) => (
            <div key={section.title} className="col-span-1">
              <h4 className="mb-4 text-sm uppercase tracking-wider">
                {section.title}
              </h4>
              <ul className="space-y-3">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        if (link.href.startsWith('#')) {
                          e.preventDefault();
                          scrollToSection(link.href);
                        }
                      }}
                      className="text-sm text-primary-foreground/80 hover:text-primary-foreground transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Certifications and awards */}
        <div className="border-t border-primary-foreground/20 pt-8 mb-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center md:text-left">
            {[
              { label: 'ISO 9001 Certified', year: '2020' },
              { label: 'Best Consultancy Firm', year: '2025' },
              { label: 'Top Employer', year: '2024' },
              { label: 'Sustainable Business Award', year: '2025' },
            ].map((cert) => (
              <div key={cert.label} className="text-sm">
                <div className="text-primary-foreground/90 mb-1">{cert.label}</div>
                <div className="text-xs text-primary-foreground/60">{cert.year}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-primary-foreground/20 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-primary-foreground/60 text-center md:text-left">
            © {new Date().getFullYear()} Stratega Consultancy. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm text-primary-foreground/60">
            <a href="#" className="hover:text-primary-foreground transition-colors">
              Accessibility
            </a>
            <a href="#" className="hover:text-primary-foreground transition-colors">
              Sitemap
            </a>
            <a href="#" className="hover:text-primary-foreground transition-colors">
              Modern Slavery Statement
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
