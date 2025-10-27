import Navigation from "@/components/Navigation";
import FloatingContact from "@/components/FloatingContact";
import ClientLogos from "@/components/sections/ClientLogos";

export default function Clients() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main>
        {/* Page Header */}
        <section className="bg-gradient-to-r from-[#105399] to-[#33BDFF] py-20">
          <div className="max-w-7xl mx-auto px-4 text-center text-white">
            <h1 className="text-5xl font-bold mb-6">Our Clients</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Trusted by leading organizations across industries who rely on our
              engineering excellence and proven track record.
            </p>
          </div>
        </section>

        {/* Client Logos */}
        <ClientLogos />

        {/* Testimonials Section */}
        <section className="py-20 bg-[#F6F6F6]">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-[#183351] mb-6">
                What Our Clients Say
              </h2>
              <p className="text-lg text-[#757F95] max-w-3xl mx-auto">
                Don't just take our word for it. Here's what our valued clients
                have to say about working with NVCTS.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="text-[#33BDFF] text-6xl mb-4">"</div>
                <p className="text-[#757F95] mb-6 leading-relaxed">
                  NVCTS delivered exceptional engineering solutions that
                  exceeded our expectations. Their professional approach and
                  attention to detail made all the difference.
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-[#33BDFF] rounded-full flex items-center justify-center text-white font-bold">
                    JD
                  </div>
                  <div>
                    <div className="font-semibold text-[#183351]">John Doe</div>
                    <div className="text-sm text-[#757F95]">CEO, Tech Corp</div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="text-[#33BDFF] text-6xl mb-4">"</div>
                <p className="text-[#757F95] mb-6 leading-relaxed">
                  Outstanding project management and technical expertise. NVCTS
                  completed our infrastructure project on time and within
                  budget.
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-[#105399] rounded-full flex items-center justify-center text-white font-bold">
                    SM
                  </div>
                  <div>
                    <div className="font-semibold text-[#183351]">
                      Sarah Miller
                    </div>
                    <div className="text-sm text-[#757F95]">
                      Director, Energy Plus
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <div className="text-[#33BDFF] text-6xl mb-4">"</div>
                <p className="text-[#757F95] mb-6 leading-relaxed">
                  Their innovative approach to solving complex engineering
                  challenges has made them our preferred partner for all major
                  projects.
                </p>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-[#33BDFF] rounded-full flex items-center justify-center text-white font-bold">
                    RK
                  </div>
                  <div>
                    <div className="font-semibold text-[#183351]">
                      Raj Kumar
                    </div>
                    <div className="text-sm text-[#757F95]">
                      GM, Manufacturing Ltd
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Partnership CTA */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <div className="bg-gradient-to-r from-[#105399] to-[#33BDFF] rounded-3xl p-12 text-white">
              <h3 className="text-3xl font-bold mb-4">
                Join Our Family of Satisfied Clients
              </h3>
              <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
                Ready to experience the NVCTS difference? Let's discuss how we
                can help you achieve your engineering goals.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-white text-[#105399] hover:bg-gray-100 px-8 py-3 rounded-full font-semibold transition-all duration-300">
                  Start Your Project
                </button>
                <button className="border border-white text-white hover:bg-white hover:text-[#105399] px-8 py-3 rounded-full font-semibold transition-all duration-300">
                  Schedule Consultation
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <FloatingContact />
    </div>
  );
}
