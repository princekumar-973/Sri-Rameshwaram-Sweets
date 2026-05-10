import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/Button";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Contact() {
  return (
    <div className="bg-cream pt-10 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Contact Us" subtitle="We'd love to hear from you" />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-12">
          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-3xl font-bold text-brand-red mb-8">Get in Touch</h3>
            <div className="space-y-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6 text-brand-red-dark" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground text-lg mb-1">Our Store</h4>
                  <p className="text-foreground/70">
                    <a href="https://share.google/HxYc6YiqeyChD1cv7" target="_blank" rel="noopener noreferrer" className="hover:text-brand-red transition-colors">
                      Sri Rameshwaram Sweets<br />View on Google Maps
                    </a>
                  </p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center shrink-0">
                  <Phone className="w-6 h-6 text-brand-red-dark" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground text-lg mb-1">Phone / WhatsApp</h4>
                  <p className="text-foreground/70">+91 99734 03456</p>
                </div>
              </div>

              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6 text-brand-red-dark" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground text-lg mb-1">Email</h4>
                  <p className="text-foreground/70">hello@srirameshwaram.com<br />orders@srirameshwaram.com</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gold/20 rounded-full flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6 text-brand-red-dark" />
                </div>
                <div>
                  <h4 className="font-bold text-foreground text-lg mb-1">Store Hours</h4>
                  <p className="text-foreground/70">Monday - Sunday<br />8:00 AM - 10:00 PM</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Contact Form */}
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gold/10">
            <h3 className="font-serif text-2xl font-bold text-brand-red mb-6">Send us a Message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-foreground/80 mb-2">First Name</label>
                  <input type="text" className="w-full bg-cream px-4 py-3 rounded-lg border border-gold/30 focus:outline-none focus:ring-2 focus:ring-saffron" placeholder="John" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground/80 mb-2">Last Name</label>
                  <input type="text" className="w-full bg-cream px-4 py-3 rounded-lg border border-gold/30 focus:outline-none focus:ring-2 focus:ring-saffron" placeholder="Doe" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-foreground/80 mb-2">Email Address</label>
                <input type="email" className="w-full bg-cream px-4 py-3 rounded-lg border border-gold/30 focus:outline-none focus:ring-2 focus:ring-saffron" placeholder="john@example.com" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-foreground/80 mb-2">Subject</label>
                <select className="w-full bg-cream px-4 py-3 rounded-lg border border-gold/30 focus:outline-none focus:ring-2 focus:ring-saffron text-foreground">
                  <option>General Inquiry</option>
                  <option>Bulk Order</option>
                  <option>Feedback</option>
                  <option>Franchise</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-foreground/80 mb-2">Message</label>
                <textarea rows={4} className="w-full bg-cream px-4 py-3 rounded-lg border border-gold/30 focus:outline-none focus:ring-2 focus:ring-saffron" placeholder="How can we help you?"></textarea>
              </div>
              
              <Button type="submit" variant="primary" className="w-full">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
