"use client";

import { motion, type Variants } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Brain,
  ChartBar,
  Check,
  FileText,
  Headphones,
  Image,
  Mail,
  MessageSquare,
  Mic,
  PenTool,
  Play,
  Plug,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import Link from "next/link";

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
    transition: { staggerChildren: 0.1, delayChildren: 0.1 }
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
          {[
            { name: "Home", href: "/" },
            { name: "Services", href: "/services" },
            { name: "Results", href: "/#results" },
          ].map((item) => (
            <Link 
              key={item.name}
              href={item.href} 
              className="px-4 py-2 text-sm text-zinc-600 hover:text-foreground transition-colors rounded-lg hover:bg-black/5"
            >
              {item.name}
            </Link>
          ))}
        </div>
        <Link href="/#contact" className="btn-primary py-3 px-5 text-sm">
          Get Started
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </motion.nav>
  );
}

function Hero() {
  return (
    <section className="relative pt-40 pb-20 overflow-hidden">
      <div className="absolute inset-0 hero-gradient" />
      <div className="floating-shape w-[500px] h-[500px] bg-emerald-400/20 -top-32 -right-32 animate-pulse-slow" />
      
      <div className="relative max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-600 text-sm font-medium mb-6">
            <Sparkles className="w-3.5 h-3.5" />
            Our Services
          </span>
          
          <h1 className="text-5xl md:text-7xl font-bold leading-[1.1] mb-6">
            AI Solutions That
            <br />
            <span className="gradient-text">Drive Growth</span>
          </h1>
          
          <p className="text-xl text-zinc-600 max-w-2xl mb-10 leading-relaxed">
            Transform your business with cutting-edge AI automation, intelligent agents, 
            and predictive analytics designed to save time and double your revenue.
          </p>

          <div className="flex flex-wrap gap-4">
            <a href="#automation" className="btn-primary">
              Explore Solutions
              <ArrowRight className="w-5 h-5" />
            </a>
            <Link href="/#contact" className="btn-outline">
              Book a Consultation
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ServiceCategory({ 
  id, 
  badge, 
  title, 
  subtitle,
  services,
  dark = false 
}: { 
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  services: Array<{
    icon: React.ElementType;
    title: string;
    description: string;
    features: string[];
  }>;
  dark?: boolean;
}) {
  return (
    <section id={id} className={`py-24 ${dark ? 'bg-zinc-950 text-white' : ''}`}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <span className={`inline-flex items-center gap-2 px-3 py-1.5 ${dark ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' : 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20'} border rounded-full text-sm font-medium mb-6`}>
            <Zap className="w-3.5 h-3.5" />
            {badge}
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">{title}</h2>
          <p className={`text-xl ${dark ? 'text-zinc-400' : 'text-zinc-600'} max-w-2xl`}>{subtitle}</p>
        </motion.div>

        <motion.div 
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, i) => (
            <motion.div
              key={i}
              variants={fadeIn}
              className={`group rounded-2xl p-8 hover-lift cursor-pointer ${dark ? 'bg-white/5 border border-white/10 hover:border-emerald-500/30' : 'bg-white border border-zinc-200 hover:border-emerald-500/50'}`}
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${dark ? 'bg-emerald-500/20' : 'bg-emerald-500'} group-hover:scale-110 transition-transform`}>
                <service.icon className={`w-7 h-7 ${dark ? 'text-emerald-400' : 'text-white'}`} />
              </div>
              <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
              <p className={`mb-6 leading-relaxed ${dark ? 'text-zinc-400' : 'text-zinc-600'}`}>{service.description}</p>
              <div className="space-y-2">
                {service.features.map((feature, j) => (
                  <div key={j} className="flex items-center gap-2">
                    <Check className={`w-4 h-4 ${dark ? 'text-emerald-400' : 'text-emerald-500'}`} />
                    <span className={`text-sm ${dark ? 'text-zinc-300' : 'text-zinc-700'}`}>{feature}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function VideoSection() {
  return (
    <section className="py-24 bg-zinc-50">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-600 text-sm font-medium mb-6">
            <Play className="w-3.5 h-3.5" />
            See It In Action
          </span>
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Watch Our AI <span className="gradient-text">Transform</span> Operations
          </h2>
          <p className="text-xl text-zinc-600 max-w-2xl mx-auto">
            See how our specialized AI tools automate workflows and deliver results in real-time.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative aspect-video bg-zinc-900 rounded-3xl overflow-hidden group cursor-pointer"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
              <Play className="w-8 h-8 text-emerald-500 ml-1" />
            </div>
          </div>
          <div className="absolute bottom-8 left-8 right-8">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 border border-white/20">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center">
                  <Bot className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-white font-semibold">AI Automation Demo</div>
                  <div className="text-zinc-400 text-sm">Watch how we automate business operations</div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function CTASection() {
  return (
    <section className="py-32 bg-zinc-950 relative overflow-hidden">
      <div className="absolute inset-0 green-glow" />
      
      <div className="relative max-w-4xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-8">
            Ready to Transform
            <br />
            <span className="gradient-text-dark">Your Business?</span>
          </h2>
          
          <p className="text-xl text-zinc-400 mb-12 max-w-2xl mx-auto">
            Join hundreds of businesses already saving time and doubling revenue with AI automation.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="mailto:hello@motionconsultingai.com" className="btn-dark">
              Start Your AI Journey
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
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-12 border-t border-zinc-200">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-lg font-bold">Motion AI</span>
          </Link>
          
          <div className="flex items-center gap-8">
            {["Home", "Services", "Results", "Contact"].map((item) => (
              <Link 
                key={item}
                href={item === "Home" ? "/" : item === "Services" ? "/services" : `/#${item.toLowerCase()}`} 
                className="text-zinc-600 hover:text-foreground transition-colors text-sm"
              >
                {item}
              </Link>
            ))}
          </div>
          
          <div className="text-zinc-500 text-sm">
            © {new Date().getFullYear()} Motion Consulting AI
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function ServicesPage() {
  const automationServices = [
    {
      icon: Users,
      title: "Client Onboarding Automation",
      description: "Streamline your customer onboarding process with intelligent automation workflows.",
      features: ["Automated welcome sequences", "Document collection", "Progress tracking"],
    },
    {
      icon: Plug,
      title: "CRM Integrations",
      description: "Connect and automate your customer relationship management systems.",
      features: ["Data synchronization", "Automated lead routing", "Custom workflows"],
    },
    {
      icon: FileText,
      title: "Business Process Automation",
      description: "Automate document processing, form filling, email responses, and ticket triage.",
      features: ["Document processing", "Form automation", "Ticket triage"],
    },
  ];

  const agentServices = [
    {
      icon: Headphones,
      title: "Agentic Voice Agents",
      description: "Intelligent voice assistants that handle customer inquiries and support calls.",
      features: ["Natural conversations", "24/7 availability", "Custom training"],
    },
    {
      icon: MessageSquare,
      title: "Client-Facing AI Assistants",
      description: "Custom GPT-style AI agents for websites, CRMs, or customer service workflows.",
      features: ["Voice & chatbots", "Website integration", "Custom knowledge base"],
    },
    {
      icon: Brain,
      title: "Internal AI Agents",
      description: "Private agents trained on your Notion, Slack, Google Drive, or CRM data.",
      features: ["Data privacy", "Custom training", "Workflow integration"],
    },
  ];

  const analyticsServices = [
    {
      icon: ChartBar,
      title: "Predictive Analytics",
      description: "Build models to predict customer churn, lifetime value, inventory needs, or sales forecasting.",
      features: ["Customer insights", "Sales forecasting", "Risk assessment"],
    },
    {
      icon: Target,
      title: "AI-Powered Lead Scoring",
      description: "Automatically rank inbound leads and generate AI sales follow-ups.",
      features: ["Lead prioritization", "Automated follow-ups", "Performance tracking"],
    },
  ];

  const contentServices = [
    {
      icon: Mail,
      title: "AI Email Campaigns",
      description: "Personalized email marketing campaigns powered by artificial intelligence.",
      features: ["Personalization", "A/B testing", "Performance optimization"],
    },
    {
      icon: PenTool,
      title: "Generative Content Creation",
      description: "AI that generates blogs, social posts, email drafts, product descriptions, or personalized offers.",
      features: ["Blog content", "Social media", "Marketing copy"],
    },
  ];

  const specializedServices = [
    {
      icon: Image,
      title: "Custom Computer Vision",
      description: "Image classification and object detection for manufacturing defects or packaging.",
      features: ["Quality control", "Defect detection", "Automated inspection"],
    },
    {
      icon: Mic,
      title: "Voice AI & Transcription",
      description: "Automatically transcribe, summarize, and route customer calls.",
      features: ["Call transcription", "Summary generation", "Smart routing"],
    },
  ];

  return (
    <main>
      <Navigation />
      <Hero />
      
      <ServiceCategory
        id="automation"
        badge="AI Automation"
        title="Automate Everything"
        subtitle="Streamline your business processes with intelligent automation that works around the clock."
        services={automationServices}
      />
      
      <ServiceCategory
        id="agents"
        badge="AI Agents & Assistants"
        title="Intelligent AI Agents"
        subtitle="Deploy custom AI agents that understand your business and serve your customers."
        services={agentServices}
        dark
      />
      
      <ServiceCategory
        id="analytics"
        badge="Analytics & Intelligence"
        title="Data-Driven Decisions"
        subtitle="Harness the power of AI to predict outcomes and optimize performance."
        services={analyticsServices}
      />
      
      <ServiceCategory
        id="content"
        badge="Content & Communication"
        title="AI-Powered Content"
        subtitle="Generate personalized content and campaigns that convert."
        services={contentServices}
        dark
      />
      
      <ServiceCategory
        id="specialized"
        badge="Specialized AI Tools"
        title="Advanced AI Solutions"
        subtitle="Cutting-edge AI for specialized business needs."
        services={specializedServices}
      />
      
      <VideoSection />
      <CTASection />
      <Footer />
    </main>
  );
}
