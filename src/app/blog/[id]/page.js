import Link from 'next/link';

export default function BlogPostPage({ params }) {
  // This is a placeholder for individual blog posts
  // In a real application, you would fetch the blog post based on the ID
  
  return (
    <div className="min-h-screen py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-100 dark:bg-blue-900/50 rounded-xl mb-6">
              <span className="text-3xl">📖</span>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Blog Post #{params.id}
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300">
              This is a placeholder for the individual blog post page.
            </p>
          </div>
          
          <div className="prose prose-lg dark:prose-invert max-w-none mb-8">
            <p>
              In a real application, this page would display the full content of the blog post 
              with the ID: <strong>{params.id}</strong>
            </p>
            <p>
              You would typically fetch the blog post data from a CMS, database, or markdown files, 
              then render the complete article with proper formatting, images, and metadata.
            </p>
          </div>
          
          <div className="text-center">
            <Link 
              href="/blog"
              className="inline-flex items-center bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition-all duration-200 transform hover:scale-105"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7"/>
              </svg>
              Back to Blog
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
