import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

const SocialIcons = {
  Facebook: () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
    </svg>
  ),
  Instagram: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  ),
  Twitter: () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.045 4.126H5.078z" />
    </svg>
  ),
  Linkedin: () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  ),
};

export default function Footer() {
  return (
    <footer className="bg-primary text-white pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Company Info */}
          <div className="space-y-6">
            <Link href="/" className="text-2xl font-clash font-bold">
              GRAPHIX<span className="text-accent-orange">WORLD</span>
            </Link>
            <p className="text-white/60 leading-relaxed">
              Premium signage and branding solutions in Ranchi, Jharkhand. 
              Transforming brands with 15+ years of industry excellence.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-accent-orange transition-colors">
                <SocialIcons.Facebook />
              </a>
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-accent-orange transition-colors">
                <SocialIcons.Instagram />
              </a>
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-accent-orange transition-colors">
                <SocialIcons.Twitter />
              </a>
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-accent-orange transition-colors">
                <SocialIcons.Linkedin />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4">
              {["Home", "About Us", "Portfolio", "Contact"].map((link) => (
                <li key={link}>
                  <Link 
                    href={`/${link.toLowerCase().replace(" ", "-")}`} 
                    className="text-white/60 hover:text-accent-orange transition-colors"
                  >
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6">Our Services</h4>
            <ul className="space-y-4">
              {[
                "Flex Printing",
                "3D Letters & Signage",
                "LED Signage",
                "ACP Boards",
                "Corporate Branding",
                "Event Branding"
              ].map((service) => (
                <li key={service}>
                  <Link 
                    href="/services" 
                    className="text-white/60 hover:text-accent-orange transition-colors"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-6">
            <h4 className="text-lg font-bold mb-6">Contact Us</h4>
            <div className="flex gap-4">
              <div className="p-2 rounded-full bg-white/5 h-fit text-accent-orange">
                <MapPin className="w-5 h-5" />
              </div>
              <p className="text-white/60">
                Main Road, Ranchi, <br /> Jharkhand, India - 834001
              </p>
            </div>
            <div className="flex gap-4">
              <div className="p-2 rounded-full bg-white/5 h-fit text-accent-orange">
                <Phone className="w-5 h-5" />
              </div>
              <p className="text-white/60">+91 91234 56789</p>
            </div>
            <div className="flex gap-4">
              <div className="p-2 rounded-full bg-white/5 h-fit text-accent-orange">
                <Mail className="w-5 h-5" />
              </div>
              <p className="text-white/60">contact@graphixworld.in</p>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-white/40 text-sm">
          <p>© {new Date().getFullYear()} Graphix World. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
