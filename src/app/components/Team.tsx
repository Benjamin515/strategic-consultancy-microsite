import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Download, Linkedin, Mail } from 'lucide-react';
import { Button } from './ui/button';

const teamMembers = [
  {
    name: 'Sarah Chen',
    role: 'Managing Partner',
    specialization: 'Growth Strategy & Digital Transformation',
    bio: 'Former McKinsey principal with 15+ years driving transformation for Fortune 500 companies. Led $2B+ in value creation initiatives.',
    imageUrl: 'https://images.unsplash.com/photo-1758691737587-7630b4d31d16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3Jwb3JhdGUlMjB0ZWFtJTIwbGVhZGVyJTIwd29tYW58ZW58MXx8fHwxNzcwOTc3NzAxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    linkedin: 'https://linkedin.com',
    email: 'sarah.chen@stratega.example',
  },
  {
    name: 'Michael Rodriguez',
    role: 'Senior Partner',
    specialization: 'M&A Integration & Organizational Design',
    bio: 'Ex-Bain partner specializing in post-merger integration. Successfully integrated 40+ acquisitions across multiple sectors.',
    imageUrl: 'https://images.unsplash.com/photo-1578758837674-93ed0ab5fbab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleGVjdXRpdmUlMjBidXNpbmVzcyUyMG1hbnxlbnwxfHx8fDE3NzA5Nzc3MDF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    linkedin: 'https://linkedin.com',
    email: 'michael.rodriguez@stratega.example',
  },
  {
    name: 'Dr. Emily Watson',
    role: 'Partner, Innovation',
    specialization: 'Technology Strategy & Innovation',
    bio: 'PhD in Computer Science, former Google strategist. Expert in AI/ML implementation and innovation lab design.',
    imageUrl: 'https://images.unsplash.com/photo-1612116144183-d1ba477239f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBjb25zdWx0YW50JTIwd29tYW58ZW58MXx8fHwxNzcwOTc3NzAyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    linkedin: 'https://linkedin.com',
    email: 'emily.watson@stratega.example',
  },
  {
    name: 'James Park',
    role: 'Partner, Performance',
    specialization: 'Operational Excellence & Turnaround',
    bio: '20 years in operational leadership roles. Delivered over $500M in cost savings and efficiency gains.',
    imageUrl: 'https://images.unsplash.com/photo-1629507313712-f21468afdf2e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MDk0NDY0Nnww&ixlib=rb-4.1.0&q=80&w=1080',
    linkedin: 'https://linkedin.com',
    email: 'james.park@stratega.example',
  },
];

export function Team() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const downloadResume = (name: string) => {
    // Generate a simple PDF-like experience (in production, this would generate actual PDFs)
    const content = `
${name} - Professional Profile

This is a placeholder for a downloadable PDF resume.
In a production environment, this would generate a professionally
formatted PDF with detailed credentials, experience, and accomplishments.

For now, this demonstrates the download functionality.
    `.trim();

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${name.replace(/\s+/g, '_')}_Resume.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="team"
      ref={sectionRef}
      className="py-24 md:py-32 bg-accent/30"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-4">
            <span className="text-sm">Leadership</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl mb-4">
            Meet Our Partners
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            World-class expertise from leaders who have been in your shoes.
            Our partners bring decades of combined experience from top-tier firms and Fortune 500 companies.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {teamMembers.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-card border border-border rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all">
                <div className="flex flex-col sm:flex-row gap-6 p-6 md:p-8">
                  {/* Image */}
                  <div className="flex-shrink-0">
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="relative w-32 h-32 rounded-lg overflow-hidden"
                    >
                      <img
                        src={member.imageUrl}
                        alt={member.name}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h3 className="mb-1">{member.name}</h3>
                    <div className="text-sm text-primary mb-2">{member.role}</div>
                    <div className="text-sm mb-4 text-muted-foreground">
                      {member.specialization}
                    </div>
                    <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                      {member.bio}
                    </p>

                    {/* Actions */}
                    <div className="flex flex-wrap gap-3">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => downloadResume(member.name)}
                        className="text-sm"
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Download CV
                      </Button>
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center px-3 py-2 border border-border rounded-md text-sm hover:bg-accent transition-colors"
                      >
                        <Linkedin className="h-4 w-4 mr-2" />
                        LinkedIn
                      </a>
                      <a
                        href={`mailto:${member.email}`}
                        className="inline-flex items-center px-3 py-2 border border-border rounded-md text-sm hover:bg-accent transition-colors"
                      >
                        <Mail className="h-4 w-4 mr-2" />
                        Email
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Team stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 p-8 bg-card border border-border rounded-lg"
        >
          {[
            { value: '250+', label: 'Years Combined Experience' },
            { value: '12', label: 'Industry Specializations' },
            { value: '95%', label: 'Client Retention Rate' },
            { value: '8', label: 'Languages Spoken' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl text-primary mb-2">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
