import Navigation from "@/components/Navigation";
import FloatingContact from "@/components/FloatingContact";
import ContactForm from "@/components/sections/ContactForm";

export default function Contact() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main>
        {/* Page Header */}
        <section className="bg-gradient-to-r from-[#105399] to-[#33BDFF] py-20">
          <div className="max-w-7xl mx-auto px-4 text-center text-white">
            <h1 className="text-5xl font-bold mb-6">Contact Us</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Ready to start your next engineering project? Get in touch with
              our team of experts today.
            </p>
          </div>
        </section>

        {/* Contact Form */}
        <ContactForm />

        {/* Map Section Placeholder */}
        <section className="py-20 bg-[#F6F6F6]">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-[#183351] mb-6">
                Find Us
              </h2>
              <p className="text-lg text-[#757F95] max-w-3xl mx-auto">
                Visit our office or reach out through any of our communication
                channels.
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-xl overflow-hidden">
              {/* Map Placeholder */}
              <div className="h-96 bg-gradient-to-br from-[#105399] to-[#33BDFF] flex items-center justify-center">
                <div className="text-center text-white">
                  <div className="w-16 h-16 bg-white/20 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <div className="w-8 h-8 bg-[#FFE066] rounded-full"></div>
                  </div>
                  <h3 className="text-xl font-semibold mb-2">
                    Interactive Map
                  </h3>
                  <p className="text-blue-100">
                    Location map will be integrated here
                  </p>
                  <p className="text-sm text-blue-100 mt-2">
                    123 Business District, Mumbai, Maharashtra 400001
                  </p>
                </div>
              </div>

              {/* Office Information */}
              <div className="p-8">
                <div className="grid md:grid-cols-3 gap-8">
                  <div className="text-center">
                    <h4 className="font-semibold text-[#183351] mb-2">
                      Office Hours
                    </h4>
                    <p className="text-[#757F95] text-sm">
                      Monday - Friday: 9:00 AM - 6:00 PM
                    </p>
                    <p className="text-[#757F95] text-sm">
                      Saturday: 9:00 AM - 2:00 PM
                    </p>
                    <p className="text-[#757F95] text-sm">Sunday: Closed</p>
                  </div>
                  <div className="text-center">
                    <h4 className="font-semibold text-[#183351] mb-2">
                      Emergency Support
                    </h4>
                    <p className="text-[#757F95] text-sm">
                      24/7 Emergency Line:
                    </p>
                    <p className="text-[#33BDFF] font-semibold">
                      +91 7419193002
                    </p>
                  </div>
                  <div className="text-center">
                    <h4 className="font-semibold text-[#183351] mb-2">
                      Regional Offices
                    </h4>
                    <p className="text-[#757F95] text-sm">Delhi • Bangalore</p>
                    <p className="text-[#757F95] text-sm">Pune • Chennai</p>
                     <p className="text-[#757F95] text-sm">Pune • Rohtak</p>

                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <FloatingContact />
    </div>
  );
}
