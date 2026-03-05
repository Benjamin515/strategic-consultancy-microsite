import { useState, useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { Search } from 'lucide-react';
import { CaseStudyModal, CaseStudy } from './CaseStudyModal';

const caseStudiesData: CaseStudy[] = [
  {
    id: '1',
    title: 'Global Expansion Strategy for Tech Unicorn',
    client: 'TechFlow Inc.',
    industry: 'Technology',
    tags: ['Growth Strategy', 'Market Entry', 'Digital'],
    description: 'Developed comprehensive market entry strategy for expansion into APAC region.',
    challenge: 'TechFlow Inc., a rapidly growing SaaS platform, needed to expand into the Asia-Pacific region but lacked local market knowledge, faced complex regulatory environments, and had limited resources to dedicate to the expansion. The company had experienced strong growth in North America and Europe but was struggling to replicate this success in APAC markets.',
    solution: 'We conducted deep-dive market research across 12 APAC countries, developed a phased entry strategy prioritizing markets by opportunity and ease of entry, established local partnerships with key technology distributors, and created a dedicated APAC leadership team. Our approach included regulatory navigation support, localized go-to-market strategies, and a custom tech stack to handle multi-currency and compliance requirements.',
    results: [
      'Successfully launched in 5 APAC markets within 18 months',
      'Achieved $45M in new ARR from APAC region in first year',
      'Established strategic partnerships with 3 major local technology providers',
      'Built scalable operational infrastructure supporting future expansion',
      'Reduced customer acquisition cost by 32% through localized strategies',
    ],
    metrics: [
      { label: 'Revenue Growth', value: '156%' },
      { label: 'New Markets', value: '5' },
      { label: 'ARR Added', value: '$45M' },
      { label: 'CAC Reduction', value: '32%' },
    ],
    timeline: '18 months',
    imageUrl: 'https://images.unsplash.com/photo-1760611656007-f767a8082758?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBidXNpbmVzcyUyMHRlYW0lMjBtZWV0aW5nfGVufDF8fHx8MTc3MDk3NzYxMHww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '2',
    title: 'Digital Transformation for Legacy Financial Institution',
    client: 'Heritage Bank',
    industry: 'Financial Services',
    tags: ['Digital', 'Innovation', 'Technology'],
    description: 'Led end-to-end digital transformation to modernize banking operations and customer experience.',
    challenge: 'Heritage Bank, a 120-year-old financial institution, was losing market share to digital-first competitors and fintech startups. Legacy systems were creating operational inefficiencies, customer satisfaction scores were declining, and the bank struggled to attract younger demographics. The organization had a risk-averse culture resistant to change.',
    solution: 'We designed a comprehensive digital transformation roadmap balancing innovation with risk management. This included migrating core banking systems to cloud infrastructure, launching a mobile-first digital banking platform, implementing AI-powered customer service, establishing an innovation lab for rapid prototyping, and executing a cultural change program to build digital capabilities across the organization.',
    results: [
      'Launched award-winning mobile banking app with 500K+ downloads in 6 months',
      'Reduced operational costs by $18M annually through automation',
      'Improved customer satisfaction scores from 6.2 to 8.7 (out of 10)',
      'Decreased average transaction processing time by 75%',
      'Attracted 85K new customers under 35 years old in first year',
    ],
    metrics: [
      { label: 'Cost Savings', value: '$18M' },
      { label: 'CSAT Increase', value: '+2.5pts' },
      { label: 'App Downloads', value: '500K+' },
      { label: 'Speed Gain', value: '75%' },
    ],
    timeline: '24 months',
    imageUrl: 'https://images.unsplash.com/photo-1761850167081-473019536383?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjB0ZWNobm9sb2d5JTIwZGFzaGJvYXJkfGVufDF8fHx8MTc3MDkyNzM3Nnww&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '3',
    title: 'Sustainability-Driven Supply Chain Transformation',
    client: 'GreenManufacturing Co.',
    industry: 'Manufacturing',
    tags: ['Operations', 'Sustainability', 'Performance'],
    description: 'Redesigned supply chain to achieve carbon neutrality while reducing costs.',
    challenge: 'GreenManufacturing Co. faced mounting pressure from investors and customers to reduce environmental impact while maintaining profitability. Their existing supply chain was carbon-intensive, relied heavily on single-source suppliers in distant markets, and lacked visibility into sustainability metrics. The company needed to transform operations without disrupting production or increasing costs.',
    solution: 'We conducted a comprehensive carbon footprint analysis across the entire supply chain, identified and qualified sustainable suppliers within closer geographic proximity, implemented real-time sustainability tracking and reporting systems, redesigned logistics networks to optimize for both cost and emissions, and established circular economy principles including waste reduction and material reuse programs.',
    results: [
      'Achieved carbon neutrality 18 months ahead of target',
      'Reduced supply chain costs by 22% through optimization',
      'Decreased supplier lead times by 40% through regionalization',
      'Eliminated 2,400 tons of waste through circular economy initiatives',
      'Improved brand perception with 65% increase in sustainability ratings',
    ],
    metrics: [
      { label: 'Carbon Reduction', value: '100%' },
      { label: 'Cost Savings', value: '22%' },
      { label: 'Lead Time', value: '-40%' },
      { label: 'Waste Eliminated', value: '2.4K tons' },
    ],
    timeline: '14 months',
    imageUrl: 'https://images.unsplash.com/photo-1768245076807-00a286f0a7b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXN0YWluYWJsZSUyMG1hbnVmYWN0dXJpbmclMjBmYWNpbGl0eXxlbnwxfHx8fDE3NzA5Nzc2MTF8MA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '4',
    title: 'Post-Merger Integration Excellence',
    client: 'HealthCare United',
    industry: 'Healthcare',
    tags: ['M&A', 'Integration', 'Change Management'],
    description: 'Seamlessly integrated two major healthcare systems while maintaining quality of care.',
    challenge: 'Following the merger of two large regional healthcare systems, HealthCare United faced significant integration challenges including duplicate facilities, incompatible IT systems, different care protocols, cultural clashes between organizations, and potential service disruptions during transition. The merger had created uncertainty among staff and patients.',
    solution: 'We developed a comprehensive integration roadmap prioritizing patient care continuity, harmonized clinical protocols based on evidence-based best practices, integrated disparate IT systems with minimal downtime, designed new organizational structure optimizing for efficiency and care quality, implemented change management program to align cultures and reduce staff turnover, and established unified performance metrics and governance.',
    results: [
      'Completed full integration in 16 months vs. industry average of 24 months',
      'Realized $125M in annual synergies, exceeding targets by 15%',
      'Maintained patient satisfaction scores above 90% throughout integration',
      'Reduced staff turnover to 8% vs. typical 25% during mergers',
      'Achieved Joint Commission accreditation for all facilities within 12 months',
    ],
    metrics: [
      { label: 'Synergies', value: '$125M' },
      { label: 'Timeline', value: '16 mo' },
      { label: 'Patient Sat.', value: '90%+' },
      { label: 'Retention', value: '92%' },
    ],
    timeline: '16 months',
    imageUrl: 'https://images.unsplash.com/photo-1758691462848-ba1e929da259?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZWFsdGhjYXJlJTIwbWVkaWNhbCUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzcwOTUwODc4fDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '5',
    title: 'Omnichannel Retail Transformation',
    client: 'StyleRetail Group',
    industry: 'Retail',
    tags: ['Digital', 'Customer Experience', 'Innovation'],
    description: 'Transformed traditional retailer into omnichannel leader with seamless customer experience.',
    challenge: 'StyleRetail Group, a traditional brick-and-mortar fashion retailer, was losing ground to online competitors. E-commerce represented only 8% of sales, stores operated in silos from online channels, inventory management was inefficient, and customer data was fragmented. The company needed to compete with digital-native brands while leveraging its physical store network.',
    solution: 'We developed unified commerce platform connecting all channels and touchpoints, implemented buy-online-pickup-in-store (BOPIS) and ship-from-store capabilities, created clienteling tools enabling personalized in-store experiences, integrated inventory systems for real-time visibility across channels, launched AI-powered personalization for online shopping, and redesigned stores as experiential destinations with digital integration.',
    results: [
      'Grew e-commerce from 8% to 42% of total sales in 18 months',
      'Increased average transaction value by 34% through personalization',
      'Achieved 95% same-day fulfillment for online orders via ship-from-store',
      'Improved inventory turnover by 28% through unified management',
      'Boosted customer lifetime value by 67% with omnichannel shoppers',
    ],
    metrics: [
      { label: 'E-comm Growth', value: '425%' },
      { label: 'AOV Increase', value: '+34%' },
      { label: 'Same-day Ship', value: '95%' },
      { label: 'LTV Boost', value: '+67%' },
    ],
    timeline: '18 months',
    imageUrl: 'https://images.unsplash.com/photo-1758520387260-dbd4b5365007?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZXRhaWwlMjBzaG9wcGluZyUyMGV4cGVyaWVuY2V8ZW58MXx8fHwxNzcwOTc3NjExfDA&ixlib=rb-4.1.0&q=80&w=1080',
  },
  {
    id: '6',
    title: 'Rapid Turnaround for Logistics Provider',
    client: 'QuickShip Logistics',
    industry: 'Logistics',
    tags: ['Turnaround', 'Performance', 'Operations'],
    description: 'Executed rapid turnaround strategy to restore profitability amid crisis.',
    challenge: 'QuickShip Logistics faced existential crisis with declining revenues, mounting losses, high customer churn, and operational inefficiencies. The company had negative EBITDA, deteriorating service quality, employee morale at all-time low, and was at risk of covenant violations on debt. Immediate action was required to stabilize the business.',
    solution: 'We implemented emergency stabilization plan including immediate cost reduction initiatives, renegotiated supplier contracts and payment terms, redesigned route optimization to improve efficiency by 35%, launched service recovery program for at-risk customers, established daily performance monitoring and weekly leadership reviews, and developed 100-day quick wins roadmap focusing on cash flow and service quality.',
    results: [
      'Returned to profitability (positive EBITDA) within 6 months',
      'Reduced operating costs by $32M annually through optimization',
      'Improved on-time delivery from 76% to 94% in 4 months',
      'Retained 89% of at-risk customer accounts worth $85M',
      'Generated $12M in additional cash flow through working capital improvements',
    ],
    metrics: [
      { label: 'To Profit', value: '6 mo' },
      { label: 'Cost Savings', value: '$32M' },
      { label: 'On-time Rate', value: '94%' },
      { label: 'Cash Flow', value: '+$12M' },
    ],
    timeline: '12 months',
    imageUrl: 'https://images.unsplash.com/photo-1740914994657-f1cdffdc418e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2dpc3RpY3MlMjB3YXJlaG91c2UlMjBvcGVyYXRpb25zfGVufDF8fHx8MTc3MDk2MzE1MXww&ixlib=rb-4.1.0&q=80&w=1080',
  },
];

const allTags = Array.from(new Set(caseStudiesData.flatMap(c => c.tags)));
const allIndustries = Array.from(new Set(caseStudiesData.map(c => c.industry)));

export function CaseStudies() {
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [selectedIndustry, setSelectedIndustry] = useState<string | null>(null);
  
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const filteredCases = caseStudiesData.filter((caseStudy) => {
    const matchesSearch = caseStudy.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      caseStudy.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      caseStudy.client.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesTag = !selectedTag || caseStudy.tags.includes(selectedTag);
    const matchesIndustry = !selectedIndustry || caseStudy.industry === selectedIndustry;
    
    return matchesSearch && matchesTag && matchesIndustry;
  });

  return (
    <>
      <section
        id="case-studies"
        ref={sectionRef}
        className="py-24 md:py-32 bg-background"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <div className="inline-block px-4 py-2 bg-primary/10 rounded-full mb-4">
              <span className="text-sm">Proven Impact</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl mb-4">
              Case Studies
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Real results from real engagements. Explore how we've helped organizations
              across industries achieve transformational outcomes.
            </p>
          </motion.div>

          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12 space-y-6"
          >
            {/* Search */}
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search case studies..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 bg-input-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
                aria-label="Search case studies"
              />
            </div>

            {/* Industry filter */}
            <div className="flex flex-wrap justify-center gap-2">
              <button
                onClick={() => setSelectedIndustry(null)}
                className={`px-4 py-2 rounded-full text-sm transition-all ${
                  selectedIndustry === null
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-accent hover:bg-accent/80'
                }`}
              >
                All Industries
              </button>
              {allIndustries.map((industry) => (
                <button
                  key={industry}
                  onClick={() => setSelectedIndustry(industry === selectedIndustry ? null : industry)}
                  className={`px-4 py-2 rounded-full text-sm transition-all ${
                    selectedIndustry === industry
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-accent hover:bg-accent/80'
                  }`}
                >
                  {industry}
                </button>
              ))}
            </div>

            {/* Tag filter */}
            <div className="flex flex-wrap justify-center gap-2">
              <button
                onClick={() => setSelectedTag(null)}
                className={`px-4 py-2 rounded-full text-sm transition-all ${
                  selectedTag === null
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted hover:bg-muted/80'
                }`}
              >
                All Tags
              </button>
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setSelectedTag(tag === selectedTag ? null : tag)}
                  className={`px-4 py-2 rounded-full text-sm transition-all ${
                    selectedTag === tag
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted hover:bg-muted/80'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Case Study Cards */}
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredCases.map((caseStudy, index) => (
              <motion.div
                key={caseStudy.id}
                layoutId={`case-${caseStudy.id}`}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                whileHover={{ y: -8 }}
                onClick={() => setSelectedCase(caseStudy)}
                className="group cursor-pointer"
              >
                <div className="h-full bg-card border border-border rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all">
                  <motion.img
                    layoutId={`case-image-${caseStudy.id}`}
                    src={caseStudy.imageUrl}
                    alt={caseStudy.title}
                    loading="lazy"
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="p-6">
                    <div className="flex flex-wrap gap-2 mb-3">
                      {caseStudy.tags.slice(0, 2).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 bg-primary/10 text-primary rounded text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h3 className="mb-2 line-clamp-2">{caseStudy.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                      {caseStudy.description}
                    </p>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{caseStudy.industry}</span>
                      <span className="text-primary group-hover:translate-x-1 transition-transform">
                        View Details →
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {filteredCases.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16"
            >
              <p className="text-lg text-muted-foreground">
                No case studies match your filters. Try adjusting your search criteria.
              </p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Modal */}
      {selectedCase && (
        <CaseStudyModal
          caseStudy={selectedCase}
          onClose={() => setSelectedCase(null)}
        />
      )}
    </>
  );
}
