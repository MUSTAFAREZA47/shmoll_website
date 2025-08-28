'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function WorkPage() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Mock portfolio data
  const portfolioProjects = [
    {
      id: 1,
      title: "EcoLife Brand Transformation",
      client: "EcoLife Organics",
      description: "Complete brand overhaul for sustainable food company, resulting in 45% increase in brand recognition and 30% boost in sales.",
      fullDescription: "We partnered with EcoLife Organics to completely transform their brand identity, creating a cohesive visual language that speaks to environmentally conscious consumers. The project included logo redesign, packaging overhaul, website development, and comprehensive brand guidelines.",
      tags: ["Branding", "Web Design", "Strategy"],
      achievements: [
        "45% increase in brand recognition",
        "30% boost in sales within 6 months",
        "Award-winning packaging design",
        "200% increase in social media engagement"
      ],
      category: "Branding"
    },
    {
      id: 2,
      title: "TechStart Digital Campaign",
      client: "TechStart Solutions",
      description: "Multi-channel marketing campaign that generated 500% ROI and positioned startup as industry leader in just 8 months.",
      fullDescription: "TechStart Solutions needed to break into a competitive market with limited budget. We developed an innovative digital marketing strategy combining content marketing, social media advertising, and influencer partnerships to maximize reach and engagement.",
      tags: ["Marketing", "Digital Strategy", "Content"],
      achievements: [
        "500% return on investment",
        "2M+ campaign impressions",
        "Industry leader positioning",
        "150+ qualified leads generated"
      ],
      category: "Marketing"
    },
    {
      id: 3,
      title: "Artisan Collective Website",
      client: "Local Artisan Collective",
      description: "E-commerce platform connecting local artists with global audience, featuring 200+ artists and generating $1M+ in sales.",
      fullDescription: "The Local Artisan Collective needed a sophisticated e-commerce platform that could showcase unique handmade products while maintaining the personal touch that makes each piece special. We created a user-friendly marketplace with advanced filtering and artist profiles.",
      tags: ["Web Design", "E-commerce", "UX/UI"],
      achievements: [
        "200+ artists onboarded",
        "$1M+ in first-year sales",
        "98% user satisfaction rate",
        "Featured in design publications"
      ],
      category: "Web Design"
    },
    {
      id: 4,
      title: "HealthFirst Mobile App",
      client: "HealthFirst Clinic",
      description: "Healthcare app improving patient engagement by 85% and reducing administrative workload by 60% for medical staff.",
      fullDescription: "HealthFirst Clinic was struggling with patient communication and appointment management. We designed and developed a comprehensive mobile app that streamlines the entire patient journey from booking appointments to accessing medical records.",
      tags: ["App Design", "Healthcare", "UX/UI"],
      achievements: [
        "85% improvement in patient engagement",
        "60% reduction in admin workload",
        "10,000+ app downloads",
        "Featured in healthcare tech journals"
      ],
      category: "App Design"
    },
    {
      id: 5,
      title: "GreenCity Sustainability Report",
      client: "GreenCity Initiative",
      description: "Interactive annual report showcasing environmental impact, leading to 40% increase in funding and community participation.",
      fullDescription: "GreenCity Initiative needed to communicate their environmental impact in an engaging way to secure funding and community support. We created an interactive digital report combining data visualization with compelling storytelling.",
      tags: ["Design", "Data Visualization", "Strategy"],
      achievements: [
        "40% increase in funding",
        "Triple community participation",
        "Award-winning data visualization",
        "Shared by 50+ environmental organizations"
      ],
      category: "Strategy"
    },
    {
      id: 6,
      title: "FoodTruck Network Identity",
      client: "Urban FoodTruck Network",
      description: "Cohesive brand identity for food truck collective, increasing vendor applications by 300% and customer loyalty by 65%.",
      fullDescription: "The Urban FoodTruck Network wanted to create a unified brand experience across multiple independent food trucks while maintaining each vendor's unique personality. We developed a flexible brand system that could adapt to different cuisines and styles.",
      tags: ["Branding", "Marketing", "Strategy"],
      achievements: [
        "300% increase in vendor applications",
        "65% boost in customer loyalty",
        "City-wide recognition",
        "Expansion to 3 additional cities"
      ],
      category: "Branding"
    }
  ];

  // Mock testimonials data
  const testimonials = [
    {
      id: 1,
      name: "Sarah Mitchell",
      role: "CEO",
      company: "EcoLife Organics",
      feedback: "Shmoll transformed our brand beyond our wildest expectations. Their strategic approach and creative execution resulted in measurable business growth and industry recognition.",
      rating: 5
    },
    {
      id: 2,
      name: "David Chen",
      role: "Founder",
      company: "TechStart Solutions",
      feedback: "Working with Shmoll was a game-changer for our startup. They didn't just deliver a campaign; they delivered results that positioned us as industry leaders.",
      rating: 5
    },
    {
      id: 3,
      name: "Maria Rodriguez",
      role: "Director",
      company: "Local Artisan Collective",
      feedback: "The e-commerce platform Shmoll created for us has been instrumental in connecting our artists with customers worldwide. The attention to detail is remarkable.",
      rating: 5
    },
    {
      id: 4,
      name: "Dr. James Thompson",
      role: "Medical Director",
      company: "HealthFirst Clinic",
      feedback: "Shmoll's healthcare app has revolutionized how we interact with our patients. The user experience is intuitive and the impact on our operations has been tremendous.",
      rating: 5
    }
  ];

  const categories = ['All', 'Branding', 'Marketing', 'Web Design', 'App Design', 'Strategy'];
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Filter projects based on category
  const filteredProjects = selectedCategory === 'All' 
    ? portfolioProjects 
    : portfolioProjects.filter(project => project.category === selectedCategory);

  const openModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
    document.body.style.overflow = 'unset';
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-purple-900">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                Our <span className="text-purple-600 dark:text-purple-400">Work</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl">
                A showcase of the projects and collaborations we&apos;re proud of.
              </p>
            </div>
            <div className="flex justify-center lg:justify-end">
              <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-md rounded-2xl shadow-lg p-8 max-w-md">
                <div className="w-64 h-48 bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900/50 dark:to-blue-900/50 rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-4">🎨</div>
                    <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">Creative portfolio header</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Grid Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Category Filter */}
          <div className="mb-12">
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => handleCategoryChange(category)}
                  className={`px-6 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                    selectedCategory === category
                      ? 'bg-purple-600 text-white shadow-lg transform scale-105'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 hover:scale-105'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden group cursor-pointer transition-all duration-300 hover:shadow-2xl hover:scale-105"
                onClick={() => openModal(project)}
              >
                {/* Project Image */}
                <div className="relative h-64 bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900/50 dark:to-blue-900/50 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                    <div className="text-center">
                      <div className="text-5xl mb-2">🖼️</div>
                      <p className="text-xs text-gray-600 dark:text-gray-300 font-medium">Client project thumbnail</p>
                    </div>
                  </div>
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-center">
                      <button className="bg-white text-purple-600 px-6 py-3 rounded-xl font-semibold transform scale-90 group-hover:scale-100 transition-all duration-200">
                        View Case Study
                      </button>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    {project.tags.slice(0, 2).map((tag, index) => (
                      <span
                        key={index}
                        className="bg-white/90 dark:bg-gray-800/90 text-purple-600 dark:text-purple-400 px-3 py-1 rounded-full text-xs font-semibold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors duration-200">
                    {project.title}
                  </h3>
                  <p className="text-purple-600 dark:text-purple-400 font-medium text-sm mb-3">
                    {project.client}
                  </p>
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                  
                  {/* All Tags */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded-md text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Don&apos;t just take our word for it. Here&apos;s what our clients have to say about working with us.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial) => (
              <div
                key={testimonial.id}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 transition-all duration-300 hover:shadow-2xl hover:scale-105"
              >
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900/50 dark:to-blue-900/50 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">👤</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex mb-2">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <svg key={i} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
                        </svg>
                      ))}
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 mb-4 italic">
                      &ldquo;{testimonial.feedback}&rdquo;
                    </p>
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {testimonial.role}, {testimonial.company}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-purple-600 to-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Have a project in mind? Let&apos;s create something extraordinary.
          </h2>
          <Link 
            href="/contact"
            className="inline-block bg-white text-purple-600 font-semibold px-10 py-4 rounded-2xl shadow-lg transition-all duration-200 transform hover:scale-105 hover:shadow-xl"
          >
            Get in Touch
          </Link>
        </div>
      </section>

      {/* Case Study Modal */}
      {isModalOpen && selectedProject && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:block sm:p-0">
            {/* Background overlay */}
            <div 
              className="fixed inset-0 transition-opacity bg-black/75 backdrop-blur-sm"
              onClick={closeModal}
            ></div>

            {/* Modal panel */}
            <div className="inline-block w-full max-w-4xl p-6 my-8 overflow-hidden text-left align-middle transition-all transform bg-white dark:bg-gray-800 shadow-xl rounded-2xl">
              {/* Modal header */}
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {selectedProject.title}
                </h3>
                <button
                  onClick={closeModal}
                  className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors duration-200"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/>
                  </svg>
                </button>
              </div>

              {/* Modal content */}
              <div className="space-y-6">
                {/* Project showcase image */}
                <div className="w-full h-64 bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900/50 dark:to-blue-900/50 rounded-xl flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-4">🎯</div>
                    <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">Full project showcase</p>
                  </div>
                </div>

                {/* Project details */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Project Overview</h4>
                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                      {selectedProject.fullDescription}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.tags.map((tag, index) => (
                        <span
                          key={index}
                          className="bg-purple-100 dark:bg-purple-900/50 text-purple-600 dark:text-purple-400 px-3 py-1 rounded-full text-sm font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Key Achievements</h4>
                    <ul className="space-y-2">
                      {selectedProject.achievements.map((achievement, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <svg className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"/>
                          </svg>
                          <span className="text-gray-600 dark:text-gray-300">{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Modal footer */}
                <div className="flex items-center justify-between pt-6 border-t border-gray-200 dark:border-gray-700">
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Client: <span className="font-medium text-purple-600 dark:text-purple-400">{selectedProject.client}</span>
                  </p>
                  <Link 
                    href="/work-with-us"
                    className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200 transform hover:scale-105"
                  >
                    Work With Us
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
