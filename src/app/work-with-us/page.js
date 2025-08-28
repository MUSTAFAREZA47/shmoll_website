import Link from 'next/link';

export default function WorkWithUsPage() {
  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-purple-100 dark:bg-purple-900/50 rounded-xl mb-8">
            <span className="text-4xl">🤝</span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Work With <span className="text-purple-600 dark:text-purple-400">Us</span>
          </h1>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Ready to start your next project? We&apos;d love to hear about your vision and help bring it to life.
          </p>
          
          <div className="space-y-6 max-w-lg mx-auto">
            <p className="text-gray-600 dark:text-gray-300">
              This is a placeholder for the Work With Us page. In a complete implementation, 
            this would include:
            </p>
            
            <ul className="text-left space-y-2 text-gray-600 dark:text-gray-300">
              <li className="flex items-center space-x-2">
                <span className="text-purple-600">•</span>
                <span>Project inquiry form</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-purple-600">•</span>
                <span>Service packages and pricing</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-purple-600">•</span>
                <span>Process timeline</span>
              </li>
              <li className="flex items-center space-x-2">
                <span className="text-purple-600">•</span>
                <span>Team introduction</span>
              </li>
            </ul>
          </div>
          
          <div className="mt-10 space-x-4">
            <Link 
              href="/contact"
              className="inline-block bg-purple-600 hover:bg-purple-700 text-white font-semibold px-8 py-3 rounded-xl transition-all duration-200 transform hover:scale-105"
            >
              Get in Touch
            </Link>
            <Link 
              href="/work"
              className="inline-block bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 font-semibold px-8 py-3 rounded-xl transition-all duration-200"
            >
              View Our Work
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
