import Navigation from "@/components/Navigation";
import FloatingContact from "@/components/FloatingContact";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import ProductsServices from "@/components/sections/ProductsServices";
import Expertise from "@/components/sections/Expertise";
import Portfolio from "@/components/sections/Portfolio";
import Industries from "@/components/sections/Industries";
import ClientLogos from "@/components/sections/ClientLogos";
import ContactForm from "@/components/sections/ContactForm";

export default function Index() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main>
        <Hero />
        <About />
        <Services />
        <ProductsServices />
        <Expertise />
        <Portfolio />
        <Industries />
        <ClientLogos />
        <ContactForm />
      </main>

      <FloatingContact />

      {/* Footer */}
      <footer className="bg-[#183351] text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            {/* Company Info */}
            <div>
              <div className="flex items-center space-x-2 mb-6">
                <div className="w-10 h-10 bg-[#33BDFF] rounded-lg flex items-center justify-center relative">
                  <div className="w-6 h-6 bg-white rounded-full relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-4 h-4 bg-[#33BDFF] rounded-full relative">
                        <div className="absolute -top-1 -left-1 w-2 h-2 bg-[#33BDFF] rounded-full opacity-60"></div>
                        <div className="absolute -top-1 -right-1 w-2 h-2 bg-[#33BDFF] rounded-full opacity-60"></div>
                        <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-[#33BDFF] rounded-full opacity-60"></div>
                        <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-[#33BDFF] rounded-full opacity-60"></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="font-bold text-xl">JMD INFINITY LINKS</div>
                  <div className="text-xs text-gray-400">Private Limited</div>
                </div>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed mb-4">
                Professional infrastructure solutions company specializing in
                construction, CCTV security systems, street lighting, and solar
                energy projects. Building tomorrow's infrastructure today.
              </p>
              <div className="flex space-x-4">
                <a
                  href="https://facebook.com/jmdinfinitylinks"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 bg-[#33BDFF] rounded-full flex items-center justify-center hover:bg-[#105399] transition-colors"
                >
                  <svg
                    className="w-4 h-4 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
                <a
                  href="https://instagram.com/jmdinfinitylinks"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 bg-[#33BDFF] rounded-full flex items-center justify-center hover:bg-[#105399] transition-colors"
                >
                  <svg
                    className="w-4 h-4 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.435-3.378-1.378-.93-.943-1.378-2.081-1.378-3.378s.435-2.448 1.378-3.378c.943-.93 2.081-1.378 3.378-1.378s2.448.435 3.378 1.378c.93.943 1.378 2.081 1.378 3.378s-.435 2.448-1.378 3.378c-.943.93-2.081 1.378-3.378 1.378zm7.622 0c-1.297 0-2.448-.435-3.378-1.378-.93-.943-1.378-2.081-1.378-3.378s.435-2.448 1.378-3.378c.943-.93 2.081-1.378 3.378-1.378s2.448.435 3.378 1.378c.93.943 1.378 2.081 1.378 3.378s-.435 2.448-1.378 3.378c-.943.93-2.081 1.378-3.378 1.378z" />
                  </svg>
                </a>
                <a
                  href="https://twitter.com/jmdinfinitylinks"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 bg-[#33BDFF] rounded-full flex items-center justify-center hover:bg-[#105399] transition-colors"
                >
                  <svg
                    className="w-4 h-4 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-lg mb-6">Quick Links</h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <a
                    href="/about"
                    className="text-gray-300 hover:text-[#33BDFF] transition-colors"
                  >
                    About Us
                  </a>
                </li>
                <li>
                  <a
                    href="/services"
                    className="text-gray-300 hover:text-[#33BDFF] transition-colors"
                  >
                    Our Services
                  </a>
                </li>
                <li>
                  <a
                    href="/industries"
                    className="text-gray-300 hover:text-[#33BDFF] transition-colors"
                  >
                    Industries
                  </a>
                </li>
                <li>
                  <a
                    href="/clients"
                    className="text-gray-300 hover:text-[#33BDFF] transition-colors"
                  >
                    Our Clients
                  </a>
                </li>
                <li>
                  <a
                    href="/contact"
                    className="text-gray-300 hover:text-[#33BDFF] transition-colors"
                  >
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-semibold text-lg mb-6">Our Services</h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <span className="text-gray-300">Construction Projects</span>
                </li>
                <li>
                  <span className="text-gray-300">CCTV Security Systems</span>
                </li>
                <li>
                  <span className="text-gray-300">Street Lighting</span>
                </li>
                <li>
                  <span className="text-gray-300">Solar Energy Solutions</span>
                </li>
                <li>
                  <span className="text-gray-300">Project Management</span>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="font-semibold text-lg mb-6">Contact Info</h4>
              <div className="space-y-3 text-sm">
                <div className="text-gray-300">
                  <div className="font-medium text-white mb-1">Address</div>
                  1266 sector 4,Ext
                  <br />
                  Rohtak 124001, Haryana
                </div>
                <div className="text-gray-300">
                  <div className="font-medium text-white mb-1">Phone</div>
                  +91 7419193002
                </div>
                <div className="text-gray-300">
                  <div className="font-medium text-white mb-1">Email</div>
                  jmdinfinitylinks@gmail.com
                </div>
                <div className="text-gray-300">
                  <div className="font-medium text-white mb-1">Website</div>
                  jmdil.in
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-700 mt-12 pt-8 text-center">
            <p className="text-gray-300 text-sm">
              © 2024 JMD Infinity Links Private Limited. All rights reserved. |
              Privacy Policy | Terms of Service
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
