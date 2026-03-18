"use client";

import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Brain,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  Headphones,
  MessageSquare,
  Phone,
  Plug,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { useRef } from "react";

const fadeIn: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.8, ease: "easeOut" as const } 
  },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 }
  }
};

function Navigation() {
  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between glass-card rounded-2xl px-6 py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="text-lg font-bold tracking-tight">Motion AI</span>
        </Link>
        <div className="hidden md:flex items-center gap-1">
          <a href="#solutions" className="px-4 py-2 text-sm text-zinc-600 hover:text-foreground transition-colors rounded-lg hover:bg-black/5">
            Solutions
          </a>
          <Link href="/services" className="px-4 py-2 text-sm text-zinc-600 hover:text-foreground transition-colors rounded-lg hover:bg-black/5">
            Services
          </Link>
          <a href="#results" className="px-4 py-2 text-sm text-zinc-600 hover:text-foreground transition-colors rounded-lg hover:bg-black/5">
            Results
          </a>
        </div>
        <a href="#contact" className="btn-primary py-3 px-5 text-sm">
          Get Started
          <ArrowRight className="w-4 h-4" />
        </a>
      </div>
    </motion.nav>
  );
}

function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center pt-32 pb-20 hero-gradient overflow-hidden">
      <div className="floating-shape w-[600px] h-[600px] bg-emerald-400/30 top-0 -right-64 animate-pulse-slow" />
      <div className="floating-shape w-[400px] h-[400px] bg-emerald-500/20 bottom-20 -left-32" style={{ animationDelay: "2s" }} />

      <motion.div style={{ y, opacity }} className="relative max-w-6xl mx-auto px-6 text-center">
        <motion.h1
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold tracking-tight leading-[0.9] mb-8"
        >
          Automate.
          <br />
          <span className="gradient-text">Scale.</span>
          <br />
          <span className="italic">Dominate.</span>
        </motion.h1>

        <motion.p
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.2 }}
          className="text-xl md:text-2xl text-muted max-w-2xl mx-auto mb-12 leading-relaxed text-balance"
        >
          We build AI systems that work 24/7, turning your manual processes into 
          automated revenue machines.
        </motion.p>

        <motion.div
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href="#contact" className="btn-primary text-base">
            Start Automating Today
            <ArrowRight className="w-5 h-5" />
          </a>
          <a href="#solutions" className="btn-outline text-base">
            See How It Works
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="mt-24 grid grid-cols-3 gap-8 max-w-3xl mx-auto"
        >
          {[
            { value: "50+", label: "Businesses Automated" },
            { value: "125%", label: "Average ROI Increase" },
            { value: "70%", label: "Time Saved" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</div>
              <div className="text-muted text-sm">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

function LogoCloud() {
  const companies = [
    {
      name: "Toyota Connected",
      logo: (
        <svg viewBox="0 0 200 40" className="h-8 md:h-10 w-auto">
          <ellipse cx="25" cy="20" rx="22" ry="16" fill="none" stroke="currentColor" strokeWidth="2"/>
          <ellipse cx="25" cy="20" rx="10" ry="16" fill="none" stroke="currentColor" strokeWidth="2"/>
          <ellipse cx="25" cy="20" rx="22" ry="6" fill="none" stroke="currentColor" strokeWidth="2"/>
          <text x="55" y="26" fontFamily="Arial, sans-serif" fontSize="14" fontWeight="bold" fill="currentColor">TOYOTA</text>
          <text x="112" y="26" fontFamily="Arial, sans-serif" fontSize="12" fill="currentColor">Connected</text>
        </svg>
      )
    },
    {
      name: "Sylvan Learning",
      logo: (
        <svg viewBox="0 0 180 40" className="h-8 md:h-10 w-auto">
          <circle cx="18" cy="20" r="14" fill="currentColor" opacity="0.2"/>
          <path d="M12 20 L18 14 L24 20 L18 26 Z" fill="currentColor"/>
          <text x="40" y="26" fontFamily="Arial, sans-serif" fontSize="16" fontWeight="bold" fill="currentColor">SYLVAN</text>
          <text x="108" y="26" fontFamily="Arial, sans-serif" fontSize="12" fill="currentColor">Learning</text>
        </svg>
      )
    },
    {
      name: "Urban Air",
      logo: (
        <svg viewBox="0 0 160 40" className="h-8 md:h-10 w-auto">
          <rect x="4" y="8" width="24" height="24" rx="4" fill="currentColor" opacity="0.2"/>
          <text x="10" y="27" fontFamily="Arial, sans-serif" fontSize="14" fontWeight="bold" fill="currentColor">UA</text>
          <text x="36" y="22" fontFamily="Arial, sans-serif" fontSize="13" fontWeight="bold" fill="currentColor">URBAN AIR</text>
          <text x="36" y="34" fontFamily="Arial, sans-serif" fontSize="8" fill="currentColor">ADVENTURE PARK</text>
        </svg>
      )
    },
    {
      name: "Snapology",
      logo: (
        <svg viewBox="0 0 150 40" className="h-8 md:h-10 w-auto">
          <rect x="4" y="10" width="8" height="8" fill="currentColor" opacity="0.6"/>
          <rect x="14" y="10" width="8" height="8" fill="currentColor" opacity="0.8"/>
          <rect x="4" y="20" width="8" height="8" fill="currentColor" opacity="0.4"/>
          <rect x="14" y="20" width="8" height="8" fill="currentColor"/>
          <text x="30" y="26" fontFamily="Arial, sans-serif" fontSize="16" fontWeight="bold" fill="currentColor">snapology</text>
        </svg>
      )
    },
  ];

  const LogoItem = ({ company }: { company: typeof companies[0] }) => (
    <div 
      className="flex-shrink-0 text-zinc-400 hover:text-zinc-600 transition-colors duration-300 px-8 md:px-12"
      title={company.name}
    >
      {company.logo}
    </div>
  );

  return (
    <section className="py-20 border-y border-border overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <p className="text-center text-sm text-muted mb-12 uppercase tracking-wider">Trusted by industry leaders</p>
      </div>
      
      <div className="relative w-full overflow-hidden">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />
        
        <motion.div 
          className="flex items-center"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            x: {
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            },
          }}
        >
          {[...companies, ...companies, ...companies, ...companies].map((company, i) => (
            <LogoItem key={i} company={company} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function CodeAnimation() {
  const codeSnippets = [
    { keyword: "const", name: "automation", op: "=", value: "await AI.initialize()", color: "emerald" },
    { keyword: "async", name: "processLeads", op: "=>", value: "data.filter(qualified)", color: "purple" },
    { keyword: "await", name: "workflow", op: ".", value: "execute({ model: 'gpt-4' })", color: "blue" },
    { keyword: "export", name: "voiceAgent", op: "=", value: "handleInbound(call)", color: "yellow" },
    { keyword: "const", name: "booking", op: "=", value: "scheduler.autoBook()", color: "pink" },
    { keyword: "await", name: "chatbot", op: ".", value: "respond(context)", color: "cyan" },
    { keyword: "const", name: "pipeline", op: "=", value: "transform().enrich()", color: "orange" },
    { keyword: "await", name: "crm", op: ".", value: "sync({ status: 'done' })", color: "emerald" },
  ];

  return (
    <section className="py-6 bg-zinc-950 overflow-hidden relative">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:20px_20px]" />
      
      <div className="absolute left-0 top-0 bottom-0 w-40 bg-gradient-to-r from-zinc-950 via-zinc-950 to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-40 bg-gradient-to-l from-zinc-950 via-zinc-950 to-transparent z-10" />
      
      <div className="relative overflow-hidden">
        <motion.div 
          className="flex items-center gap-6"
          animate={{ x: [0, -1920] }}
          transition={{
            x: {
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            },
          }}
        >
          {[...codeSnippets, ...codeSnippets, ...codeSnippets, ...codeSnippets, ...codeSnippets].map((snippet, i) => (
            <div 
              key={i}
              className="flex-shrink-0 flex items-center gap-3 px-5 py-3 rounded-lg bg-white/5 border border-white/10 font-mono text-sm"
            >
              <span className="text-pink-400">{snippet.keyword}</span>
              <span className="text-emerald-400">{snippet.name}</span>
              <span className="text-zinc-500">{snippet.op}</span>
              <span className="text-sky-400">{snippet.value}</span>
              <span className="text-zinc-600">;</span>
              <motion.span
                className="w-2 h-4 bg-emerald-400"
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              />
            </div>
          ))}
        </motion.div>
      </div>
      
      <div className="relative overflow-hidden mt-4">
        <motion.div 
          className="flex items-center gap-6"
          animate={{ x: [-1920, 0] }}
          transition={{
            x: {
              duration: 30,
              repeat: Infinity,
              ease: "linear",
            },
          }}
        >
          {[...codeSnippets.reverse(), ...codeSnippets, ...codeSnippets, ...codeSnippets, ...codeSnippets].map((snippet, i) => (
            <div 
              key={i}
              className="flex-shrink-0 flex items-center gap-3 px-5 py-3 rounded-lg bg-white/5 border border-white/10 font-mono text-sm"
            >
              <span className="text-purple-400">{snippet.keyword}</span>
              <span className="text-yellow-400">{snippet.name}</span>
              <span className="text-zinc-500">{snippet.op}</span>
              <span className="text-cyan-400">{snippet.value}</span>
              <span className="text-zinc-600">;</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function ProblemSection() {
  return (
    <section className="py-32 dark-hero relative overflow-hidden">
      <div className="green-glow absolute inset-0" />
      
      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-red-500/10 border border-red-500/20 rounded-full text-red-400 text-sm font-medium mb-8">
            <Zap className="w-3.5 h-3.5" />
            The Problem
          </span>
          
          <h2 className="text-5xl md:text-7xl font-bold leading-[1.1] mb-8">
            Manual processes are
            <br />
            <span className="text-red-400">killing your growth.</span>
          </h2>
          
          <p className="text-xl text-zinc-400 max-w-2xl mb-16">
            While you&apos;re stuck in repetitive tasks, your competitors are automating 
            and scaling. Every hour of manual work is money left on the table.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { value: "40%", label: "of workday wasted", desc: "on repetitive tasks" },
            { value: "$2.3M", label: "lost annually", desc: "from inefficiencies" },
            { value: "67%", label: "leads missed", desc: "outside business hours" },
            { value: "78%", label: "staff burnout", desc: "from manual overload" },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="dark-glass rounded-2xl p-8 hover-lift"
            >
              <div className="text-4xl font-bold text-red-400 mb-2">{item.value}</div>
              <div className="text-white font-medium mb-1">{item.label}</div>
              <div className="text-zinc-500 text-sm">{item.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SolutionSection() {
  return (
    <section id="solutions" className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-600 text-sm font-medium mb-8">
              <Sparkles className="w-3.5 h-3.5" />
              The Solution
            </span>
            
            <h2 className="text-5xl md:text-6xl font-bold leading-[1.1] mb-8">
              We don&apos;t sell AI.
              <br />
              <span className="gradient-text">We sell results.</span>
            </h2>
            
            <p className="text-xl text-muted mb-12 leading-relaxed">
              Our AI systems integrate seamlessly into your business, handling 
              everything from customer calls to lead qualification—all while you sleep.
            </p>

            <div className="space-y-6">
              {[
                { icon: Clock, title: "24/7 Operations", desc: "AI that never sleeps, never takes breaks" },
                { icon: TrendingUp, title: "Infinite Scale", desc: "Handle 1000x more without hiring" },
                { icon: Zap, title: "Instant Response", desc: "Millisecond response times, every time" },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-6 h-6 text-emerald-500" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">{item.title}</h3>
                    <p className="text-muted">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-transparent rounded-3xl blur-3xl" />
            <div className="relative bg-white rounded-3xl p-8 shadow-2xl border border-border">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 bg-emerald-500 rounded-2xl flex items-center justify-center">
                  <Bot className="w-7 h-7 text-white" />
                </div>
                <div>
                  <div className="font-semibold text-lg">AI Analysis Complete</div>
                  <div className="text-muted text-sm">Just now</div>
                </div>
              </div>
              
              <div className="space-y-4">
                {[
                  { icon: Check, text: "12 automation opportunities found", color: "emerald" },
                  { icon: TrendingUp, text: "Projected savings: $24,000/mo", color: "emerald" },
                  { icon: Clock, text: "Implementation time: 2 weeks", color: "emerald" },
                  { icon: Zap, text: "ROI positive in 30 days", color: "emerald" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 bg-zinc-50 rounded-xl">
                    <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
                      <item.icon className="w-4 h-4 text-emerald-600" />
                    </div>
                    <span className="font-medium">{item.text}</span>
                  </div>
                ))}
              </div>

              <a href="#contact" className="btn-primary w-full justify-center mt-8">
                Get Your Free Analysis
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function ServicesSection() {
  const services = [
    { icon: Bot, title: "AI Workflow Automation", desc: "Eliminate repetitive tasks with intelligent systems that learn and adapt." },
    { icon: Headphones, title: "Voice AI Assistants", desc: "Human-like voice agents that handle calls, qualify leads, and book appointments." },
    { icon: MessageSquare, title: "Smart Chatbots", desc: "Conversational AI that converts visitors 24/7 with personalized responses." },
    { icon: Phone, title: "Inbound Call AI", desc: "Never miss a lead. AI handles every call with perfect consistency." },
    { icon: Calendar, title: "Auto Scheduling", desc: "Seamless booking that syncs calendars and sends reminders automatically." },
    { icon: Plug, title: "AI Integrations", desc: "Connect your existing tools into one intelligent, automated ecosystem." },
    { icon: Brain, title: "Custom AI Systems", desc: "Bespoke solutions built specifically for your unique business needs." },
    { icon: TrendingUp, title: "Revenue Intelligence", desc: "AI-powered insights that identify and capture growth opportunities." },
  ];

  return (
    <section id="services" className="py-32 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-600 text-sm font-medium mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            What We Build
          </span>
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Complete AI <span className="gradient-text">Solutions</span>
          </h2>
          <p className="text-xl text-muted max-w-2xl mx-auto">
            Everything you need to transform manual operations into automated revenue engines.
          </p>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service, i) => (
            <motion.div
              key={i}
              variants={fadeIn}
              className="group bg-white rounded-2xl p-8 border border-border hover-lift cursor-pointer"
            >
              <div className="w-14 h-14 bg-emerald-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <service.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
              <p className="text-muted leading-relaxed">{service.desc}</p>
              <div className="mt-6 flex items-center gap-2 text-emerald-600 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                Learn more <ChevronRight className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const testimonials = [
    {
      quote: "Motion AI transformed our entire operation. We're processing 3x more leads with half the manual work. The ROI was immediate.",
      author: "Sarah Chen",
      role: "CEO, TechFlow Solutions",
    },
    {
      quote: "Their voice AI handles 80% of our customer calls now. My team finally has time for high-value work instead of answering the same questions.",
      author: "Marcus Rodriguez",
      role: "Founder, Digital Marketing Pro",
    },
    {
      quote: "Implementation was seamless. Within weeks, response times dropped 90% and customer satisfaction scores hit all-time highs.",
      author: "Jennifer Park",
      role: "COO, ScaleUp Ventures",
    },
  ];

  return (
    <section id="results" className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-600 text-sm font-medium mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            Success Stories
          </span>
          <h2 className="text-5xl md:text-6xl font-bold">
            Real <span className="gradient-text">Results</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-white rounded-3xl p-10 border border-border hover-lift"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, j) => (
                  <div key={j} className="w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center">
                    <Sparkles className="w-3 h-3 text-white" />
                  </div>
                ))}
              </div>
              <blockquote className="text-lg leading-relaxed mb-8">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full" />
                <div>
                  <div className="font-semibold">{item.author}</div>
                  <div className="text-muted text-sm">{item.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section id="contact" className="py-32 dark-hero relative overflow-hidden">
      <div className="green-glow absolute inset-0" />
      
      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-7xl font-bold mb-8">
            Ready to
            <br />
            <span className="gradient-text-dark">10x your output?</span>
          </h2>
          
          <p className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto">
            Get a free analysis of your business and see exactly how AI can 
            transform your operations. No commitment, just clarity.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="mailto:hello@motionconsultingai.com" className="btn-dark">
              Start Your Free Analysis
              <ArrowUpRight className="w-5 h-5" />
            </a>
            <a 
              href="https://calendly.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-outline text-white border-white/20 hover:border-white hover:text-white"
            >
              Book a Call
            </a>
          </div>

          <div className="mt-16 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-zinc-400">
            {["Free analysis", "No commitment", "Results in 48h", "Money-back guarantee"].map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <Check className="w-5 h-5 text-emerald-400" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-12 border-t border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold">Motion AI</span>
          </div>
          
          <div className="flex items-center gap-8">
            {["Solutions", "Services", "Results", "Contact"].map((item) => (
              <a 
                key={item}
                href={`#${item.toLowerCase()}`} 
                className="text-muted hover:text-foreground transition-colors text-sm"
              >
                {item}
              </a>
            ))}
          </div>
          
          <div className="text-muted text-sm">
            © {new Date().getFullYear()} Motion Consulting AI
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <LogoCloud />
      <CodeAnimation />
      <ProblemSection />
      <SolutionSection />
      <ServicesSection />
      <TestimonialsSection />
      <CTASection />
      <Footer />
    </main>
  );
}
