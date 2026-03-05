import { useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { useForm } from 'react-hook-form';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { Button } from './ui/button';
import { toast } from 'sonner';

interface ContactFormData {
  name: string;
  email: string;
  company: string;
  phone?: string;
  service: string;
  message: string;
}

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    console.log('Form submitted:', data);
    
    // Show success state
    setIsSubmitted(true);
    toast.success('Message sent successfully! We\'ll be in touch within 24 hours.');
    
    // Reset form after delay
    setTimeout(() => {
      reset();
      setIsSubmitted(false);
    }, 3000);
  };

  return (
    <section
      id="contact"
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
            <span className="text-sm">Get Started</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl mb-4">
            Let's Transform Your Business
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Ready to unlock your organization's full potential? Reach out to discuss your challenges
            and explore how we can help.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <h3 className="mb-6">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Mail className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Email</div>
                    <a
                      href="mailto:contact@stratega.example"
                      className="hover:text-primary transition-colors"
                    >
                      contact@stratega.example
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Phone className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Phone</div>
                    <a
                      href="tel:+15551234567"
                      className="hover:text-primary transition-colors"
                    >
                      +1 (555) 123-4567
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                    <MapPin className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">Headquarters</div>
                    <address className="not-italic">
                      123 Strategy Lane
                      <br />
                      New York, NY 10001
                    </address>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 bg-primary/5 border border-primary/20 rounded-lg">
              <h4 className="mb-2">Response Time</h4>
              <p className="text-sm text-muted-foreground mb-3">
                We typically respond to all inquiries within 24 hours during business days.
              </p>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <span className="text-muted-foreground">All conversations are confidential</span>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2"
          >
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="p-8 bg-card border border-border rounded-lg shadow-sm"
              noValidate
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block mb-2">
                    Full Name <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    {...register('name', {
                      required: 'Please enter your full name',
                      minLength: {
                        value: 2,
                        message: 'Name must be at least 2 characters',
                      },
                    })}
                    className={`w-full px-4 py-3 bg-input-background border rounded-md focus:outline-none focus:ring-2 focus:ring-ring transition-all ${
                      errors.name ? 'border-destructive' : 'border-border'
                    }`}
                    aria-invalid={errors.name ? 'true' : 'false'}
                    aria-describedby={errors.name ? 'name-error' : undefined}
                  />
                  {errors.name && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      id="name-error"
                      className="mt-2 text-sm text-destructive"
                      role="alert"
                    >
                      {errors.name.message}
                    </motion.p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block mb-2">
                    Email Address <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    {...register('email', {
                      required: 'Please enter your email address',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Please enter a valid email address',
                      },
                    })}
                    className={`w-full px-4 py-3 bg-input-background border rounded-md focus:outline-none focus:ring-2 focus:ring-ring transition-all ${
                      errors.email ? 'border-destructive' : 'border-border'
                    }`}
                    aria-invalid={errors.email ? 'true' : 'false'}
                    aria-describedby={errors.email ? 'email-error' : undefined}
                  />
                  {errors.email && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      id="email-error"
                      className="mt-2 text-sm text-destructive"
                      role="alert"
                    >
                      {errors.email.message}
                    </motion.p>
                  )}
                </div>

                {/* Company */}
                <div>
                  <label htmlFor="company" className="block mb-2">
                    Company <span className="text-destructive">*</span>
                  </label>
                  <input
                    id="company"
                    type="text"
                    {...register('company', {
                      required: 'Please enter your company name',
                    })}
                    className={`w-full px-4 py-3 bg-input-background border rounded-md focus:outline-none focus:ring-2 focus:ring-ring transition-all ${
                      errors.company ? 'border-destructive' : 'border-border'
                    }`}
                    aria-invalid={errors.company ? 'true' : 'false'}
                    aria-describedby={errors.company ? 'company-error' : undefined}
                  />
                  {errors.company && (
                    <motion.p
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      id="company-error"
                      className="mt-2 text-sm text-destructive"
                      role="alert"
                    >
                      {errors.company.message}
                    </motion.p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block mb-2">
                    Phone Number <span className="text-muted-foreground text-sm">(Optional)</span>
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    {...register('phone')}
                    className="w-full px-4 py-3 bg-input-background border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                  />
                </div>
              </div>

              {/* Service */}
              <div className="mb-6">
                <label htmlFor="service" className="block mb-2">
                  Area of Interest <span className="text-destructive">*</span>
                </label>
                <select
                  id="service"
                  {...register('service', {
                    required: 'Please select an area of interest',
                  })}
                  className={`w-full px-4 py-3 bg-input-background border rounded-md focus:outline-none focus:ring-2 focus:ring-ring transition-all ${
                    errors.service ? 'border-destructive' : 'border-border'
                  }`}
                  aria-invalid={errors.service ? 'true' : 'false'}
                  aria-describedby={errors.service ? 'service-error' : undefined}
                >
                  <option value="">Select a service...</option>
                  <option value="growth">Growth Strategy</option>
                  <option value="organization">Organizational Design</option>
                  <option value="digital">Innovation & Digital</option>
                  <option value="performance">Performance Excellence</option>
                  <option value="ma">M&A Advisory</option>
                  <option value="turnaround">Rapid Turnaround</option>
                  <option value="other">Other / Not Sure</option>
                </select>
                {errors.service && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    id="service-error"
                    className="mt-2 text-sm text-destructive"
                    role="alert"
                  >
                    {errors.service.message}
                  </motion.p>
                )}
              </div>

              {/* Message */}
              <div className="mb-6">
                <label htmlFor="message" className="block mb-2">
                  Message <span className="text-destructive">*</span>
                </label>
                <textarea
                  id="message"
                  rows={6}
                  {...register('message', {
                    required: 'Please tell us about your needs',
                    minLength: {
                      value: 10,
                      message: 'Please provide at least 10 characters',
                    },
                  })}
                  className={`w-full px-4 py-3 bg-input-background border rounded-md focus:outline-none focus:ring-2 focus:ring-ring transition-all resize-y ${
                    errors.message ? 'border-destructive' : 'border-border'
                  }`}
                  placeholder="Tell us about your challenges, goals, and timeline..."
                  aria-invalid={errors.message ? 'true' : 'false'}
                  aria-describedby={errors.message ? 'message-error' : undefined}
                />
                {errors.message && (
                  <motion.p
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    id="message-error"
                    className="mt-2 text-sm text-destructive"
                    role="alert"
                  >
                    {errors.message.message}
                  </motion.p>
                )}
                <p className="mt-2 text-xs text-muted-foreground">
                  Tip: Include your timeline, budget range, and any specific challenges you're facing.
                </p>
              </div>

              {/* Submit */}
              <div className="flex items-center justify-between">
                <p className="text-xs text-muted-foreground max-w-md">
                  By submitting this form, you agree to our{' '}
                  <a href="#" className="underline hover:text-foreground">
                    privacy policy
                  </a>
                  . We'll never share your information.
                </p>
                <Button
                  type="submit"
                  size="lg"
                  disabled={isSubmitting || isSubmitted}
                  className="ml-4"
                >
                  {isSubmitting ? (
                    <>
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                        className="mr-2"
                      >
                        <Send className="h-5 w-5" />
                      </motion.div>
                      Sending...
                    </>
                  ) : isSubmitted ? (
                    <>
                      <CheckCircle2 className="mr-2 h-5 w-5" />
                      Sent!
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="ml-2 h-5 w-5" />
                    </>
                  )}
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
