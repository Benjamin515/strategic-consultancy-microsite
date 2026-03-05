import { motion, AnimatePresence } from 'motion/react';
import { X, TrendingUp, Calendar, Building2, ExternalLink } from 'lucide-react';
import { Button } from './ui/button';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from './ui/breadcrumb';

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  industry: string;
  tags: string[];
  description: string;
  challenge: string;
  solution: string;
  results: string[];
  metrics: {
    label: string;
    value: string;
  }[];
  timeline: string;
  imageUrl: string;
}

interface CaseStudyModalProps {
  caseStudy: CaseStudy | null;
  onClose: () => void;
}

export function CaseStudyModal({ caseStudy, onClose }: CaseStudyModalProps) {
  if (!caseStudy) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-background/80 backdrop-blur-sm"
        />

        {/* Modal */}
        <motion.div
          layoutId={`case-${caseStudy.id}`}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          className="relative w-full max-w-4xl max-h-[90vh] bg-card rounded-lg shadow-2xl overflow-hidden"
        >
          {/* Header with breadcrumb */}
          <div className="sticky top-0 z-10 bg-card border-b border-border p-4 md:p-6">
            <div className="flex items-start justify-between mb-4">
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink
                      onClick={(e) => {
                        e.preventDefault();
                        onClose();
                      }}
                      className="cursor-pointer"
                    >
                      Case Studies
                    </BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>{caseStudy.industry}</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
              <button
                onClick={onClose}
                className="p-2 hover:bg-accent rounded-md transition-colors"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <h2 className="text-2xl md:text-3xl mb-2">{caseStudy.title}</h2>
            <div className="flex flex-wrap gap-2">
              {caseStudy.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Scrollable content */}
          <div className="overflow-y-auto max-h-[calc(90vh-120px)] p-4 md:p-6">
            {/* Hero image */}
            <motion.img
              layoutId={`case-image-${caseStudy.id}`}
              src={caseStudy.imageUrl}
              alt={caseStudy.title}
              className="w-full h-64 md:h-80 object-cover rounded-lg mb-8"
            />

            {/* Meta info */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 p-6 bg-accent/30 rounded-lg">
              <div className="flex items-start space-x-3">
                <Building2 className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <div className="text-sm text-muted-foreground">Client</div>
                  <div>{caseStudy.client}</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <TrendingUp className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <div className="text-sm text-muted-foreground">Industry</div>
                  <div>{caseStudy.industry}</div>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
                <div>
                  <div className="text-sm text-muted-foreground">Timeline</div>
                  <div>{caseStudy.timeline}</div>
                </div>
              </div>
            </div>

            {/* Challenge */}
            <div className="mb-8">
              <h3 className="mb-4">The Challenge</h3>
              <p className="text-muted-foreground leading-relaxed max-w-none">
                {caseStudy.challenge}
              </p>
            </div>

            {/* Solution */}
            <div className="mb-8">
              <h3 className="mb-4">Our Approach</h3>
              <p className="text-muted-foreground leading-relaxed max-w-none">
                {caseStudy.solution}
              </p>
            </div>

            {/* Results */}
            <div className="mb-8">
              <h3 className="mb-4">Key Results</h3>
              <ul className="space-y-3">
                {caseStudy.results.map((result, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-start space-x-3"
                  >
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0" />
                    <span className="text-muted-foreground">{result}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8 p-6 bg-primary/5 rounded-lg">
              {caseStudy.metrics.map((metric, index) => (
                <motion.div
                  key={metric.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-2xl md:text-3xl text-primary mb-1">
                    {metric.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{metric.label}</div>
                </motion.div>
              ))}
            </div>

            {/* CTA */}
            <div className="border-t border-border pt-8">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 p-6 bg-accent/30 rounded-lg">
                <div>
                  <h4 className="mb-1">Ready for similar results?</h4>
                  <p className="text-sm text-muted-foreground">
                    Let's discuss how we can help your organization.
                  </p>
                </div>
                <Button
                  onClick={() => {
                    onClose();
                    setTimeout(() => {
                      const contact = document.getElementById('contact');
                      if (contact) contact.scrollIntoView({ behavior: 'smooth' });
                    }, 300);
                  }}
                  className="whitespace-nowrap"
                >
                  Start a Conversation
                  <ExternalLink className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
