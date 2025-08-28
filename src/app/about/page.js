export default function AboutPage() {
  const services = [
    {
      title: "Cultural Conversations",
      description: "We dive deep into cultural insights to help brands connect authentically with their audiences. Our cultural strategy approach ensures your message resonates across diverse communities.",
      imageAlt: "Brand cultural strategy",
      icon: "🌍"
    },
    {
      title: "Learning Lighthouse",
      description: "We believe in continuous learning and growth. Our workshops and training programs empower individuals and teams to develop new skills and perspectives.",
      imageAlt: "Workshop and learning",
      icon: "💡"
    },
    {
      title: "Narrative Navigators",
      description: "We craft compelling stories that capture attention and drive engagement. From visual storytelling to content strategy, we help your narrative stand out.",
      imageAlt: "Storytelling visuals",
      icon: "📖"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
                Welcome to <span className="text-blue-600 dark:text-blue-400 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Shmoll</span>!
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 leading-relaxed">
                Where small voices echo loud. We&apos;re a creative agency that believes in the power of big ideas and authentic connections.
              </p>
            </div>
            
            {/* Right Image */}
            <div className="relative group">
              <div className="bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-2xl p-8 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg transition-all duration-300 group-hover:shadow-xl group-hover:scale-105">
                <div className="aspect-square bg-gradient-to-br from-blue-200 to-purple-200 dark:from-blue-800/50 dark:to-purple-800/50 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:from-blue-300 group-hover:to-purple-300 dark:group-hover:from-blue-700/70 dark:group-hover:to-purple-700/70">
                  <div className="text-center">
                    <div className="text-6xl mb-4 transition-transform duration-300 group-hover:scale-110">🎨</div>
                    <p className="text-gray-600 dark:text-gray-300 text-sm font-medium">
                      Shmoll creative agency team
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Text */}
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
                Who We Are
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
                We&apos;re a creative agency that believes in the power of small voices and big ideas. We&apos;re deeply rooted in culture, committed to learning, and passionate about storytelling.
              </p>
            </div>
            
            {/* Right Image */}
            <div className="relative group">
              <div className="bg-gradient-to-br from-green-100 to-blue-100 dark:from-green-900/30 dark:to-blue-900/30 rounded-2xl p-8 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg transition-all duration-300 group-hover:shadow-xl group-hover:scale-105">
                <div className="aspect-square bg-gradient-to-br from-green-200 to-blue-200 dark:from-green-800/50 dark:to-blue-800/50 rounded-xl flex items-center justify-center transition-all duration-300 group-hover:from-green-300 group-hover:to-blue-300 dark:group-hover:from-green-700/70 dark:group-hover:to-blue-700/70">
                  <div className="text-center">
                    <div className="text-6xl mb-4 transition-transform duration-300 group-hover:scale-110">🧠</div>
                    <p className="text-gray-600 dark:text-gray-300 text-sm font-medium">
                      Creative brainstorming session
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Ethos Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900/30 dark:to-pink-900/30 rounded-2xl p-12 backdrop-blur-sm border border-white/20 dark:border-gray-700/20 shadow-lg hover:shadow-xl transition-all duration-300">
            <div className="text-center space-y-6">
              <div className="flex justify-center mb-6">
                <div className="bg-gradient-to-br from-purple-200 to-pink-200 dark:from-purple-800/50 dark:to-pink-800/50 rounded-full p-6 transition-all duration-300 hover:scale-110">
                  <div className="text-4xl">🤝</div>
                </div>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
                Our Ethos
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-4xl mx-auto">
                We champion the underdogs - the freelancers, the gig economy. We believe that everyone has a unique perspective to share, and we&apos;re here to amplify those voices. We&apos;re proof that even the smallest voice can make a big impact.
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Supporting freelancers
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Our Services
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              We offer comprehensive creative solutions that help businesses and individuals thrive in today&apos;s dynamic landscape.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 dark:border-gray-700 group cursor-pointer"
              >
                <div className="text-center space-y-4">
                  <div className="bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/30 dark:to-purple-900/30 rounded-full p-4 w-20 h-20 mx-auto flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:from-blue-200 group-hover:to-purple-200 dark:group-hover:from-blue-800/50 dark:group-hover:to-purple-800/50">
                    <div className="text-3xl transition-transform duration-300 group-hover:scale-110">{service.icon}</div>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white transition-colors duration-200 group-hover:text-blue-600 dark:group-hover:text-blue-400">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700/50 dark:to-gray-600/50 rounded-xl p-4 transition-all duration-300 group-hover:from-gray-200 group-hover:to-gray-300 dark:group-hover:from-gray-600/50 dark:group-hover:to-gray-500/50">
                    <div className="aspect-video bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-600/50 dark:to-gray-500/50 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:from-gray-300 group-hover:to-gray-400 dark:group-hover:from-gray-500/50 dark:group-hover:to-gray-400/50">
                      <p className="text-gray-500 dark:text-gray-400 text-xs font-medium text-center px-2">
                        {service.imageAlt}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Join Us Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-12 text-center text-white shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105">
            <div className="space-y-6">
              <h2 className="text-3xl sm:text-4xl font-bold">
                Join Us
              </h2>
              <p className="text-lg text-blue-100 leading-relaxed max-w-4xl mx-auto">
                We invite you to join us on this exciting journey. Let&apos;s create, learn, and grow together. Welcome to Shmoll, where small voices echo loud.
              </p>
              <div className="pt-4">
                <button className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-xl hover:bg-blue-50 transition-all duration-200 transform hover:scale-105 shadow-lg hover:shadow-xl">
                  Work With Us
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
