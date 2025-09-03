"use client";
import {
  GraduationCap,
  Award,
  Users,
  Calendar,
  Phone,
} from "lucide-react";


export default function About() {
  const handleWhatsApp = () => {
    const phoneNumber = "919876543210";
    const message =
      "Hello, I would like to book an appointment after reading about the doctor.";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 to-green-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
                  Meet Dr. [Your Name]
                </h1>
                <p className="text-xl text-gray-600">
                  BHMS, MD (Homeopathy) • 15+ Years Experience
                </p>
              </div>

              <div className="space-y-6">
                <p className="text-lg text-gray-700 leading-relaxed">
                  With over 15 years of dedicated practice in homeopathy, Dr.
                  [Name] has been committed to providing natural, gentle, and
                  effective healing solutions to patients of all ages.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Dr. [Name] believes in treating the person as a whole, not
                  just the symptoms. This holistic approach has helped thousands
                  of patients achieve lasting health and wellness through the
                  power of homeopathic medicine.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-primary-600" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800">2000+</h3>
                    <p className="text-sm text-gray-600">Patients Treated</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                    <Award className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800">15+</h3>
                    <p className="text-sm text-gray-600">Years Experience</p>
                  </div>
                </div>
              </div>

              <button
                onClick={handleWhatsApp}
                className="btn-primary inline-flex items-center space-x-2"
              >
                <Phone className="w-5 h-5" />
                <span>Book Consultation</span>
              </button>
            </div>

            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500&h=600&fit=crop"
                alt="Dr. [Name]"
                className="rounded-2xl shadow-2xl w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-500/10 to-green-500/10 rounded-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Qualifications */}
      <section className="section bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Qualifications & Certifications</h2>
            <p className="section-subtitle">
              Comprehensive education and continuous learning in homeopathic
              medicine
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="card">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-primary-600" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-800">
                  Education
                </h3>
              </div>
              <div className="space-y-4">
                <div className="border-l-4 border-primary-200 pl-4">
                  <h4 className="font-semibold text-gray-800">
                    BHMS - Bachelor of Homeopathic Medicine & Surgery
                  </h4>
                  <p className="text-gray-600">
                    XYZ Homeopathic Medical College (2005-2010)
                  </p>
                </div>
                <div className="border-l-4 border-green-200 pl-4">
                  <h4 className="font-semibold text-gray-800">
                    MD (Homeopathy) - Post Graduate Degree
                  </h4>
                  <p className="text-gray-600">ABC University (2011-2014)</p>
                </div>
                <div className="border-l-4 border-blue-200 pl-4">
                  <h4 className="font-semibold text-gray-800">
                    Diploma in Clinical Homeopathy
                  </h4>
                  <p className="text-gray-600">
                    Institute of Clinical Homeopathy (2015)
                  </p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="flex items-center space-x-4 mb-6">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Award className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-2xl font-semibold text-gray-800">
                  Memberships & Certifications
                </h3>
              </div>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-primary-500 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-gray-800">
                      Central Council of Homeopathy (CCH)
                    </h4>
                    <p className="text-gray-600">
                      Registered Homeopathic Practitioner
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-gray-800">
                      State Board of Homeopathy
                    </h4>
                    <p className="text-gray-600">
                      Licensed to Practice - Reg. No: 12345
                    </p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                  <div>
                    <h4 className="font-semibold text-gray-800">
                      International Homeopathic Association
                    </h4>
                    <p className="text-gray-600">Active Member Since 2010</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Professional Experience */}
      <section className="section bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Professional Experience</h2>
            <p className="section-subtitle">
              A journey of dedication to natural healing and patient care
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="space-y-8">
              <div className="card">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-6 h-6 text-primary-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-semibold text-gray-800">
                        Senior Consultant Homeopath
                      </h3>
                      <span className="text-primary-600 font-medium">
                        2015 - Present
                      </span>
                    </div>
                    <p className="text-primary-600 mb-3">
                      Dr. Homeo Clinic • Founder & Chief Practitioner
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                      Leading the clinic operations, providing consultation for
                      complex cases, and mentoring junior practitioners in
                      homeopathic medicine. Specialized in treating chronic
                      diseases with a holistic approach.
                    </p>
                    <div className="mt-4">
                      <h4 className="font-medium text-gray-800 mb-2">
                        Key Achievements:
                      </h4>
                      <ul className="text-gray-600 space-y-1">
                        <li>• Successfully treated over 2000 patients</li>
                        <li>
                          • Achieved 95% success rate in chronic disease
                          management
                        </li>
                        <li>• Developed specialized treatment protocols</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-6 h-6 text-green-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-semibold text-gray-800">
                        Homeopathic Physician
                      </h3>
                      <span className="text-green-600 font-medium">
                        2010 - 2015
                      </span>
                    </div>
                    <p className="text-green-600 mb-3">
                      City Health Center • Senior Physician
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                      Provided homeopathic treatment for diverse patient
                      populations, specializing in chronic diseases and
                      pediatric care. Conducted health camps and awareness
                      programs in rural areas.
                    </p>
                  </div>
                </div>
              </div>

              <div className="card">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Calendar className="w-6 h-6 text-blue-600" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xl font-semibold text-gray-800">
                        Junior Resident
                      </h3>
                      <span className="text-blue-600 font-medium">
                        2008 - 2010
                      </span>
                    </div>
                    <p className="text-blue-600 mb-3">
                      Homeopathic Medical College • Training & Research
                    </p>
                    <p className="text-gray-600 leading-relaxed">
                      Completed residency training with focus on clinical
                      practice and research in homeopathic medicine.
                      Participated in various research projects and published
                      papers on homeopathic treatment methodologies.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy & Approach */}
      <section className="section bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="section-title">Our Philosophy</h2>
            <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
              <p>
                "Homeopathy is not just about treating diseases; it's about
                understanding the person as a whole - their physical, mental,
                and emotional well-being. Every patient is unique, and so should
                be their treatment."
              </p>
              <p>
                "I believe in empowering patients with knowledge about their
                health while providing them with gentle, effective, and natural
                healing solutions that work in harmony with their body's own
                healing mechanisms."
              </p>
            </div>

            <div className="mt-12 bg-gradient-to-r from-primary-500 to-green-500 text-white rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-4">
                Ready to Experience Natural Healing?
              </h3>
              <p className="text-lg mb-6 opacity-90">
                Schedule your personalized consultation and discover how
                homeopathy can help you achieve lasting wellness.
              </p>
              <button
                onClick={handleWhatsApp}
                className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center space-x-2"
              >
                <Phone className="w-5 h-5" />
                <span>Book Your Consultation</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
