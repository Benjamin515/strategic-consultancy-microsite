import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { ArrowRight, Clock, TrendingUp } from 'lucide-react';

const insights = [
  {
    id: '1',
    title: 'The Future of Strategic Planning in an AI-First World',
    excerpt: 'How artificial intelligence is reshaping strategy development and what it means for consultants and executives.',
    category: 'Digital Transformation',
    readTime: '8 min read',
    date: 'February 10, 2026',
    trending: true,
  },
  {
    id: '2',
    title: '5 Critical Mistakes in Post-Merger Integration',
    excerpt: 'Learn from common pitfalls that derail M&A value creation and how to avoid them in your next integration.',
    category: 'M&A',
    readTime: '6 min read',
    date: 'February 5, 2026',
    trending: true,
  },
  {
    id: '3',
    title: 'Building Sustainable Supply Chains That Actually Work',
    excerpt: 'A practical framework for balancing environmental goals with operational efficiency and cost control.',
    category: 'Operations',
    readTime: '10 min read',
    date: 'January 28, 2026',
    trending: false,
  },
  {
    id: '4',
    title: 'The ROI of Culture: Measuring Intangible Assets',
    excerpt: 'New methodologies for quantifying organizational culture and its impact on financial performance.',
    category: 'Organization',
    readTime: '7 min read',
    date: 'January 22, 2026',
    trending: false,
  },
  {
    id: '5',
    title: 'Market Entry Strategies for Emerging Markets in 2026',
    excerpt: 'Navigating regulatory complexity, cultural nuances, and competitive dynamics in high-growth regions.',
    category: 'Growth Strategy',
    readTime: '12 min read',
    date: 'January 15, 2026',
    trending: true,
  },
  {
    id: '6',
    title: 'Crisis Management Playbook: Lessons from Recent Turnarounds',
    excerpt: 'Real-world tactics for stabilizing distressed businesses and returning to profitability fast.',
    category: 'Turnaround',
    readTime: '9 min read',
    date: 'January 8, 2026',
    trending: false,
  },
];

export function Insights() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const handleInsightClick = (insightId: string) => {
    // In production, this would navigate to the full article
    console.log(`Navigate to insight: ${insightId}`);
  };

  return (
    <section
      id="insights"
      ref={sectionRef}
      className="py-24 md:py-32 bg-background"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-4">
            <span className="text-sm">Thought Leadership</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl mb-4">
            Insights & Perspectives
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Stay ahead with our latest thinking on strategy, transformation, and business leadership.
            Practical insights from real engagements.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {insights.map((insight, index) => (
            <motion.article
              key={insight.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              onClick={() => handleInsightClick(insight.id)}
              className="group cursor-pointer"
            >
              <div className="h-full p-8 bg-card border border-border rounded-lg shadow-sm hover:shadow-xl transition-all">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs">
                    {insight.category}
                  </span>
                  {insight.trending && (
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <TrendingUp className="h-3 w-3" />
                      <span>Trending</span>
                    </div>
                  )}
                </div>

                {/* Title */}
                <h3 className="mb-3 group-hover:text-primary transition-colors">
                  {insight.title}
                </h3>

                {/* Excerpt */}
                <p className="text-sm text-muted-foreground mb-6 leading-relaxed">
                  {insight.excerpt}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      <span>{insight.readTime}</span>
                    </div>
                    <span>{insight.date}</span>
                  </div>
                  <ArrowRight className="h-5 w-5 text-primary group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Newsletter CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 p-8 md:p-12 bg-primary/5 border border-primary/20 rounded-lg text-center"
        >
          <h3 className="mb-3">Subscribe to Strategic Insights</h3>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Get our latest articles, case studies, and industry perspectives delivered monthly.
            Join 12,000+ executives staying ahead of the curve.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              // Handle newsletter subscription
              const formData = new FormData(e.currentTarget);
              const email = formData.get('newsletter-email');
              console.log('Newsletter subscription:', email);
              alert('Thank you for subscribing! (This is a demo)');
            }}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              name="newsletter-email"
              placeholder="your.email@company.com"
              required
              className="flex-1 px-4 py-3 bg-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring"
              aria-label="Email address for newsletter"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
          <p className="text-xs text-muted-foreground mt-3">
            No spam. Unsubscribe anytime. Read our{' '}
            <a href="#" className="underline hover:text-foreground">
              privacy policy
            </a>
            .
          </p>
        </motion.div>
      </div>
    </section>
  );
}
