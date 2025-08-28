'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Home() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const services = [
    {
      id: 1,
      title: "Cultural Conversations",
      description: "Aligning culture with your brand&apos;s narrative for impactful strategies.",
      icon: "🌍",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      id: 2,
      title: "Learning Lighthouse",
      description: "Illuminating paths to development through workshops and innovation.",
      icon: "💡",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      id: 3,
      title: "Narrative Navigators",
      description: "Crafting compelling stories that inspire and engage audiences.",
      icon: "📖",
      gradient: "from-green-500 to-emerald-500"
    }
  ];

  const portfolioProjects = [
    {
      id: 1,
      title: "EcoLife Brand Transformation",
      client: "EcoLife Organics",
      category: "Branding"
    },
    {
      id: 2,
      title: "TechStart Digital Campaign",
      client: "TechStart Solutions",
      category: "Marketing"
    },
    {
      id: 3,
      title: "Artisan Collective Website",
      client: "Local Artisan Collective",
      category: "Web Design"
    },
    {
      id: 4,
      title: "HealthFirst Mobile App",
      client: "HealthFirst Clinic",
      category: "App Design"
    }
  ];

  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center">
        {/* Background Image Placeholder */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
          <div className="absolute inset-0 bg-black/20"></div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white/10">
              <div className="text-9xl mb-4">🎨</div>
              <p className="text-lg font-medium">Creative agency hero banner</p>
            </div>
          </div>
        </div>

        {/* Overlay with gradient and blur */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/50 backdrop-blur-sm"></div>

        {/* Hero Content */}
        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          <div className={`transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
              Amplifying Small Voices 
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                with Big Ideas
              </span>
            </h1>
          </div>
          
          <div className={`transition-all duration-1000 delay-300 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            <p className="text-xl sm:text-2xl text-gray-200 mb-10 max-w-3xl mx-auto leading-relaxed">
              We are Shmoll — a creative agency rooted in culture, learning, and storytelling.
            </p>
          </div>

          <div className={`flex flex-col sm:flex-row gap-6 justify-center transition-all duration-1000 delay-500 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            <Link 
              href="/work-with-us"
              className="px-10 py-4 bg-gradient-to-r from-cyan-500 to-purple-500 text-white font-semibold rounded-2xl shadow-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-cyan-500/25"
            >
              Work With Us
            </Link>
            <Link 
              href="/services"
              className="px-10 py-4 border-2 border-white/30 text-white font-semibold rounded-2xl backdrop-blur-md hover:bg-white/10 transition-all duration-300 transform hover:scale-105"
            >
              Our Services
            </Link>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60 animate-bounce">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
          </svg>
        </div>
      </section>

      {/* About Us Preview Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Image */}
            <div className="order-2 lg:order-1">
              <div className="bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-2xl shadow-lg overflow-hidden">
                <div className="h-96 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-8xl mb-4">👥</div>
                    <p className="text-lg text-gray-600 dark:text-gray-300 font-medium">Creative team working together</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Who We <span className="text-purple-600 dark:text-purple-400">Are</span>
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
                We&apos;re a creative agency that believes in the power of small voices and big ideas. We&apos;re deeply rooted in culture, 
                committed to learning, and passionate about storytelling. We champion the underdogs and believe that everyone 
                has a unique perspective to share.
              </p>
              <Link 
                href="/about"
                className="inline-flex items-center bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200 transform hover:scale-105"
              >
                Learn More
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/>
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services Preview Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Our Services
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              What we offer to help your brand grow.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {services.map((service) => (
              <div
                key={service.id}
                className="bg-white dark:bg-gray-700 rounded-xl shadow-lg overflow-hidden group transition-all duration-300 hover:shadow-2xl hover:scale-105"
              >
                <div className={`h-32 bg-gradient-to-br ${service.gradient} bg-opacity-10 flex items-center justify-center`}>
                  <div className="text-5xl group-hover:scale-110 transition-transform duration-300">
                    {service.icon}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-200">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 text-sm">
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link 
              href="/services"
              className="inline-block bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold px-8 py-3 rounded-xl transition-all duration-200 transform hover:scale-105"
            >
              Explore Services
            </Link>
          </div>
        </div>
      </section>

      {/* Our Work Preview Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              A Glimpse of Our Work
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Discover the impact we&apos;ve made for our clients through strategic creativity.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-8 mb-12">
            {portfolioProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden group cursor-pointer transition-all duration-300 hover:shadow-2xl hover:scale-105"
              >
                {/* Project Image */}
                <div className="relative h-48 bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-4xl mb-2">🎯</div>
                      <p className="text-xs text-gray-600 dark:text-gray-400 font-medium">Client project showcase</p>
                    </div>
                  </div>
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-white font-semibold mb-2">View More</div>
                      <div className="text-white/80 text-sm">{project.category}</div>
                    </div>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-200">
                    {project.title}
                  </h3>
                  <p className="text-purple-600 dark:text-purple-400 text-sm font-medium">
                    {project.client}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link 
              href="/work"
              className="inline-block bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold px-8 py-3 rounded-xl transition-all duration-200 transform hover:scale-105"
            >
              See All Work
            </Link>
          </div>
        </div>
      </section>

      {/* Call-to-Action Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-20 h-20 bg-white rounded-full"></div>
          <div className="absolute top-1/2 right-20 w-32 h-32 bg-white rounded-full"></div>
          <div className="absolute bottom-20 left-1/3 w-16 h-16 bg-white rounded-full"></div>
        </div>

        <div className="relative max-w-4xl mx-auto text-center">
          <div className={`transition-all duration-1000 transform ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
              Ready to amplify your story?
            </h2>
            <p className="text-xl text-purple-100 mb-10 max-w-2xl mx-auto">
              Let&apos;s work together to create something extraordinary that resonates with your audience.
            </p>
            <Link 
              href="/contact"
              className="inline-block bg-white text-purple-600 font-semibold px-12 py-4 rounded-2xl shadow-2xl transition-all duration-300 transform hover:scale-105 hover:shadow-white/25"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}