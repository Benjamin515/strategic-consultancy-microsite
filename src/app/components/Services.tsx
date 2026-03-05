import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';
import { TrendingUp, Users, Lightbulb, BarChart3, Target, Zap } from 'lucide-react';

const services = [
  {
    icon: TrendingUp,
    title: 'Growth Strategy',
    description: 'Data-driven market expansion and revenue optimization strategies tailored to your unique position.',
    highlights: ['Market Analysis', 'Revenue Modeling', 'Competitive Intelligence'],
  },
  {
    icon: Users,
    title: 'Organizational Design',
    description: 'Transform your structure and culture to align with strategic objectives and maximize talent potential.',
    highlights: ['Change Management', 'Talent Strategy', 'Culture Transformation'],
  },
  {
    icon: Lightbulb,
    title: 'Innovation & Digital',
    description: 'Navigate digital transformation with roadmaps that balance innovation with operational excellence.',
    highlights: ['Digital Roadmaps', 'Tech Stack Optimization', 'Innovation Labs'],
  },
  {
    icon: BarChart3,
    title: 'Performance Excellence',
    description: 'Implement KPI frameworks and operational improvements that deliver measurable business impact.',
    highlights: ['KPI Development', 'Process Optimization', 'Performance Analytics'],
  },
  {
    icon: Target,
    title: 'M&A Advisory',
    description: 'Strategic due diligence, integration planning, and post-merger value realization support.',
    highlights: ['Due Diligence', 'Integration Strategy', 'Synergy Capture'],
  },
  {
    icon: Zap,
    title: 'Rapid Turnaround',
    description: 'Crisis management and fast-track restructuring for businesses facing critical challenges.',
    highlights: ['Crisis Response', 'Cost Reduction', 'Quick Wins'],
  },
];

export function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  return (
    <section
      id="services"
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
            <span className="text-sm">Our Expertise</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl mb-4">
            Comprehensive Strategic Services
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            From growth strategy to operational transformation, we deliver end-to-end solutions
            that create measurable value for your organization.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group"
            >
              <div className="h-full p-8 bg-card border border-border rounded-lg shadow-sm hover:shadow-lg transition-all">
                <div className="mb-6">
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-primary/10 rounded-lg group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <service.icon className="h-7 w-7" />
                  </div>
                </div>
                
                <h3 className="mb-3">{service.title}</h3>
                <p className="text-muted-foreground mb-6">{service.description}</p>
                
                <ul className="space-y-2">
                  {service.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-center text-sm text-muted-foreground">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3" />
                      {highlight}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-8 bg-primary/5 border border-primary/20 rounded-lg">
            <div className="flex-1 text-left">
              <h4 className="mb-2">Custom Solutions</h4>
              <p className="text-sm text-muted-foreground">
                Don't see what you need? We craft bespoke strategies for unique challenges.
              </p>
            </div>
            <button
              onClick={() => {
                const contact = document.getElementById('contact');
                if (contact) contact.scrollIntoView({ behavior: 'smooth' });
              }}
              className="px-6 py-3 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors whitespace-nowrap"
            >
              Discuss Your Needs
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
