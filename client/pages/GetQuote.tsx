import { useState } from "react";
import Navigation from "@/components/Navigation";
import FloatingContact from "@/components/FloatingContact";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle, Sun, Calculator, FileText, Phone } from "lucide-react";

export default function GetQuote() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Personal Information
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",

    // Project Details
    projectType: "",
    propertyType: "",
    roofType: "",
    roofArea: "",
    avgElectricityBill: "",
    energyRequirement: "",

    // Additional Details
    timeframe: "",
    budget: "",
    hasSubsidy: "",
    additionalRequirements: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const nextStep = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const steps = [
    { number: 1, title: "Personal Info", icon: <FileText size={20} /> },
    { number: 2, title: "Project Details", icon: <Calculator size={20} /> },
    { number: 3, title: "Requirements", icon: <Sun size={20} /> },
  ];

  const benefits = [
    "Free Site Survey & Assessment",
    "Customized Solar Solution Design",
    "Competitive Pricing & Financing Options",
    "Government Subsidy Assistance",
    "25-Year Performance Warranty",
    "Professional Installation & Commissioning",
    "Comprehensive AMC Support",
    "Net Metering Setup Assistance",
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <main>
        {/* Header */}
        <section className="bg-gradient-to-r from-[#105399] to-[#33BDFF] py-16">
          <div className="max-w-7xl mx-auto px-4 text-center text-white">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">
              Get Your Free Solar Quote
            </h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Take the first step towards energy independence. Get a
              personalized solar solution designed specifically for your needs
              with no obligation.
            </p>
          </div>
        </section>

        {/* Benefits Banner */}
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-[#183351] mb-4">
                What's Included in Your Quote
              </h2>
            </div>
            <div className="grid md:grid-cols-4 gap-6">
              {benefits.slice(0, 4).map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-center space-x-3 bg-[#F6F6F6] p-4 rounded-lg"
                >
                  <CheckCircle
                    className="text-[#33BDFF] flex-shrink-0"
                    size={20}
                  />
                  <span className="text-[#183351] font-medium text-sm">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quote Form */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-4">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Form Section */}
              <div className="lg:col-span-2">
                <div className="bg-white rounded-2xl shadow-xl p-8">
                  {/* Progress Steps */}
                  <div className="flex items-center justify-between mb-8">
                    {steps.map((step) => (
                      <div key={step.number} className="flex items-center">
                        <div
                          className={`w-12 h-12 rounded-full flex items-center justify-center ${
                            currentStep >= step.number
                              ? "bg-[#33BDFF] text-white"
                              : "bg-gray-200 text-gray-600"
                          }`}
                        >
                          {currentStep > step.number ? (
                            <CheckCircle size={20} />
                          ) : (
                            step.icon
                          )}
                        </div>
                        <div className="ml-3 hidden sm:block">
                          <div
                            className={`font-medium ${
                              currentStep >= step.number
                                ? "text-[#33BDFF]"
                                : "text-gray-600"
                            }`}
                          >
                            Step {step.number}
                          </div>
                          <div className="text-sm text-gray-600">
                            {step.title}
                          </div>
                        </div>
                        {step.number < steps.length && (
                          <div
                            className={`hidden sm:block w-16 h-1 mx-4 ${
                              currentStep > step.number
                                ? "bg-[#33BDFF]"
                                : "bg-gray-200"
                            }`}
                          />
                        )}
                      </div>
                    ))}
                  </div>

                  {isSubmitted && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-6 mb-8 text-center">
                      <CheckCircle
                        className="text-green-600 mx-auto mb-4"
                        size={48}
                      />
                      <h3 className="text-lg font-bold text-green-800 mb-2">
                        Quote Request Submitted!
                      </h3>
                      <p className="text-green-700">
                        Thank you for your interest! Our solar experts will
                        contact you within 24 hours with your personalized quote
                        and next steps.
                      </p>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Step 1: Personal Information */}
                    {currentStep === 1 && (
                      <div className="space-y-6">
                        <h3 className="text-2xl font-bold text-[#183351] mb-6">
                          Personal Information
                        </h3>

                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-[#183351] mb-2">
                              Full Name *
                            </label>
                            <Input
                              type="text"
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              placeholder="Enter your full name"
                              required
                              className="border-gray-300 focus:border-[#33BDFF]"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-[#183351] mb-2">
                              Phone Number *
                            </label>
                            <Input
                              type="tel"
                              name="phone"
                              value={formData.phone}
                              onChange={handleChange}
                              placeholder="Enter your phone number"
                              required
                              className="border-gray-300 focus:border-[#33BDFF]"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-[#183351] mb-2">
                            Email Address *
                          </label>
                          <Input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter your email address"
                            required
                            className="border-gray-300 focus:border-[#33BDFF]"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-[#183351] mb-2">
                            Property Address *
                          </label>
                          <Textarea
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            placeholder="Enter your complete address"
                            rows={3}
                            required
                            className="border-gray-300 focus:border-[#33BDFF]"
                          />
                        </div>

                        <div className="grid md:grid-cols-3 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-[#183351] mb-2">
                              City *
                            </label>
                            <Input
                              type="text"
                              name="city"
                              value={formData.city}
                              onChange={handleChange}
                              placeholder="City"
                              required
                              className="border-gray-300 focus:border-[#33BDFF]"
                            />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-[#183351] mb-2">
                              State *
                            </label>
                            <select
                              name="state"
                              value={formData.state}
                              onChange={handleChange}
                              required
                              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:border-[#33BDFF] focus:ring-1"
                            >
                              <option value="">Select State</option>
                              <option value="Haryana">Haryana</option>
                              <option value="Punjab">Punjab</option>
                              <option value="Delhi">Delhi</option>
                              <option value="Uttar Pradesh">
                                Uttar Pradesh
                              </option>
                              <option value="Rajasthan">Rajasthan</option>
                              <option value="Other">Other</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-[#183351] mb-2">
                              PIN Code *
                            </label>
                            <Input
                              type="text"
                              name="pincode"
                              value={formData.pincode}
                              onChange={handleChange}
                              placeholder="PIN Code"
                              required
                              className="border-gray-300 focus:border-[#33BDFF]"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Step 2: Project Details */}
                    {currentStep === 2 && (
                      <div className="space-y-6">
                        <h3 className="text-2xl font-bold text-[#183351] mb-6">
                          Project Details
                        </h3>

                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-[#183351] mb-2">
                              Project Type *
                            </label>
                            <select
                              name="projectType"
                              value={formData.projectType}
                              onChange={handleChange}
                              required
                              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:border-[#33BDFF] focus:ring-1"
                            >
                              <option value="">Select Project Type</option>
                              <option value="Residential Solar">
                                Residential Solar System
                              </option>
                              <option value="Commercial Solar">
                                Commercial Solar Installation
                              </option>
                              <option value="Industrial Solar">
                                Industrial Solar Project
                              </option>
                              <option value="Agricultural Solar">
                                Agricultural Solar Solutions
                              </option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-[#183351] mb-2">
                              Property Type *
                            </label>
                            <select
                              name="propertyType"
                              value={formData.propertyType}
                              onChange={handleChange}
                              required
                              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:border-[#33BDFF] focus:ring-1"
                            >
                              <option value="">Select Property Type</option>
                              <option value="Individual House">
                                Individual House
                              </option>
                              <option value="Apartment">Apartment</option>
                              <option value="Villa">Villa</option>
                              <option value="Office Building">
                                Office Building
                              </option>
                              <option value="Factory">Factory</option>
                              <option value="Warehouse">Warehouse</option>
                              <option value="Farm">Farm</option>
                            </select>
                          </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-[#183351] mb-2">
                              Roof Type *
                            </label>
                            <select
                              name="roofType"
                              value={formData.roofType}
                              onChange={handleChange}
                              required
                              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:border-[#33BDFF] focus:ring-1"
                            >
                              <option value="">Select Roof Type</option>
                              <option value="RCC (Concrete)">
                                RCC (Concrete)
                              </option>
                              <option value="Tin Sheet">Tin Sheet</option>
                              <option value="Tile Roof">Tile Roof</option>
                              <option value="Asbestos">Asbestos</option>
                              <option value="Ground Mount">Ground Mount</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-[#183351] mb-2">
                              Available Roof Area (sq ft)
                            </label>
                            <Input
                              type="number"
                              name="roofArea"
                              value={formData.roofArea}
                              onChange={handleChange}
                              placeholder="Enter roof area in sq ft"
                              className="border-gray-300 focus:border-[#33BDFF]"
                            />
                          </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-[#183351] mb-2">
                              Average Monthly Electricity Bill (₹) *
                            </label>
                            <select
                              name="avgElectricityBill"
                              value={formData.avgElectricityBill}
                              onChange={handleChange}
                              required
                              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:border-[#33BDFF] focus:ring-1"
                            >
                              <option value="">Select Bill Range</option>
                              <option value="₹0 - ₹2,000">₹0 - ₹2,000</option>
                              <option value="₹2,000 - ₹5,000">
                                ₹2,000 - ₹5,000
                              </option>
                              <option value="₹5,000 - ₹10,000">
                                ₹5,000 - ₹10,000
                              </option>
                              <option value="₹10,000 - ₹20,000">
                                ₹10,000 - ₹20,000
                              </option>
                              <option value="₹20,000+">₹20,000+</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-[#183351] mb-2">
                              Required System Capacity (kW)
                            </label>
                            <Input
                              type="number"
                              name="energyRequirement"
                              value={formData.energyRequirement}
                              onChange={handleChange}
                              placeholder="e.g., 5 kW"
                              className="border-gray-300 focus:border-[#33BDFF]"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Step 3: Additional Requirements */}
                    {currentStep === 3 && (
                      <div className="space-y-6">
                        <h3 className="text-2xl font-bold text-[#183351] mb-6">
                          Additional Requirements
                        </h3>

                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-sm font-medium text-[#183351] mb-2">
                              Installation Timeframe
                            </label>
                            <select
                              name="timeframe"
                              value={formData.timeframe}
                              onChange={handleChange}
                              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:border-[#33BDFF] focus:ring-1"
                            >
                              <option value="">Select Timeframe</option>
                              <option value="Immediate (Within 1 month)">
                                Immediate (Within 1 month)
                              </option>
                              <option value="1-3 months">1-3 months</option>
                              <option value="3-6 months">3-6 months</option>
                              <option value="6+ months">6+ months</option>
                              <option value="Just exploring">
                                Just exploring
                              </option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-[#183351] mb-2">
                              Budget Range (₹)
                            </label>
                            <select
                              name="budget"
                              value={formData.budget}
                              onChange={handleChange}
                              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:border-[#33BDFF] focus:ring-1"
                            >
                              <option value="">Select Budget Range</option>
                              <option value="₹0 - ₹1 Lakh">₹0 - ₹1 Lakh</option>
                              <option value="₹1 - ₹3 Lakh">₹1 - ₹3 Lakh</option>
                              <option value="₹3 - ₹5 Lakh">₹3 - ₹5 Lakh</option>
                              <option value="₹5 - ₹10 Lakh">
                                ₹5 - ₹10 Lakh
                              </option>
                              <option value="₹10 Lakh+">₹10 Lakh+</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-[#183351] mb-2">
                            Government Subsidy Interest
                          </label>
                          <select
                            name="hasSubsidy"
                            value={formData.hasSubsidy}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:border-[#33BDFF] focus:ring-1"
                          >
                            <option value="">Select Option</option>
                            <option value="Yes, please help with subsidy">
                              Yes, please help with subsidy
                            </option>
                            <option value="No, I'll handle it myself">
                              No, I'll handle it myself
                            </option>
                            <option value="Not sure, need guidance">
                              Not sure, need guidance
                            </option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-[#183351] mb-2">
                            Additional Requirements
                          </label>
                          <Textarea
                            name="additionalRequirements"
                            value={formData.additionalRequirements}
                            onChange={handleChange}
                            placeholder="Any specific requirements, questions, or additional information you'd like to share..."
                            rows={4}
                            className="border-gray-300 focus:border-[#33BDFF]"
                          />
                        </div>
                      </div>
                    )}

                    {/* Navigation Buttons */}
                    <div className="flex justify-between pt-6">
                      {currentStep > 1 && (
                        <Button
                          type="button"
                          onClick={prevStep}
                          variant="outline"
                          className="border-[#33BDFF] text-[#33BDFF] hover:bg-[#33BDFF] hover:text-white"
                        >
                          Previous
                        </Button>
                      )}
                      {currentStep < 3 ? (
                        <Button
                          type="button"
                          onClick={nextStep}
                          className="bg-[#33BDFF] hover:bg-[#105399] text-white ml-auto"
                        >
                          Next Step
                        </Button>
                      ) : (
                        <Button
                          type="submit"
                          className="bg-[#33BDFF] hover:bg-[#105399] text-white ml-auto"
                          disabled={isSubmitted}
                        >
                          {isSubmitted
                            ? "Quote Submitted!"
                            : "Get My Free Quote"}
                        </Button>
                      )}
                    </div>
                  </form>
                </div>
              </div>

              {/* Info Section */}
              <div className="lg:col-span-1">
                <div className="bg-white rounded-2xl shadow-xl p-8">
                  <h3 className="text-2xl font-bold text-[#183351] mb-6">
                    Why Choose JMD Infinity Links?
                  </h3>

                  <div className="space-y-6">
                    {benefits.map((benefit, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <CheckCircle
                          className="text-[#33BDFF] flex-shrink-0 mt-1"
                          size={20}
                        />
                        <span className="text-[#757F95]">{benefit}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-8 p-6 bg-[#F6F6F6] rounded-lg">
                    <h4 className="font-bold text-[#183351] mb-4">
                      Need Help?
                    </h4>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <Phone className="text-[#33BDFF]" size={20} />
                        <span className="text-[#757F95]">+91 7415193005</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="text-[#33BDFF]" size={20} />
                        <span className="text-[#757F95]">
                          jmdinfinitylinks@gmail.com
                        </span>
                      </div>
                    </div>
                    <p className="text-sm text-[#757F95] mt-4">
                      Our solar experts are available to help you with any
                      questions about your solar project.
                    </p>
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
