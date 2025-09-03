"use client";

export default function Services() {
  const handleWhatsApp = (service) => {
    const phoneNumber = "919876543210";
    const message = `Hello, I would like to book an appointment for ${service} treatment.`;
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, "_blank");
  };

  const services = [
    {
      emoji: "🫁",
      title: "Respiratory Disorders",
      description:
        "Natural treatment for breathing-related conditions and chronic respiratory issues.",
      conditions: [
        "Asthma & Chronic Bronchitis",
        "Allergic Rhinitis & Sinusitis",
        "Chronic Cough & Throat Issues",
        "Breathing Difficulties",
        "Seasonal Allergies",
      ],
      duration: "3-6 months",
      successRate: "92%",
      color: "bg-blue-500",
    },
    {
      emoji: "🩹",
      title: "Skin Conditions",
      description:
        "Gentle healing for various skin disorders without side effects.",
      conditions: [
        "Eczema & Dermatitis",
        "Psoriasis & Chronic Rashes",
        "Acne & Pimple Treatment",
        "Urticaria & Hives",
        "Hair Loss & Scalp Issues",
      ],
      duration: "2-4 months",
      successRate: "89%",
      color: "bg-pink-500",
    },
    {
      emoji: "🍃",
      title: "Digestive Issues",
      description:
        "Comprehensive treatment for gastric and digestive problems.",
      conditions: [
        "IBS & Gastritis",
        "Acid Reflux & GERD",
        "Chronic Constipation",
        "Ulcerative Colitis",
        "Loss of Appetite",
      ],
      duration: "2-5 months",
      successRate: "94%",
      color: "bg-green-500",
    },
    {
      emoji: "🧠",
      title: "Mental & Emotional Health",
      description:
        "Natural support for psychological and emotional well-being.",
      conditions: [
        "Anxiety & Depression",
        "Stress Management",
        "Sleep Disorders",
        "Panic Attacks",
        "Behavioral Issues",
      ],
      duration: "3-8 months",
      successRate: "87%",
      color: "bg-purple-500",
    },
    {
      emoji: "💖",
      title: "Women's Health",
      description:
        "Specialized care for women's health issues and hormonal disorders.",
      conditions: [
        "PCOS & Hormonal Imbalance",
        "Menstrual Irregularities",
        "Pregnancy Care",
        "Menopausal Symptoms",
        "Fertility Issues",
      ],
      duration: "4-6 months",
      successRate: "91%",
      color: "bg-rose-500",
    },
    {
      emoji: "👶",
      title: "Pediatric Care",
      description: "Safe and gentle treatment for children's health issues.",
      conditions: [
        "Recurring Cold & Cough",
        "Growth & Development Issues",
        "Behavioral Problems",
        "Digestive Issues in Kids",
        "Skin Problems",
      ],
      duration: "1-4 months",
      successRate: "96%",
      color: "bg-yellow-500",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-50 to-blue-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Our <span className="text-green-600">Services</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive homeopathic treatment for various health conditions
            using natural, gentle, and effective remedies tailored to your
            individual needs.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
              >
                <div className="flex items-center space-x-4 mb-6">
                  <div
                    className={`w-16 h-16 ${service.color} rounded-lg flex items-center justify-center text-white text-2xl`}
                  >
                    {service.emoji}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800">
                      {service.title}
                    </h3>
                    <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                      <span className="flex items-center space-x-1">
                        <span>⏱️</span>
                        <span>{service.duration}</span>
                      </span>
                      <span className="text-green-600 font-medium">
                        {service.successRate} success
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-gray-600 mb-6">{service.description}</p>

                <div className="space-y-3 mb-6">
                  <h4 className="font-semibold text-gray-800">
                    Conditions Treated:
                  </h4>
                  <ul className="space-y-2">
                    {service.conditions.map((condition, idx) => (
                      <li
                        key={idx}
                        className="flex items-center space-x-2 text-gray-600"
                      >
                        <span className="w-4 h-4 text-green-500">✓</span>
                        <span className="text-sm">{condition}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={() => handleWhatsApp(service.title)}
                  className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 hover:shadow-lg hover:scale-105"
                >
                  Book Consultation
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Treatment Process */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">
              Our Treatment Process
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              A systematic approach to ensure effective and lasting healing
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">
                Initial Consultation
              </h3>
              <p className="text-gray-600 text-sm">
                Detailed case taking and understanding your complete health
                history
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-green-600">2</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">
                Analysis & Diagnosis
              </h3>
              <p className="text-gray-600 text-sm">
                Careful analysis of symptoms and selection of appropriate remedy
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-purple-600">3</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Treatment Plan</h3>
              <p className="text-gray-600 text-sm">
                Personalized treatment plan with natural homeopathic medicines
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-pink-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-pink-600">4</span>
              </div>
              <h3 className="text-lg font-semibold mb-2">Follow-up Care</h3>
              <p className="text-gray-600 text-sm">
                Regular monitoring and adjustment of treatment for optimal
                results
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-green-500 to-green-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Start Your Treatment?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Book your consultation today and let us help you achieve optimal
            health naturally.
          </p>
          <button
            onClick={() => handleWhatsApp("General Consultation")}
            className="bg-white text-green-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors inline-flex items-center space-x-2"
          >
            <span>📞</span>
            <span>Book Consultation Now</span>
          </button>
        </div>
      </section>
    </div>
  );
}
