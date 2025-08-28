'use client';

import Link from 'next/link';

export default function ServicesPage() {
  const services = [
    {
      id: 1,
      title: "Cultural Conversations",
      description: "We delve into the heart of culture, aligning it with your brand&apos;s narrative to create impactful strategies.",
      icon: "🌍",
      imageAlt: "Brand cultural strategy",
      gradient: "from-blue-500 to-cyan-500",
      bgGradient: "from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20"
    },
    {
      id: 2,
      title: "Learning Lighthouse",
      description: "We illuminate the path to personal and professional development through workshops, empowering leaders, demystifying AI, and fostering innovation.",
      icon: "💡",
      imageAlt: "Workshop and learning",
      gradient: "from-purple-500 to-pink-500",
      bgGradient: "from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20"
    },
    {
      id: 3,
      title: "Narrative Navigators",
      description: "We craft compelling stories that resonate with your audience, inspiring, engaging, and transforming along the way.",
      icon: "📖",
      imageAlt: "Storytelling visuals",
      gradient: "from-green-500 to-emerald-500",
      bgGradient: "from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20"
    }
  ];

  const whyChooseUsFeatures = [
    {
      title: "Creative solutions tailored to your brand",
      description: "Every strategy we develop is uniquely crafted to reflect your brand&apos;s personality, values, and goals."
    },
    {
      title: "Strong foundation in culture and innovation",
      description: "Our deep understanding of cultural dynamics drives innovative approaches that resonate with diverse audiences."
    },
    {
      title: "Passionate team committed to amplifying voices",
      description: "We believe every voice matters and work tirelessly to ensure your message reaches and impacts the right people."
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-indigo-50 via-white to-cyan-50 dark:from-gray-900 dark:via-gray-800 dark:to-indigo-900">
        <div className="absolute inset-0 bg-white/30 dark:bg-gray-900/30 backdrop-blur-sm"></div>
        <div className="relative max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                Our <span className="text-indigo-600 dark:text-indigo-400">Services</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl">
                We help brands amplify their voices through culture, learning, and storytelling.
              </p>
            </div>
            <div className="flex justify-center lg:justify-end">
              <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-md rounded-2xl shadow-lg p-8 max-w-md">
                <div className="w-64 h-48 bg-gradient-to-br from-indigo-100 to-cyan-100 dark:from-indigo-900/50 dark:to-cyan-900/50 rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-4">🚀</div>
                    <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">Creative digital marketing services</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              What We Do Best
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Our core services are designed to help your brand connect, grow, and thrive in today&apos;s dynamic landscape.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={service.id}
                className="group bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:scale-105 hover:border-indigo-200 dark:hover:border-indigo-700 border-2 border-transparent"
              >
                {/* Service Image/Icon */}
                <div className={`relative h-48 bg-gradient-to-br ${service.bgGradient} flex items-center justify-center overflow-hidden`}>
                  <div className="text-center transition-transform duration-300 group-hover:scale-110">
                    <div className="text-6xl mb-2">{service.icon}</div>
                    <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">{service.imageAlt}</p>
                  </div>
                  
                  {/* Gradient overlay on hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                </div>

                {/* Service Content */}
                <div className="p-8">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors duration-200">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {service.description}
                  </p>
                  
                  {/* Service number indicator */}
                  <div className="mt-6 flex items-center justify-between">
                    <div className={`w-8 h-8 bg-gradient-to-r ${service.gradient} rounded-full flex items-center justify-center text-white font-bold text-sm`}>
                      {String(index + 1).padStart(2, '0')}
                    </div>
                    <div className="text-indigo-600 dark:text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Content */}
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-8">
                Why Choose <span className="text-indigo-600 dark:text-indigo-400">Shmoll</span>?
              </h2>
              
              <div className="space-y-6">
                {whyChooseUsFeatures.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-8 h-8 bg-green-100 dark:bg-green-900/50 rounded-full flex items-center justify-center mt-1">
                      <svg className="w-5 h-5 text-green-600 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                        {feature.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-300">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-10">
                <Link 
                  href="/work"
                  className="inline-flex items-center bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200 transform hover:scale-105"
                >
                  View Our Work
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/>
                  </svg>
                </Link>
              </div>
            </div>

            {/* Image placeholder */}
            <div className="flex justify-center">
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 max-w-md w-full">
                <div className="w-full h-80 bg-gradient-to-br from-indigo-100 to-cyan-100 dark:from-indigo-900/50 dark:to-cyan-900/50 rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-8xl mb-4">🎯</div>
                    <p className="text-lg text-gray-600 dark:text-gray-300 font-medium">Why Choose Shmoll</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">Excellence in every project</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Our Process
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              We follow a proven methodology to ensure every project delivers exceptional results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Discovery', description: 'We start by understanding your brand, goals, and audience to lay the foundation for success.' },
              { step: '02', title: 'Strategy', description: 'We develop a comprehensive strategy tailored to your unique needs and market position.' },
              { step: '03', title: 'Execution', description: 'Our team brings the strategy to life with creative excellence and attention to detail.' },
              { step: '04', title: 'Optimization', description: 'We continuously monitor and refine our approach to maximize impact and results.' }
            ].map((process, index) => (
              <div key={index} className="text-center group">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 rounded-full text-xl font-bold mb-4 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                  {process.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {process.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm">
                  {process.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-indigo-600 to-cyan-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to take your brand to the next level?
          </h2>
          <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
            Let&apos;s work together to amplify your voice and create something extraordinary.
          </p>
          <div className="space-x-4">
            <Link 
              href="/work-with-us"
              className="inline-block bg-white text-indigo-600 font-semibold px-10 py-4 rounded-2xl shadow-lg transition-all duration-200 transform hover:scale-105 hover:shadow-xl"
            >
              Work With Us
            </Link>
            <Link 
              href="/contact"
              className="inline-block bg-indigo-700 hover:bg-indigo-800 text-white font-semibold px-10 py-4 rounded-2xl shadow-lg transition-all duration-200 transform hover:scale-105"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* Service Details Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Dive Deeper Into Our Services
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Each service is designed to address specific aspects of your brand&apos;s journey and growth.
            </p>
          </div>

          <div className="space-y-16">
            {services.map((service, index) => (
              <div key={service.id} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <div className={`inline-flex items-center justify-center w-12 h-12 bg-gradient-to-r ${service.gradient} rounded-lg text-white text-2xl mb-6`}>
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    {service.title}
                  </h3>
                  <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-indigo-600 rounded-full"></div>
                      <span className="text-gray-600 dark:text-gray-300">Tailored strategy development</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-indigo-600 rounded-full"></div>
                      <span className="text-gray-600 dark:text-gray-300">Expert consultation and guidance</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-2 h-2 bg-indigo-600 rounded-full"></div>
                      <span className="text-gray-600 dark:text-gray-300">Measurable results and impact</span>
                    </div>
                  </div>
                </div>
                <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                  <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
                    <div className={`w-full h-64 bg-gradient-to-br ${service.bgGradient} rounded-xl flex items-center justify-center`}>
                      <div className="text-center">
                        <div className="text-6xl mb-4">{service.icon}</div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">{service.imageAlt}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
