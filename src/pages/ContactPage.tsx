import { Mail, Phone, MapPin, Send } from 'lucide-react';
import { useState } from 'react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message. We will get back to you soon!');
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Hero Section */}
      <div className="bg-stone-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-cormorant text-5xl md:text-6xl tracking-wide uppercase text-center mb-4">
            Contact Us
          </h1>
          <p className="font-montserrat text-sm text-stone-300 text-center max-w-2xl mx-auto">
            We're here to help you plan your perfect escape
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div className="space-y-8">
            <div>
              <h2 className="font-cormorant text-3xl tracking-wide uppercase mb-6">
                Get in Touch
              </h2>
              <p className="font-montserrat text-sm text-stone-600 leading-relaxed">
                Whether you're planning a romantic getaway, a family vacation, or a special celebration, 
                our team is ready to assist you in creating unforgettable memories.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-stone-900 text-white p-3 rounded">
                  <Mail size={20} />
                </div>
                <div>
                  <h3 className="font-montserrat text-xs tracking-widest uppercase text-stone-400 mb-1">
                    Email
                  </h3>
                  <p className="font-montserrat text-sm text-stone-900">
                    reservations@mpho-editions.com
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-stone-900 text-white p-3 rounded">
                  <Phone size={20} />
                </div>
                <div>
                  <h3 className="font-montserrat text-xs tracking-widest uppercase text-stone-400 mb-1">
                    Phone
                  </h3>
                  <p className="font-montserrat text-sm text-stone-900">
                    +1 (555) 123-4567
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-stone-900 text-white p-3 rounded">
                  <MapPin size={20} />
                </div>
                <div>
                  <h3 className="font-montserrat text-xs tracking-widest uppercase text-stone-400 mb-1">
                    Address
                  </h3>
                  <p className="font-montserrat text-sm text-stone-900">
                    123 Luxury Avenue<br />
                    New York, NY 10001<br />
                    United States
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-stone-100 p-6 rounded">
              <h3 className="font-montserrat text-xs tracking-widest uppercase text-stone-400 mb-3">
                Office Hours
              </h3>
              <div className="space-y-2 font-montserrat text-sm text-stone-900">
                <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                <p>Saturday: 10:00 AM - 4:00 PM</p>
                <p>Sunday: Closed</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white border border-stone-200 p-8 rounded shadow-sm">
            <h2 className="font-cormorant text-3xl tracking-wide uppercase mb-6">
              Send a Message
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block font-montserrat text-xs tracking-widest uppercase text-stone-400 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full border border-stone-200 px-4 py-3 text-sm font-montserrat outline-none focus:border-stone-900 transition-colors"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block font-montserrat text-xs tracking-widest uppercase text-stone-400 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full border border-stone-200 px-4 py-3 text-sm font-montserrat outline-none focus:border-stone-900 transition-colors"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label className="block font-montserrat text-xs tracking-widest uppercase text-stone-400 mb-2">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full border border-stone-200 px-4 py-3 text-sm font-montserrat outline-none focus:border-stone-900 transition-colors"
                  placeholder="+1 (555) 123-4567"
                />
              </div>

              <div>
                <label className="block font-montserrat text-xs tracking-widest uppercase text-stone-400 mb-2">
                  Subject *
                </label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full border border-stone-200 px-4 py-3 text-sm font-montserrat outline-none focus:border-stone-900 transition-colors"
                  placeholder="Booking Inquiry"
                />
              </div>

              <div>
                <label className="block font-montserrat text-xs tracking-widest uppercase text-stone-400 mb-2">
                  Message *
                </label>
                <textarea
                  required
                  rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full border border-stone-200 px-4 py-3 text-sm font-montserrat outline-none focus:border-stone-900 transition-colors resize-none"
                  placeholder="Tell us about your inquiry..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-stone-900 text-white px-8 py-4 font-montserrat text-xs tracking-widest uppercase flex items-center justify-center gap-2 hover:bg-stone-800 transition-colors"
              >
                <Send size={16} />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
