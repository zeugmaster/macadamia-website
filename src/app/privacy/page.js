import Layout from '../components/Layout';

export default function Privacy() {
  return (
    <Layout>
      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center px-4 py-20 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-8 bg-gradient-to-r from-white to-gray-400 [background-image:linear-gradient(45deg,#fff,#9ca3af)] bg-clip-text text-transparent">
          Privacy Policy
        </h1>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-8 md:px-12 py-16">
        <div className="prose prose-invert max-w-none">
          <div className="text-xl text-gray-300">
            <h2 className="text-4xl font-bold text-white mb-8">
              Our Commitment to Privacy
            </h2>
            <p className="mb-6">
              Last updated: [Date]
            </p>
            <p className="mb-6">
              At macadamia, we take your privacy seriously. This policy describes what information we collect and how we use it.
            </p>
            
            <h2 className="text-4xl font-bold text-white mb-8 mt-12">
              Information We Collect
            </h2>
            <p className="mb-6">
              [Your privacy policy content here]
            </p>
            
            {/* Add more sections as needed */}
          </div>
        </div>
      </div>
    </Layout>
  );
} 