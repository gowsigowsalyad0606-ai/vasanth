import React, { useState } from 'react';
import { Mail, Phone, MapPin, ExternalLink, CheckCircle, Send } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }
    
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length === 0) {
      console.log('Form submitted:', formData);
      setIsSubmitted(true);
      setFormData({
        name: '',
        email: '',
        message: ''
      });
      setErrors({});
      
      setTimeout(() => setIsSubmitted(false), 5000);
    } else {
      setErrors(newErrors);
    }
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'vasanthakumar3300@gmail.com',
      href: 'mailto:vasanthakumar3300@gmail.com'
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '9080274402',
      href: 'tel:+919080274402'
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Salem, Tamil Nadu',
      href: null
    },
    {
      icon: ExternalLink,
      label: 'Behance',
      value: 'www.behance.net/vasanthakumarvijay',
      href: 'https://www.behance.net/vasanthakumarvijay'
    }
  ];

  return (
    <section id="contact" className="py-20 px-6 bg-secondary/30">
      <div className="container mx-auto max-w-6xl">
        <h2 className="section-title text-center mb-16">Get In Touch</h2>
        
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <h3 className="text-3xl font-bold text-white mb-4">
                Let's Create Something Amazing Together
              </h3>
              <p className="text-gray-300 text-lg mb-8">
                I'm always interested in hearing about new projects and opportunities. 
                Whether you have a question or just want to say hi, feel free to reach out!
              </p>
            </div>

            {/* Contact Details */}
            <div className="space-y-4 animate-slide-up">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;
                const Content = item.href ? 'a' : 'div';
                const contentProps = item.href 
                  ? { href: item.href, target: '_blank', rel: 'noopener noreferrer' }
                  : {};
                
                return (
                  <Content
                    key={item.label}
                    {...contentProps}
                    className="flex items-center gap-4 p-4 bg-primary/50 border border-accent/20 rounded-lg card-hover"
                  >
                    <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Icon size={24} className="text-accent" />
                    </div>
                    <div>
                      <p className="text-accent text-sm font-medium mb-1">{item.label}</p>
                      <p className="text-white font-medium">{item.value}</p>
                    </div>
                  </Content>
                );
              })}
            </div>
          </div>

          {/* Contact Form */}
          <div className="animate-slide-up">
            {isSubmitted ? (
              <div className="bg-primary border border-accent/20 rounded-xl p-8 text-center">
                <div className="w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle size={32} className="text-accent" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Message Sent!</h3>
                <p className="text-gray-300">
                  Thank you for your message! I'll get back to you as soon as possible.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-primary border border-accent/20 rounded-xl p-8">
                <h3 className="text-2xl font-bold text-white mb-6">Send Me a Message</h3>
                
                <div className="space-y-6">
                  <div>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your Name"
                      className={`w-full px-4 py-3 bg-secondary/50 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent transition-colors ${
                        errors.name ? 'border-red-500' : 'border-accent/20'
                      }`}
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Your Email"
                      className={`w-full px-4 py-3 bg-secondary/50 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent transition-colors ${
                        errors.email ? 'border-red-500' : 'border-accent/20'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Your Message"
                      rows={5}
                      className={`w-full px-4 py-3 bg-secondary/50 border rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-accent transition-colors resize-none ${
                        errors.message ? 'border-red-500' : 'border-accent/20'
                      }`}
                    />
                    {errors.message && (
                      <p className="text-red-500 text-sm mt-1">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="btn-primary w-full flex items-center justify-center gap-2"
                  >
                    <Send size={18} />
                    Send Message
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
