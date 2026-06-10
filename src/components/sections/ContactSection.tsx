import { motion } from 'framer-motion';
import { Mail, User, MessageSquare, Database, MapPin, Phone, ChevronDown, ChevronUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { useState, useRef, useEffect } from 'react';
import TestimonialSlider from '@/components/TestimonialSlider';

// Declare hcaptcha on window
declare global {
  interface Window {
    hcaptcha: any;
  }
}

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    repositoryType: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string>('');
  const captchaRef = useRef<HTMLDivElement>(null);
  const captchaWidgetId = useRef<string | null>(null);
  
  // FAQ state
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  
  // FAQ data for Technical Debt Dashboard
  const faqItems = [
    {
      question: 'What is the Technical Debt Dashboard?',
      answer: 'Teknorit.com offers an AI-powered dashboard that scans your code repository to calculate a comprehensive Technical Debt score. It helps development teams identify and prioritize areas that need refactoring to improve code quality and maintainability.'
    },
    {
      question: 'Which version control systems do you support?',
      answer: 'Our platform seamlessly integrates with GitHub, GitLab, and Bitbucket, allowing you to connect your repositories with just a few clicks and start analyzing your technical debt immediately.'
    },
    {
      question: 'How does the Technical Debt score work?',
      answer: 'Our advanced AI analyzes multiple code quality metrics including complexity, duplication, maintainability, and risk factors to generate a comprehensive Technical Debt score. This helps you understand your codebase health and prioritize refactoring efforts.'
    },
    {
      question: 'What kind of insights does the dashboard provide?',
      answer: 'The dashboard provides module-level insights, code quality metrics, risk analysis, and prioritized refactoring recommendations. You can track improvements over time and focus on the most critical areas first.'
    },
    {
      question: 'Can I export the analysis reports?',
      answer: 'Yes, you can generate and export detailed reports in multiple formats (PDF, CSV, JSON) to share with your development team or include in your project documentation. The reports include actionable insights and prioritization of technical debt items.'
    },
    {
      question: 'How does the refactoring prioritization work?',
      answer: 'Our AI analyzes the impact and effort for each technical debt item, then provides a prioritized list of refactoring tasks. This helps your team focus on high-impact, low-effort improvements first for maximum efficiency.'
    },
    {
      question: 'How often is the code analysis performed?',
      answer: 'The dashboard can be configured to automatically scan your repositories on a schedule you define, or you can trigger manual scans whenever needed to track your technical debt in real-time.'
    },
    {
      question: 'Is my code secure when using your service?',
      answer: 'Absolutely. We take security seriously. Your code is encrypted in transit and at rest, and we only request the minimum necessary permissions to analyze your repositories.'
    }
  ];
  
  const toggleFaq = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };

  // Lazy-load hCaptcha only when section is visible
  useEffect(() => {
    let observer: IntersectionObserver | null = null;

    const initCaptcha = () => {
      if (window.hcaptcha && captchaRef.current && !captchaWidgetId.current) {
        captchaWidgetId.current = window.hcaptcha.render(captchaRef.current, {
          sitekey: '82f4c570-8c40-4870-9486-30f6b87a9c74',
          callback: (token: string) => {
            setCaptchaToken(token);
          },
          'expired-callback': () => {
            setCaptchaToken('');
          },
          'error-callback': () => {
            toast.error('hCaptcha error. Please try again.');
            setCaptchaToken('');
          },
        });
      }
    };

    const loadScript = () => {
      if (document.querySelector('script[src^="https://js.hcaptcha.com/1/api.js"]')) {
        initCaptcha();
        return;
      }
      const script = document.createElement('script');
      script.src = 'https://js.hcaptcha.com/1/api.js';
      script.async = true;
      script.defer = true;
      script.onload = initCaptcha;
      document.body.appendChild(script);
    };

    const target = document.getElementById('contact');
    if (target && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            loadScript();
            observer && observer.disconnect();
          }
        });
      }, { rootMargin: '200px' });
      observer.observe(target);
    } else {
      // Fallback: load immediately
      loadScript();
    }

    return () => {
      if (observer) observer.disconnect();
    };
  }, []);

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Verify captcha token exists
    if (!captchaToken) {
      toast.error('Please complete the captcha verification.');
      return;
    }

    setIsSubmitting(true);

    try {
      // Submit form to Formspree with captcha token
      // Formspree or your backend should verify the captcha token
      const response = await fetch('https://formspree.io/f/mjkpklyy', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          'h-captcha-response': captchaToken,
        }),
      });

      if (response.ok) {
        toast.success('Message sent successfully! We\'ll get back to you soon.');
        setFormData({ name: '', email: '', repositoryType: '', message: '' });
        // Reset captcha
        if (window.hcaptcha && captchaWidgetId.current) {
          window.hcaptcha.reset(captchaWidgetId.current);
        }
        setCaptchaToken('');
      } else {
        const errorData = await response.json().catch(() => ({}));
        console.error('Form submission error:', errorData);
        toast.error('Failed to send message. Please try again.');
        // Reset captcha on error
        if (window.hcaptcha && captchaWidgetId.current) {
          window.hcaptcha.reset(captchaWidgetId.current);
        }
        setCaptchaToken('');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      toast.error('An error occurred. Please try again later.');
      // Reset captcha on error
      if (window.hcaptcha && captchaWidgetId.current) {
        window.hcaptcha.reset(captchaWidgetId.current);
      }
      setCaptchaToken('');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#00F0FF08,transparent_50%)]" />
      <div className="max-w-7xl mx-auto relative pb-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="text-[#00F0FF]">Keep</span> In Touch
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground font-mono max-w-2xl mx-auto">
            <span className="syntax-comment">// </span>
            Inquire Further ? Contact Us
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {/* Address */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="editor-card p-6 border-2 border-[#00F0FF]/50 shadow-[0_0_30px_rgba(0,240,255,0.2)]"
          >
            <div className="flex items-center gap-2 pb-3 mb-4 border-b border-[#00F0FF]/30">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <span className="text-xs font-mono text-muted-foreground ml-2">address.json</span>
            </div>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#00F0FF]/10 flex items-center justify-center border-2 border-[#00F0FF]/40">
                <MapPin className="w-6 h-6 text-[#00F0FF]" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#E0F7FF] mb-2 font-mono">Office Address</h3>
                <p className="text-sm text-muted-foreground font-mono leading-relaxed">
                  65 Vihara Rd<br />
                  Trincomalee 31000<br />
                  Sri Lanka
                </p>
              </div>
            </div>
          </motion.div>

          {/* Phone */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="editor-card p-6 border-2 border-[#00F0FF]/50 shadow-[0_0_30px_rgba(0,240,255,0.2)]"
          >
            <div className="flex items-center gap-2 pb-3 mb-4 border-b border-[#00F0FF]/30">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <span className="text-xs font-mono text-muted-foreground ml-2">phone.json</span>
            </div>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#00F0FF]/10 flex items-center justify-center border-2 border-[#00F0FF]/40">
                <Phone className="w-6 h-6 text-[#00F0FF]" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#E0F7FF] mb-2 font-mono">Phone Number</h3>
                <p className="text-sm text-muted-foreground font-mono leading-relaxed">
                  +94 74 598 6253<br />
                  Mon-Fri: 9AM - 6PM<br />
                  <span className="text-[#00F0FF]">Available 24/7</span>
                </p>
              </div>
            </div>
          </motion.div>

          {/* Email */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="editor-card p-6 border-2 border-[#00F0FF]/50 shadow-[0_0_30px_rgba(0,240,255,0.2)]"
          >
            <div className="flex items-center gap-2 pb-3 mb-4 border-b border-[#00F0FF]/30">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <span className="text-xs font-mono text-muted-foreground ml-2">email.json</span>
            </div>
            <div className="flex flex-col items-center text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-[#00F0FF]/10 flex items-center justify-center border-2 border-[#00F0FF]/40">
                <Mail className="w-6 h-6 text-[#00F0FF]" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#E0F7FF] mb-2 font-mono">Email Address</h3>
                <p className="text-sm text-muted-foreground font-mono leading-relaxed">
                  support@teknorit.com<br />
                  <span className="text-xs">General Inquiries</span><br />
                  <span className="text-[#00F0FF]">Quick Response</span>
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="editor-card p-4 sm:p-6 md:p-8 border-2 border-[#00F0FF]/50 shadow-[0_0_40px_rgba(0,240,255,0.25)]"
        >
          <div className="flex items-center gap-2 pb-4 mb-6 border-b border-[#00F0FF]/30">
            <div className="vscode-controls">
              <div className="vscode-control red" />
              <div className="vscode-control yellow" />
              <div className="vscode-control green" />
            </div>
            <span className="text-xs font-mono text-muted-foreground ml-2">contact_form.tsx</span>
          </div>

          <form onSubmit={handleContactSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-mono text-[#E0F7FF] flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Name
                </label>
                <Input 
                  name="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Your name" 
                  required
                  className="bg-[#1e1e1e] border-2 border-[#00F0FF]/40 focus:border-[#00F0FF] font-mono text-[#E0F7FF] placeholder:text-muted-foreground/50 shadow-[0_0_15px_rgba(0,240,255,0.1)]"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-mono text-[#E0F7FF] flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Email
                </label>
                <Input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="your.email@example.com" 
                  required
                  className="bg-[#1e1e1e] border-2 border-[#00F0FF]/40 focus:border-[#00F0FF] font-mono text-[#E0F7FF] placeholder:text-muted-foreground/50 shadow-[0_0_15px_rgba(0,240,255,0.1)]"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-mono text-[#00F0FF] flex items-center gap-2">
                <Database className="w-4 h-4" />
                Repository Type
              </label>
              <Select 
                value={formData.repositoryType}
                onValueChange={(value) => setFormData({ ...formData, repositoryType: value })}
              >
                <SelectTrigger className="bg-[#1e1e1e] border-2 border-[#00F0FF]/40 focus:border-[#00F0FF] font-mono text-[#E0F7FF] shadow-[0_0_15px_rgba(0,240,255,0.1)]">
                  <SelectValue placeholder="Select repository type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="github">GitHub</SelectItem>
                  <SelectItem value="gitlab">GitLab</SelectItem>
                  <SelectItem value="bitbucket">Bitbucket</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-mono text-[#00F0FF] flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                Message
              </label>
              <Textarea 
                name="message"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell us about your project and how we can help..." 
                rows={6}
                required
                className="bg-[#1e1e1e] border-2 border-[#00F0FF]/40 focus:border-[#00F0FF] font-mono text-[#E0F7FF] placeholder:text-muted-foreground/50 resize-none shadow-[0_0_15px_rgba(0,240,255,0.1)]"
              />
            </div>

            {/* hCaptcha Widget */}
            <div className="flex justify-center">
              <div 
                ref={captchaRef}
                className="h-captcha"
                data-sitekey="82f4c570-8c40-4870-9486-30f6b87a9c74"
              />
            </div>

            <Button 
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-[#00F0FF] hover:bg-[#00D9FF] text-[#0A1929] font-semibold text-base shadow-[0_0_30px_rgba(0,240,255,0.4)] hover:shadow-[0_0_40px_rgba(0,240,255,0.6)] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="font-mono font-bold">
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </span>
            </Button>
          </form>
        </motion.div>
        
        {/* Testimonial Slider */}
        <TestimonialSlider />
        
        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-24 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8"
        >
          <div className="max-w-3xl mx-auto text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-white">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D9FF] to-[#00F0FF]">
                Frequently Asked Questions
              </span>
            </h2>
            <div className="w-24 h-0.5 bg-gradient-to-r from-[#00D9FF] via-[#00F0FF] to-[#00D9FF] mx-auto rounded-full my-4"></div>
            <p className="text-[#E0F7FF]/80 mt-6">
              Common questions about our Technical Debt Dashboard
            </p>
          </div>
          
          <div className="space-y-6">
            {faqItems.map((item, index) => (
              <motion.div 
                key={index}
                whileHover={{ y: -5 }}
                className={`p-6 rounded-xl border border-[#00F0FF]/20 bg-[#0a0a0a]/50 backdrop-blur-sm transition-all duration-300 hover:border-[#00F0FF]/40 hover:shadow-[0_0_20px_rgba(0,240,255,0.1)]`}
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left"
                >
                  <div className="flex justify-between items-start">
                    <span className={`text-lg font-medium ${activeFaq === index ? 'text-white' : 'text-[#E0F7FF]'} transition-colors duration-300`}>
                      {item.question}
                    </span>
                    <div className="ml-4 flex-shrink-0">
                      {activeFaq === index ? (
                        <ChevronUp className="w-5 h-5 text-[#00F0FF]" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-[#00F0FF]" />
                      )}
                    </div>
                  </div>
                </button>
                <div 
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${activeFaq === index ? 'max-h-48 mt-4' : 'max-h-0'}`}
                >
                  <div className="pt-2 border-t border-[#00F0FF]/10">
                    <p className="text-[#E0F7FF]/80">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
