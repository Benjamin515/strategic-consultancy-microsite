import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

// Mock client logos - in production these would be actual client logo images
const clients = [
  { name: 'TechFlow Inc.', industry: 'Technology' },
  { name: 'Heritage Bank', industry: 'Financial Services' },
  { name: 'GreenManufacturing Co.', industry: 'Manufacturing' },
  { name: 'HealthCare United', industry: 'Healthcare' },
  { name: 'StyleRetail Group', industry: 'Retail' },
  { name: 'QuickShip Logistics', industry: 'Logistics' },
  { name: 'Global Energy Partners', industry: 'Energy' },
  { name: 'MediaVision Corp', industry: 'Media' },
  { name: 'EduTech Solutions', industry: 'Education' },
  { name: 'FoodChain International', industry: 'Food & Beverage' },
];

export function ClientLogos() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-50px' });

  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    speed: 3000,
    autoplaySpeed: 0,
    cssEase: 'linear',
    pauseOnHover: true,
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 2,
        },
      },
    ],
  };

  return (
    <section
      ref={sectionRef}
      className="py-16 md:py-20 bg-muted/30 border-y border-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h3 className="mb-2">Trusted by Industry Leaders</h3>
          <p className="text-muted-foreground">
            Working with organizations across sectors to drive transformational change
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="client-logos-carousel"
        >
          <Slider {...settings}>
            {clients.map((client, index) => (
              <div key={index} className="px-4">
                <div className="flex items-center justify-center h-24 bg-card border border-border rounded-lg hover:shadow-md transition-shadow">
                  <div className="text-center px-4">
                    <div className="text-base mb-1 text-foreground/80">
                      {client.name}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {client.industry}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center text-sm text-muted-foreground mt-8"
        >
          * Client names shown with permission. Many clients prefer confidentiality.
        </motion.p>
      </div>
    </section>
  );
}
