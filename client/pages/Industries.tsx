import Navigation from "@/components/Navigation";
import FloatingContact from "@/components/FloatingContact";
import Industries from "@/components/sections/Industries";

export default function IndustriesPage() {
  return (
    <div className="min-h-screen">
      <Navigation />

      <main>
        {/* Page Header */}
        <section className="bg-gradient-to-r from-[#105399] to-[#33BDFF] py-20">
          <div className="max-w-7xl mx-auto px-4 text-center text-white">
            <h1 className="text-5xl font-bold mb-6">Industries We Serve</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Delivering specialized engineering solutions across diverse
              industry sectors with proven expertise and innovation.
            </p>
          </div>
        </section>

        {/* Industries Content */}
        <Industries />

        {/* Case Studies Preview */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold text-[#183351] mb-6">
              Featured Case Studies
            </h2>
            <p className="text-lg text-[#757F95] mb-12 max-w-3xl mx-auto">
              Explore some of our most impactful projects across different
              industries.
            </p>

            <div className="bg-gradient-to-r from-[#105399] to-[#33BDFF] rounded-3xl p-12 text-white">
              <h3 className="text-2xl font-bold mb-4">Industry Case Studies</h3>
              <p className="text-blue-100 mb-8 max-w-2xl mx-auto">
                Detailed case studies showcasing our industry expertise and
                successful project implementations will be available soon.
              </p>
              <button className="bg-white text-[#105399] hover:bg-gray-100 px-8 py-3 rounded-full font-semibold transition-all duration-300">
                View Case Studies
              </button>
            </div>
          </div>
        </section>
      </main>

      <FloatingContact />
    </div>
  );
}
