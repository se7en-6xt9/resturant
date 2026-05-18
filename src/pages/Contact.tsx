import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export function Contact() {
  const [status, setStatus] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate sending message
    setStatus('Sending...');
    setTimeout(() => {
      setStatus('Message sent successfully! We will get back to you soon.');
    }, 1500);
  };

  return (
    <div className="min-h-screen py-16 bg-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-coffee-900 mb-4">Get in Touch</h1>
          <p className="text-lg text-coffee-800/70 max-w-2xl mx-auto">
            Have questions about our menu, catering, or just want to say hi? We'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Contact Info */}
          <div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-cream-100 mb-8 space-y-8">
              <div className="flex flex-col gap-4">
                <h3 className="font-serif text-2xl font-bold text-coffee-900">Contact Information</h3>
                
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-coffee-100 text-coffee-700 rounded-full">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-coffee-900">Phone</p>
                    <p className="text-coffee-600 font-mono mt-1">939XXXXX83</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-coffee-100 text-coffee-700 rounded-full">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-coffee-900">Email</p>
                    <p className="text-coffee-600 mt-1">ayxxxxxxxxxxxxc@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-3 bg-coffee-100 text-coffee-700 rounded-full">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <p className="font-semibold text-coffee-900">Location</p>
                    <p className="text-coffee-600 mt-1 pb-1">123 Coffee Street, Beanville</p>
                    <p className="text-coffee-600">New York, NY 10001</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="h-64 rounded-2xl overflow-hidden bg-cream-200 border border-cream-100 flex items-center justify-center">
              <span className="text-coffee-600 font-medium bg-cream-50/80 px-4 py-2 rounded-lg backdrop-blur-sm">Interactive Map</span>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-cream-100">
            <h3 className="font-serif text-2xl font-bold text-coffee-900 mb-6">Send a Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-coffee-800 mb-2">Name</label>
                <input
                  required
                  type="text"
                  className="w-full px-4 py-3 rounded-xl border border-cream-200 bg-cream-50 focus:outline-none focus:ring-2 focus:ring-coffee-400 text-coffee-900"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-coffee-800 mb-2">Email</label>
                <input
                  required
                  type="email"
                  className="w-full px-4 py-3 rounded-xl border border-cream-200 bg-cream-50 focus:outline-none focus:ring-2 focus:ring-coffee-400 text-coffee-900"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-coffee-800 mb-2">Message</label>
                <textarea
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl border border-cream-200 bg-cream-50 focus:outline-none focus:ring-2 focus:ring-coffee-400 text-coffee-900 resize-none"
                  placeholder="How can we help?"
                />
              </div>
              
              {status && (
                <div className={`p-4 rounded-lg text-sm ${status.includes('successfully') ? 'bg-green-50 text-green-700' : 'bg-coffee-100 text-coffee-800'}`}>
                  {status}
                </div>
              )}

              <button
                type="submit"
                className="w-full py-4 bg-coffee-800 text-cream-50 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-coffee-700 transition"
              >
                <Send size={18} /> Send Message
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}
