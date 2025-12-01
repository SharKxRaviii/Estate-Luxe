import React, { useState, useEffect } from 'react';
import { MapPin, Phone, Mail, Clock } from "lucide-react";

// --- Animation Component (Same as HomePage) ---
const FadeIn = ({ children, delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = React.useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => setIsVisible(entry.isIntersecting));
    });
    if (domRef.current) observer.observe(domRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={domRef}
      className={`transition-all duration-1000 transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// --- Custom Components to replace shadcn/ui ---

const Input = ({ className, ...props }) => (
  <input
    className={`flex h-12 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    {...props}
  />
);

const Textarea = ({ className, ...props }) => (
  <textarea
    className={`flex min-h-[80px] w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ring-offset-white placeholder:text-slate-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
    {...props}
  />
);

const Button = ({ className, children, ...props }) => (
  <button
    className={`inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ${className}`}
    {...props}
  >
    {children}
  </button>
);

// --- Main Contact Component ---

const Contact = () => {
  const [submissionStatus, setSubmissionStatus] = useState(null); // 'success', 'loading', or null

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmissionStatus('loading');
    
    // Simulate API call
    setTimeout(() => {
      setSubmissionStatus('success');
      // Reset after a few seconds if desired
      setTimeout(() => setSubmissionStatus(null), 5000);
    }, 1500);
  };

  return (
    <div className="pt-0 min-h-screen bg-slate-50 relative font-sans text-slate-900 selection:bg-amber-700 selection:text-white">

      {/* HERO SECTION */}
      <div className="relative bg-slate-900 text-white py-32 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-overlay"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop')",
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>

        <div className="container relative mx-auto px-4 text-center z-10">
          <FadeIn>
            <div className='flex flex-col justify-center items-center'>
              <h1 className="font-serif rounded text-5xl font-medium text-white border-b-4 border-amber-500 mb-4">
                Get in Touch
              </h1>
              {/* <div className="w-16 h-1 bg-amber-500 mb-4"></div> */}
            </div>
            <p className="text-slate-300 text-lg md:text-lg max-w-2xl mx-auto font-light italic">
              We are here to help you find your perfect property. Reach out to us for
              any inquiries.
            </p>
          </FadeIn>
        </div>
      </div>

      {/* CONTACT SECTION */}
      <div className="container mx-auto px-4 md:px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

          {/* INFO COLUMN */}
          <div className="space-y-10">
            <FadeIn delay={100}>
              <div>
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                  Contact Information
                </h2>
                <div className="w-16 h-1 bg-amber-500 mb-8"></div>
                <p className="text-slate-600 mb-8 text-lg font-light leading-relaxed">
                  Our team is available 7 days a week to assist you. Visit our office or contact us via phone or email.
                </p>

                <div className="space-y-8">

                  {/* ADDRESS */}
                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg font-serif">Headquarters</h4>
                      <p className="text-slate-500 font-light">
                        123 Luxury Lane, Beverly Hills,<br />CA 90210, United States
                      </p>
                    </div>
                  </div>

                  {/* PHONE */}
                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <Phone className="w-6 h-6 text-white group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg font-serif">Phone</h4>
                      <p className="text-slate-500 font-light">+1 (555) 123-4567</p>
                      <p className="text-slate-500 font-light">+1 (555) 987-6543</p>
                    </div>
                  </div>

                  {/* EMAIL */}
                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <Mail className="w-6 h-6 text-white group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg font-serif">Email</h4>
                      <p className="text-slate-500 font-light">contact@estateluxe.com</p>
                      <p className="text-slate-500 font-light">support@estateluxe.com</p>
                    </div>
                  </div>

                  {/* HOURS */}
                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <Clock className="w-6 h-6 text-white group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg font-serif">Office Hours</h4>
                      <p className="text-slate-500 font-light">Mon - Fri: 9:00 AM - 6:00 PM</p>
                      <p className="text-slate-500 font-light">Sat - Sun: 10:00 AM - 4:00 PM</p>
                    </div>
                  </div>

                </div>
              </div>
            </FadeIn>
          </div>

          {/* FORM COLUMN */}
          <div className="relative">
            <FadeIn delay={200}>
              <div className="bg-white p-8 md:p-10 rounded-xl shadow-xl border border-slate-100">
                <h3 className="font-serif text-3xl font-bold text-slate-900 mb-2">
                  Send us a Message
                </h3>
                <p className="text-slate-500 mb-8 font-light">We will get back to you shortly.</p>

                {submissionStatus === 'success' && (
                  <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 text-emerald-700 rounded-lg flex items-center animate-in fade-in slide-in-from-top-2">
                    <span className="font-medium">Message sent successfully! We'll be in touch soon.</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">

                  {/* NAME ROW */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700">First Name</label>
                      <Input placeholder="John" required className="h-12" />
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-slate-700">Last Name</label>
                      <Input placeholder="Doe" required className="h-12" />
                    </div>
                  </div>

                  {/* EMAIL */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Email Address</label>
                    <Input type="email" placeholder="john@example.com" required className="h-12" />
                  </div>

                  {/* SUBJECT */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Subject</label>
                    <Input placeholder="Inquiry about..." className="h-12" />
                  </div>

                  {/* MESSAGE */}
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-slate-700">Message</label>
                    <Textarea
                      placeholder="How can we help you?"
                      className="min-h-[150px] text-base resize-none"
                      required
                    />
                  </div>

                  {/* SUBMIT BUTTON */}
                  <Button
                    type="submit"
                    className="w-full h-14 text-lg bg-amber-500 text-white hover:bg-amber-600 transition-all shadow-md hover:shadow-lg mt-2"
                    disabled={submissionStatus === 'loading'}
                  >
                    {submissionStatus === 'loading' ? 'Sending...' : 'Send Message'}
                  </Button>
                </form>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;