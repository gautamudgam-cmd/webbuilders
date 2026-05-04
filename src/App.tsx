import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Menu, X, Code, Layout, TrendingUp, MonitorSmartphone, PenTool, Wrench, 
  Check, Star, Mail, Phone, MapPin, ArrowRight, BarChart 
} from 'lucide-react';

const FadeIn = ({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string, key?: React.Key }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay }}
    className={className}
  >
    {children}
  </motion.div>
);

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-[#0A1628]">
      {/* 1. NAVIGATION BAR */}
      <nav 
        className={`fixed w-full z-50 transition-all duration-300 ${
          isScrolled ? 'bg-[#0A1628] shadow-sm border-b border-white/10 py-3' : 'bg-[#0A1628] py-5 border-b border-white/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <div 
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => scrollTo('hero')}
            >
              <div className="w-8 h-8 bg-[#2563EB] rounded flex items-center justify-center font-bold text-white">B</div>
              <span className="text-white font-bold text-xl tracking-tight">BuildWeb <span className="text-[#2563EB]">Agency</span></span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-8">
              <button onClick={() => scrollTo('services')} className="text-slate-300 hover:text-white text-sm font-medium transition-colors">Services</button>
              <button onClick={() => scrollTo('portfolio')} className="text-slate-300 hover:text-white text-sm font-medium transition-colors">Portfolio</button>
              <button onClick={() => scrollTo('pricing')} className="text-slate-300 hover:text-white text-sm font-medium transition-colors">Pricing</button>
              <button onClick={() => scrollTo('about')} className="text-slate-300 hover:text-white text-sm font-medium transition-colors">About</button>
              <button onClick={() => scrollTo('contact')} className="bg-[#2563EB] text-white text-xs font-bold uppercase tracking-wider px-5 py-2.5 rounded hover:bg-blue-700 transition-colors">
                Get a Free Quote
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-white hover:text-slate-300 transition-colors">
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="md:hidden bg-[#0A1628] border-b border-white/10 shadow-lg"
          >
            <div className="px-4 pt-2 pb-4 space-y-1 flex flex-col">
              <button onClick={() => scrollTo('services')} className="block w-full text-left px-3 py-3 text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors rounded">Services</button>
              <button onClick={() => scrollTo('portfolio')} className="block w-full text-left px-3 py-3 text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors rounded">Portfolio</button>
              <button onClick={() => scrollTo('pricing')} className="block w-full text-left px-3 py-3 text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors rounded">Pricing</button>
              <button onClick={() => scrollTo('about')} className="block w-full text-left px-3 py-3 text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors rounded">About</button>
              <button onClick={() => scrollTo('contact')} className="block w-full text-center mt-4 px-3 py-3 border border-transparent text-xs font-bold uppercase tracking-wider rounded text-white bg-[#2563EB] hover:bg-blue-700 transition-colors">Get a Free Quote</button>
            </div>
          </motion.div>
        )}
      </nav>

      {/* 2. HERO SECTION */}
      <section id="hero" className="pt-32 pb-20 lg:pt-40 lg:pb-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white border border-slate-200 rounded-2xl p-8 md:p-12 lg:p-16 shadow-sm">
            <div className="lg:grid lg:grid-cols-12 lg:gap-12 items-center">
              <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left">
                <FadeIn>
                  <h1 className="text-4xl tracking-tight font-extrabold text-[#0A1628] sm:text-5xl md:text-6xl lg:leading-tight">
                    We Build Websites That <span className="text-[#2563EB]">Grow Your Business</span>
                  </h1>
                  <p className="mt-4 text-base text-slate-600 sm:text-lg sm:max-w-xl sm:mx-auto md:text-xl lg:mx-0">
                    From startups to enterprises — custom, fast, and conversion-focused websites designed to scale with your ambitions.
                  </p>
                  <div className="mt-8 sm:max-w-lg sm:mx-auto sm:text-center lg:text-left lg:mx-0 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                    <button onClick={() => scrollTo('portfolio')} className="flex items-center justify-center px-8 py-3.5 bg-[#2563EB] text-white rounded-md font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-600 transition-all">
                      See Our Work
                    </button>
                    <button onClick={() => scrollTo('contact')} className="flex items-center justify-center px-8 py-3.5 border-2 border-slate-200 text-[#0A1628] rounded-md font-bold hover:bg-slate-50 transition-colors">
                      Talk to Us
                    </button>
                  </div>
                </FadeIn>
              </div>
              <div className="mt-12 relative sm:max-w-lg sm:mx-auto lg:mt-0 lg:max-w-none lg:mx-0 lg:col-span-6 lg:flex lg:items-center lg:justify-end">
                <FadeIn delay={0.2}>
                  <div className="relative mx-auto w-full lg:max-w-md">
                    {/* Abstract Geometric Visual based on design theme */}
                    <div className="relative block w-full aspect-square sm:h-96 rounded-full overflow-hidden bg-slate-50 border border-slate-200">
                      <div className="absolute inset-4 border border-blue-100 rounded-full"></div>
                      <div className="absolute inset-10 border border-blue-200 rounded-full"></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <motion.div 
                          animate={{ rotate: 360 }} 
                          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                          className="relative w-full h-full flex items-center justify-center"
                        >
                          <div className="w-16 h-16 bg-[#2563EB] rounded-lg -mt-32 ml-20 rotate-12"></div>
                          <div className="w-10 h-10 bg-[#0A1628] rounded-full absolute top-16 right-16"></div>
                        </motion.div>
                        <Layout className="absolute h-24 w-24 text-slate-300 opacity-80" strokeWidth={1} />
                      </div>
                    </div>
                  </div>
                </FadeIn>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SOCIAL PROOF BAR */}
      <section className="bg-white py-10 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[12px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-8">
            Trusted by businesses worldwide
          </p>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-5 items-center justify-center opacity-40 hover:opacity-80 transition-all duration-500">
            <div className="font-black text-xl text-slate-900 flex justify-center items-center gap-2"><Code className="h-6 w-6"/> ACMECORP</div>
            <div className="font-black text-xl text-slate-900 flex justify-center items-center gap-2"><MonitorSmartphone className="h-6 w-6"/> STRATA</div>
            <div className="font-black text-xl text-slate-900 flex justify-center items-center gap-2 m-auto md:m-0 col-span-2 md:col-span-1"><TrendingUp className="h-6 w-6"/> NEXUS</div>
            <div className="font-black text-xl text-slate-900 flex justify-center items-center gap-2"><Wrench className="h-6 w-6"/> APEX</div>
            <div className="font-black text-xl text-slate-900 flex justify-center items-center gap-2"><Layout className="h-6 w-6"/> ORION</div>
          </div>
        </div>
      </section>

      {/* 4. SERVICES SECTION */}
      <section id="services" className="py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="max-w-3xl mb-16">
              <h2 className="text-3xl font-extrabold text-[#0A1628] sm:text-4xl">What We Do</h2>
              <p className="mt-4 text-lg text-slate-500">
                End-to-end web solutions to establish your brand and drive actual growth.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: 'Custom Web Design', desc: 'Bespoke, pixel-perfect designs tailored to your brand identity.', icon: Layout },
              { title: 'E-Commerce Development', desc: 'Robust online stores optimized for sales and easy management.', icon: TrendingUp },
              { title: 'SEO & Performance', desc: 'Lightning-fast sites built to rank on page one of Google.', icon: ArrowRight }, // Using arrow right as a placeholder for performance
              { title: 'Landing Pages', desc: 'High-converting pages designed for specific marketing campaigns.', icon: MonitorSmartphone },
              { title: 'Website Redesign', desc: 'Modernize your old website with current design trends and tech.', icon: PenTool },
              { title: 'Maintenance & Support', desc: 'Ongoing technical support, updates, and security monitoring.', icon: Wrench },
            ].map((service, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <div className="bg-white border border-slate-200 p-8 rounded-xl hover:shadow-xl hover:border-blue-200 transition-all group h-full">
                  <div className="w-12 h-12 bg-slate-50 border border-slate-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#2563EB] group-hover:border-[#2563EB] text-[#2563EB] group-hover:text-white transition-colors">
                    <service.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold text-[#0A1628] mb-4">{service.title}</h3>
                  <p className="text-slate-600 leading-relaxed">{service.desc}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 5. PORTFOLIO / CASE STUDIES */}
      <section id="portfolio" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
              <div className="max-w-xl">
                <h2 className="text-3xl font-extrabold text-[#0A1628] sm:text-4xl">Our Work</h2>
                <p className="mt-4 text-lg text-slate-500">Selected projects we are proud of.</p>
              </div>
              <button className="flex items-center text-[#0A1628] font-bold hover:text-[#2563EB] uppercase text-sm tracking-wide transition-colors">
                View all cases <ArrowRight className="ml-2 h-4 w-4" />
              </button>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Fintech Dashboard', industry: 'Finance', color: 'bg-slate-100', icon: BarChart },
              { name: 'Eco Storefront', industry: 'E-Commerce', color: 'bg-slate-100', icon: TrendingUp },
              { name: 'Healthcare Portal', industry: 'Medical', color: 'bg-slate-100', icon: Layout }
            ].map((project, i) => (
               <FadeIn key={i} delay={i * 0.15} className="h-full">
                 <div className="group relative bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-xl transition-all h-full flex flex-col cursor-pointer">
                   <div className={`aspect-w-16 aspect-h-9 ${project.color} overflow-hidden relative flex items-center justify-center p-8`}>
                     <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-5 transition-all duration-300"></div>
                     <project.icon className="h-16 w-16 text-slate-300 transition-transform duration-700 group-hover:scale-110" />
                   </div>
                   <div className="p-8 flex-1 flex flex-col">
                     <div className="flex items-center gap-2 mb-4">
                       <span className="px-3 py-1 bg-blue-50 text-[#2563EB] text-xs font-bold uppercase tracking-wider rounded">{project.industry}</span>
                     </div>
                     <h3 className="text-2xl font-bold text-[#0A1628] mb-3 group-hover:text-[#2563EB] transition-colors">{project.name}</h3>
                     <div className="mt-auto inline-flex items-center text-[#0A1628] font-bold group-hover:text-[#2563EB] transition-colors uppercase text-sm tracking-wide">
                       View Case Study <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                     </div>
                   </div>
                 </div>
               </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE US */}
      <section id="about" className="py-24 bg-[#0A1628] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-20 items-center">
            <div>
              <FadeIn>
                <h2 className="text-3xl font-extrabold sm:text-4xl mb-6">Why partner with us?</h2>
                <p className="text-lg text-slate-300 mb-8 max-w-lg leading-relaxed">
                  We don't just build websites; we build digital experiences that perform. 
                  Our team combines creative design with technical excellence.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button onClick={() => scrollTo('contact')} className="flex items-center justify-center px-8 py-3.5 bg-[#2563EB] text-white rounded-md font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-600 transition-all">
                    Start a Project
                  </button>
                  <button className="flex justify-center items-center px-8 py-3.5 border border-slate-600 text-white rounded-md font-bold hover:bg-slate-800 transition-colors">
                    Learn About Our Process
                  </button>
                </div>
              </FadeIn>
            </div>
            
            <div className="mt-16 lg:mt-0 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-12">
              {[
                { title: 'Fast Delivery', desc: 'Streamlined processes to launch your site in weeks, not months.', icon: ArrowRight },
                { title: 'Mobile-First Design', desc: 'Flawless experiences across all devices and screen sizes.', icon: MonitorSmartphone },
                { title: 'Transparent Pricing', desc: 'No hidden fees. You know exactly what you are paying for.', icon: Code },
                { title: 'Dedicated Support', desc: 'Direct access to the developers who built your project.', icon: Wrench },
              ].map((prop, i) => (
                <FadeIn key={i} delay={i * 0.1}>
                  <div className="border-l-2 border-slate-700 pl-6">
                    <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center mb-4 text-[#2563EB]">
                      <prop.icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-xl font-bold mb-3">{prop.title}</h3>
                    <p className="text-slate-400 leading-relaxed">{prop.desc}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. PRICING SECTION */}
      <section id="pricing" className="py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <h2 className="text-3xl font-extrabold text-[#0A1628] sm:text-4xl">Simple, Transparent Pricing</h2>
              <p className="mt-4 text-lg text-slate-500">Invest in a website that pays for itself. Choose the plan that fits your growth stage.</p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Starter */}
            <FadeIn delay={0.1}>
              <div className="bg-white rounded-xl border border-slate-200 p-8 h-full flex flex-col hover:border-blue-200 transition-all hover:shadow-xl group">
                <h3 className="text-xl font-bold text-[#0A1628] mb-2">Starter</h3>
                <div className="text-4xl font-black text-[#0A1628] mb-6">$999</div>
                <p className="text-slate-600 mb-8 flex-grow leading-relaxed">Perfect for small businesses needing a professional online presence.</p>
                <ul className="space-y-4 mb-8">
                  {['Up to 5 Pages', 'Mobile Responsive', 'Basic SEO Setup', 'Contact Form Integration'].map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <Check className="h-5 w-5 text-[#2563EB] shrink-0 mr-3" />
                      <span className="text-slate-600 font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button className="w-full px-6 py-3.5 border-2 border-slate-200 text-[#0A1628] rounded-md font-bold hover:bg-slate-50 transition-colors">
                  Get Started
                </button>
              </div>
            </FadeIn>

            {/* Business (Most Popular) */}
            <FadeIn delay={0.2}>
              <div className="bg-[#0A1628] rounded-xl shadow-2xl shadow-blue-900/20 p-8 h-full flex flex-col relative transform md:-translate-y-4 text-white">
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-[#2563EB] text-white text-xs font-bold uppercase tracking-wider py-1.5 px-4 rounded-full shadow-lg">
                    Most Popular
                  </span>
                </div>
                <h3 className="text-xl font-bold mb-2">Business</h3>
                <div className="text-4xl font-black text-white mb-6">$2,499</div>
                <p className="text-slate-300 mb-8 flex-grow leading-relaxed">For growing companies that need lead generation and custom design.</p>
                <ul className="space-y-4 mb-8">
                  {['Up to 10 Pages', 'Custom UI/UX Design', 'Advanced SEO & Analytics', 'CMS Integration', 'Premium Support'].map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <Check className="h-5 w-5 text-[#2563EB] shrink-0 mr-3" />
                      <span className="text-slate-200 font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button className="w-full px-6 py-3.5 bg-[#2563EB] text-white rounded-md font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-600 transition-all">
                  Get Started
                </button>
              </div>
            </FadeIn>

            {/* Enterprise */}
            <FadeIn delay={0.3}>
              <div className="bg-white rounded-xl border border-slate-200 p-8 h-full flex flex-col hover:border-blue-200 transition-all hover:shadow-xl group">
                <h3 className="text-xl font-bold text-[#0A1628] mb-2">Enterprise</h3>
                <div className="text-4xl font-black text-[#0A1628] mb-6">Custom</div>
                <p className="text-slate-600 mb-8 flex-grow leading-relaxed">Complex web applications, large e-commerce, and custom portals.</p>
                <ul className="space-y-4 mb-8">
                  {['Unlimited Pages', 'Complex Integrations', 'E-commerce Capabilities', 'Dedicated Team', 'SLA Agreement'].map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <Check className="h-5 w-5 text-[#2563EB] shrink-0 mr-3" />
                      <span className="text-slate-600 font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button className="w-full px-6 py-3.5 border-2 border-slate-200 text-[#0A1628] rounded-md font-bold hover:bg-slate-50 transition-colors">
                  Contact Sales
                </button>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 8. TESTIMONIALS */}
      <section className="py-24 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="text-3xl font-extrabold text-[#0A1628] text-center mb-16">Client Testimonials</h2>
          </FadeIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { quote: "BuildWeb completely transformed our online presence. Our conversion rate doubled in just two months.", name: "Sarah Jenkins", role: "CEO, TechFlow" },
              { quote: "Professional, fast, and incredibly talented. They understood our vision perfectly.", name: "Marcus Chen", role: "Founder, GreenSpace" },
              { quote: "The communication was excellent throughout the entire project. Highly recommended.", name: "Elena Rodriguez", role: "Marketing Director, Apex" }
            ].map((testimonial, i) => (
              <FadeIn key={i} delay={i * 0.15}>
                <div className="bg-[#F8FAFC] rounded-xl p-8 border border-slate-200">
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, j) => <Star key={j} className="h-5 w-5 fill-[#2563EB] text-[#2563EB]" />)}
                  </div>
                  <p className="text-slate-700 italic mb-6 leading-relaxed">"{testimonial.quote}"</p>
                  <div>
                    <h4 className="font-bold text-[#0A1628]">{testimonial.name}</h4>
                    <p className="text-sm font-medium text-slate-500">{testimonial.role}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CONTACT / LEAD CAPTURE SECTION */}
      <section id="contact" className="py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              {/* Form Side */}
              <div className="p-10 md:p-16">
                <FadeIn>
                  <h2 className="text-3xl font-extrabold text-[#0A1628] mb-2">Let's Build Something Together</h2>
                  <p className="text-slate-500 mb-8">Fill out the form below and we'll get back to you within 24 hours.</p>
                  
                  <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Form submitted!'); }}>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-bold text-[#0A1628] mb-2">Name</label>
                        <input type="text" required className="w-full px-4 py-3 rounded-md bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-[#2563EB] focus:border-transparent outline-none transition-shadow text-[#0A1628]" placeholder="John Doe" />
                      </div>
                      <div>
                        <label className="block text-sm font-bold text-[#0A1628] mb-2">Email</label>
                        <input type="email" required className="w-full px-4 py-3 rounded-md bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-[#2563EB] focus:border-transparent outline-none transition-shadow text-[#0A1628]" placeholder="john@company.com" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-[#0A1628] mb-2">Business Name</label>
                      <input type="text" className="w-full px-4 py-3 rounded-md bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-[#2563EB] focus:border-transparent outline-none transition-shadow text-[#0A1628]" placeholder="Your Company" />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-[#0A1628] mb-2">Budget Range</label>
                      <select className="w-full px-4 py-3 rounded-md bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-[#2563EB] focus:border-transparent outline-none transition-shadow text-[#0A1628]">
                        <option value="">Select a range...</option>
                        <option value="1k-3k">$1,000 - $3,000</option>
                        <option value="3k-10k">$3,000 - $10,000</option>
                        <option value="10k+">$10,000+</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-[#0A1628] mb-2">Message</label>
                      <textarea required rows={4} className="w-full px-4 py-3 rounded-md bg-slate-50 border border-slate-200 focus:ring-2 focus:ring-[#2563EB] focus:border-transparent outline-none transition-shadow resize-none text-[#0A1628]" placeholder="Tell us about your project..."></textarea>
                    </div>
                    <button type="submit" className="w-full px-6 py-4 bg-[#2563EB] text-white rounded-md font-bold shadow-lg shadow-blue-500/20 hover:bg-blue-600 transition-all">
                      Send Message
                    </button>
                  </form>
                </FadeIn>
              </div>

              {/* Contact Info Side */}
              <div className="bg-[#0A1628] p-10 md:p-16 text-white flex flex-col justify-center">
                <FadeIn delay={0.2}>
                  <h3 className="text-2xl font-bold mb-8">Contact Information</h3>
                  <div className="space-y-8">
                    <div className="flex items-start">
                      <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center mr-4 shrink-0">
                        <Mail className="h-5 w-5 text-[#2563EB]" />
                      </div>
                      <div>
                        <p className="font-bold text-lg">Email Us</p>
                        <p className="text-slate-300 mt-1">hello@buildweb.agency</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center mr-4 shrink-0">
                        <Phone className="h-5 w-5 text-[#2563EB]" />
                      </div>
                      <div>
                        <p className="font-bold text-lg">Call Us</p>
                        <p className="text-slate-300 mt-1">+1 (555) 123-4567</p>
                      </div>
                    </div>
                    <div className="flex items-start">
                      <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center mr-4 shrink-0">
                        <MapPin className="h-5 w-5 text-[#2563EB]" />
                      </div>
                      <div>
                        <p className="font-bold text-lg">Visit Us</p>
                        <p className="text-slate-300 mt-1">123 Agency Ave.<br/>Suite 100<br/>San Francisco, CA 94107</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-16 pt-8 border-t border-slate-700">
                    <p className="font-bold mb-4 uppercase tracking-wider text-sm text-slate-400">Follow Us</p>
                    <div className="flex gap-4">
                       <a href="#" className="text-white hover:text-[#2563EB] transition-colors"><div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center"><Layout className="h-5 w-5" /></div></a>
                       <a href="#" className="text-white hover:text-[#2563EB] transition-colors"><div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center"><Code className="h-5 w-5" /></div></a>
                    </div>
                  </div>
                </FadeIn>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 10. FOOTER */}
      <footer className="bg-[#0A1628] text-white pt-16 pb-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12 border-b border-slate-800 pb-12">
            <div className="col-span-1 md:col-span-2">
              <div className="text-2xl font-bold tracking-tight mb-4 flex items-center gap-2">
                <div className="w-8 h-8 bg-[#2563EB] rounded flex items-center justify-center">
                  <span className="text-white font-black text-xl">B</span>
                </div>
                <span>BuildWeb <span className="text-[#2563EB]">Agency</span></span>
              </div>
              <p className="text-slate-400 max-w-sm mb-6 leading-relaxed">
                Creating digital experiences that elevate brands and drive exceptional results. Let's build the future together.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-slate-500 hover:text-[#2563EB] transition-colors">
                  <span className="sr-only">Twitter</span>
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                  </svg>
                </a>
                <a href="#" className="text-slate-500 hover:text-[#2563EB] transition-colors">
                  <span className="sr-only">LinkedIn</span>
                  <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path fillRule="evenodd" d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" clipRule="evenodd" />
                  </svg>

                </a>
                <a href="#" className="text-slate-500 hover:text-[#2563EB] transition-colors">
                  <span className="sr-only">Instagram</span>
                  <svg className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                     <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                     <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z"></path>
                     <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </a>
              </div>
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest mb-6 text-slate-300">Company</h3>
              <ul className="space-y-4">
                <li><button onClick={() => scrollTo('about')} className="text-slate-400 hover:text-white transition-colors">About Us</button></li>
                <li><button onClick={() => scrollTo('services')} className="text-slate-400 hover:text-white transition-colors">Services</button></li>
                <li><button onClick={() => scrollTo('portfolio')} className="text-slate-400 hover:text-white transition-colors">Portfolio</button></li>
                <li><button onClick={() => scrollTo('pricing')} className="text-slate-400 hover:text-white transition-colors">Pricing</button></li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-bold uppercase tracking-widest mb-6 text-slate-300">Legal</h3>
              <ul className="space-y-4">
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="text-slate-400 hover:text-white transition-colors">Cookie Policy</a></li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-slate-500 font-medium">
            <p>&copy; {new Date().getFullYear()} BuildWeb Agency. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

