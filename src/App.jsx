import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion';
import { Sparkles, Code2, Smartphone, Brain, MessageSquare, Zap, TrendingUp, Palette, FileText, Share2, ArrowRight, Circle, Mail, User, Building, Phone, MessageCircle, Send, X } from 'lucide-react';

const App = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    phone: '',
    service: '',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll();
  
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setShowForm(false);
      setFormData({ name: '', email: '', company: '', phone: '', service: '', message: '' });
    }, 3000);
  };

  const services = [
    { icon: Code2, title: "Web Development", desc: "Crafting pixel-perfect experiences", value: "web-dev" },
    { icon: Code2, title: "Web Applications", desc: "Scalable full-stack solutions", value: "web-app" },
    { icon: Smartphone, title: "Mobile Apps", desc: "Native & cross-platform excellence", value: "mobile" },
    { icon: Brain, title: "AI API Integration", desc: "Intelligent system connectivity", value: "ai-api" },
    { icon: MessageSquare, title: "AI Chatbots", desc: "Conversational intelligence", value: "chatbot" },
    { icon: Zap, title: "Automation Systems", desc: "Streamlined workflow magic", value: "automation" },
    { icon: TrendingUp, title: "SEO", desc: "Data-driven visibility", value: "seo" },
    { icon: Palette, title: "Graphic Design", desc: "Visual storytelling", value: "design" },
    { icon: FileText, title: "Copywriting", desc: "Words that convert", value: "copywriting" },
    { icon: FileText, title: "Content Writing", desc: "Strategic narratives", value: "content" },
    { icon: Share2, title: "Social Media", desc: "Digital presence mastery", value: "social" }
  ];

  const process = [
    { num: "01", title: "Discovery", desc: "Understanding your vision and goals" },
    { num: "02", title: "Strategy", desc: "Crafting the perfect approach" },
    { num: "03", title: "Design", desc: "Creating beautiful experiences" },
    { num: "04", title: "Development", desc: "Building with precision" },
    { num: "05", title: "Launch", desc: "Delivering excellence" }
  ];

  return (
    <div ref={containerRef} className="bg-black text-white overflow-x-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <motion.div 
          className="absolute inset-0 opacity-30"
          style={{
            background: `radial-gradient(circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(168, 85, 247, 0.15), transparent 50%)`
          }}
        />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-fuchsia-600/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      {/* Contact Form Modal */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={() => !formSubmitted && setShowForm(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 50 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900 rounded-3xl border border-purple-500/30 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {!formSubmitted ? (
                <>
                  {/* Close Button */}
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setShowForm(false)}
                    className="absolute top-6 right-6 w-10 h-10 rounded-full bg-purple-500/20 hover:bg-purple-500/30 flex items-center justify-center transition-colors z-10"
                  >
                    <X className="w-5 h-5 text-purple-300" />
                  </motion.button>

                  {/* Form Header */}
                  <div className="p-8 md:p-12 border-b border-purple-500/20">
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.1 }}
                    >
                      <h2 className="text-4xl md:text-5xl font-black mb-4 bg-gradient-to-r from-purple-400 via-pink-400 to-fuchsia-400 bg-clip-text text-transparent">
                        Let's Create Magic
                      </h2>
                      <p className="text-gray-400 text-lg">Tell us about your vision and we'll bring it to life</p>
                    </motion.div>
                  </div>

                  {/* Form Body */}
                  <div className="p-8 md:p-12">
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div className="grid md:grid-cols-2 gap-6">
                        {/* Name Field */}
                        <motion.div
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.2 }}
                          className="space-y-2"
                        >
                          <label className="text-sm font-medium text-purple-300 flex items-center gap-2">
                            <User className="w-4 h-4" />
                            Full Name
                          </label>
                          <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-purple-500/30 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all text-white placeholder-gray-500"
                            placeholder="John Doe"
                          />
                        </motion.div>

                        {/* Email Field */}
                        <motion.div
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.3 }}
                          className="space-y-2"
                        >
                          <label className="text-sm font-medium text-purple-300 flex items-center gap-2">
                            <Mail className="w-4 h-4" />
                            Email Address
                          </label>
                          <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            required
                            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-purple-500/30 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all text-white placeholder-gray-500"
                            placeholder="john@example.com"
                          />
                        </motion.div>

                        {/* Company Field */}
                        <motion.div
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.4 }}
                          className="space-y-2"
                        >
                          <label className="text-sm font-medium text-purple-300 flex items-center gap-2">
                            <Building className="w-4 h-4" />
                            Company Name
                          </label>
                          <input
                            type="text"
                            name="company"
                            value={formData.company}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-purple-500/30 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all text-white placeholder-gray-500"
                            placeholder="Your Company (Optional)"
                          />
                        </motion.div>

                        {/* Phone Field */}
                        <motion.div
                          initial={{ opacity: 0, x: 20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.5 }}
                          className="space-y-2"
                        >
                          <label className="text-sm font-medium text-purple-300 flex items-center gap-2">
                            <Phone className="w-4 h-4" />
                            Phone Number
                          </label>
                          <input
                            type="tel"
                            name="phone"
                            value={formData.phone}
                            onChange={handleInputChange}
                            className="w-full px-4 py-3 rounded-xl bg-white/5 border border-purple-500/30 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all text-white placeholder-gray-500"
                            placeholder="+1 (555) 000-0000"
                          />
                        </motion.div>
                      </div>

                      {/* Service Selection */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6 }}
                        className="space-y-2"
                      >
                        <label className="text-sm font-medium text-purple-300 flex items-center gap-2">
                          <Sparkles className="w-4 h-4" />
                          Service Needed
                        </label>
                        <select
                          name="service"
                          value={formData.service}
                          onChange={handleInputChange}
                          required
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-purple-500/30 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all text-white"
                        >
                          <option value="" className="bg-gray-900">Select a service...</option>
                          {services.map((service, i) => (
                            <option key={i} value={service.value} className="bg-gray-900">{service.title}</option>
                          ))}
                        </select>
                      </motion.div>

                      {/* Message Field */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7 }}
                        className="space-y-2"
                      >
                        <label className="text-sm font-medium text-purple-300 flex items-center gap-2">
                          <MessageCircle className="w-4 h-4" />
                          Project Details
                        </label>
                        <textarea
                          name="message"
                          value={formData.message}
                          onChange={handleInputChange}
                          required
                          rows={5}
                          className="w-full px-4 py-3 rounded-xl bg-white/5 border border-purple-500/30 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/20 transition-all text-white placeholder-gray-500 resize-none"
                          placeholder="Tell us about your project, goals, timeline, and any specific requirements..."
                        />
                      </motion.div>

                      {/* Submit Button */}
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8 }}
                      >
                        <motion.button
                          type="submit"
                          whileHover={{ scale: 1.02, boxShadow: '0 0 40px rgba(168, 85, 247, 0.5)' }}
                          whileTap={{ scale: 0.98 }}
                          className="w-full py-4 bg-gradient-to-r from-purple-600 via-pink-600 to-fuchsia-600 rounded-xl font-bold text-lg relative overflow-hidden group"
                        >
                          <span className="relative z-10 flex items-center justify-center gap-3">
                            Send Message
                            <motion.div
                              animate={{ x: [0, 5, 0] }}
                              transition={{ duration: 1.5, repeat: Infinity }}
                            >
                              <Send className="w-5 h-5" />
                            </motion.div>
                          </span>
                          <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-fuchsia-600 via-pink-600 to-purple-600"
                            initial={{ x: '100%' }}
                            whileHover={{ x: 0 }}
                            transition={{ duration: 0.3 }}
                          />
                        </motion.button>
                      </motion.div>
                    </form>
                  </div>
                </>
              ) : (
                // Success Message
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-12 md:p-20 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", damping: 10, stiffness: 100 }}
                    className="w-24 h-24 mx-auto mb-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center"
                  >
                    <Sparkles className="w-12 h-12 text-white" />
                  </motion.div>
                  <h3 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                    Message Sent!
                  </h3>
                  <p className="text-xl text-gray-400">
                    We'll get back to you within 24 hours.
                  </p>
                </motion.div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6">
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="mb-8"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="inline-block px-6 py-3 rounded-full border border-blue-500/30 bg-blue-500/5 backdrop-blur-sm mb-12"
            >
              <span className="text-blue-400 font-medium">✦ Welcome to the Future</span>
            </motion.div>
          </motion.div>

          <div className="mb-8">
            {['Ambra', 'Nex'].map((word, i) => (
              <motion.h1
                key={word}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 + i * 0.2 }}
                className="text-7xl md:text-9xl font-black tracking-tighter inline-block mr-6"
                style={{
                  background: 'linear-gradient(to bottom, #ffffff, #6b7280)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text'
                }}
              >
                {word}
              </motion.h1>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="space-y-4"
          >
            {['Where Innovation Meets', 'Intelligence'].map((line, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 1.4 + i * 0.2 }}
                className="text-2xl md:text-4xl text-gray-400 font-light"
              >
                {line}
              </motion.p>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 2 }}
            className="mt-16"
          >
            <motion.button
              onClick={() => setShowForm(true)}
              whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(168, 85, 247, 0.5)' }}
              whileTap={{ scale: 0.95 }}
              className="group px-12 py-5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full font-bold text-lg relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-3">
                Begin Your Journey
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <ArrowRight className="w-5 h-5" />
                </motion.div>
              </span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600"
                initial={{ x: '100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2.5 }}
            className="mt-24 text-gray-600"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="text-sm mb-2">Scroll to explore</div>
              <div className="w-px h-16 bg-gradient-to-b from-gray-600 to-transparent mx-auto" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 py-32">
        <div className="relative z-10 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1 }}
          >
            <motion.h2
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-5xl md:text-7xl font-bold mb-12 leading-tight"
            >
              We are <span className="italic text-blue-400">digital architects</span>,
              <br />crafting experiences that
              <br /><span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">transcend expectations</span>
            </motion.h2>

            {['Software excellence meets artificial intelligence.', 'Automation systems that think ahead.', 'Digital presence that resonates.'].map((text, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.2 }}
                className="text-xl md:text-2xl text-gray-400 mb-6 font-light"
              >
                {text}
              </motion.p>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Services Section */}
      <section className="relative min-h-screen py-32 px-6">
        <div className="relative z-10 max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-24"
          >
            <h2 className="text-5xl md:text-7xl font-bold mb-6">
              <span className="bg-gradient-to-r from-white via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Our Craft
              </span>
            </h2>
            <p className="text-xl text-gray-400">Eleven pillars of digital excellence</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="group relative p-8 rounded-2xl bg-gradient-to-br from-white/5 to-transparent backdrop-blur-sm border border-white/10 hover:border-purple-500/50 transition-all duration-500"
              >
                <motion.div
                  className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-600/0 to-pink-600/0 group-hover:from-purple-600/10 group-hover:to-pink-600/10 transition-all duration-500"
                />
                
                <div className="relative">
                  <motion.div
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="w-14 h-14 mb-6 rounded-xl bg-gradient-to-br from-purple-600/20 to-pink-600/20 flex items-center justify-center"
                  >
                    <service.icon className="w-7 h-7 text-purple-400" />
                  </motion.div>
                  <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                  <p className="text-gray-400">{service.desc}</p>
                </div>

                <motion.div
                  className="absolute top-4 right-4 w-2 h-2 rounded-full bg-purple-400"
                  animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="relative min-h-screen py-32 px-6">
        <div className="relative z-10 max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-24"
          >
            <h2 className="text-5xl md:text-7xl font-bold mb-6">
              The <span className="italic text-pink-400">Journey</span>
            </h2>
            <p className="text-xl text-gray-400">From vision to reality in five stages</p>
          </motion.div>

          <div className="space-y-8">
            {process.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                className="group"
              >
                <div className="flex items-center gap-8 p-8 rounded-2xl bg-gradient-to-r from-white/5 to-transparent backdrop-blur-sm border border-white/10 hover:border-pink-500/50 transition-all duration-500">
                  <motion.div
                    whileHover={{ scale: 1.2, rotate: 360 }}
                    transition={{ duration: 0.6 }}
                    className="flex-shrink-0 w-20 h-20 rounded-full bg-gradient-to-br from-purple-600/30 to-pink-600/30 flex items-center justify-center border border-pink-500/30"
                  >
                    <span className="text-3xl font-bold text-pink-400">{step.num}</span>
                  </motion.div>
                  <div className="flex-grow">
                    <h3 className="text-3xl font-bold mb-2">{step.title}</h3>
                    <p className="text-gray-400 text-lg">{step.desc}</p>
                  </div>
                  <motion.div
                    animate={{ x: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
                    className="flex-shrink-0 hidden md:block"
                  >
                    <ArrowRight className="w-8 h-8 text-pink-400/50" />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative min-h-screen flex items-center justify-center px-6 py-32">
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-6xl md:text-8xl font-black mb-8 leading-tight"
            >
              Ready to
              <br />
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Transform?
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-2xl text-gray-400 mb-16 font-light"
            >
              Let's create something extraordinary together
            </motion.p>

            <motion.button
              onClick={() => setShowForm(true)}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              whileHover={{ scale: 1.05, boxShadow: '0 0 60px rgba(168, 85, 247, 0.6)' }}
              whileTap={{ scale: 0.95 }}
              className="group px-16 py-6 bg-gradient-to-r from-purple-600 via-pink-600 to-fuchsia-600 rounded-full font-bold text-xl relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-3">
                Start Your Project
                <motion.div
                  animate={{ x: [0, 5, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                >
                  <Sparkles className="w-6 h-6" />
                </motion.div>
              </span>
            </motion.button>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.6 }}
              className="mt-16 text-gray-600"
            >
              <p>contact@novastacklabs.com</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-12 px-6 border-t border-white/10">
        <div className="relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            NovaStack Labs
          </div>
          <div className="text-gray-400 text-sm">
            © 2024 NovaStack Labs. Crafting digital excellence.
          </div>
          <div className="flex gap-6">
            {['Privacy', 'Terms', 'Contact'].map((link) => (
              <motion.a
                key={link}
                href="#"
                whileHover={{ y: -2, color: '#60a5fa' }}
                className="text-gray-400 text-sm transition-colors"
              >
                {link}
              </motion.a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;