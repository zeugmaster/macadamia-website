˚import Layout from '../components/Layout';

export default function Support() {
  return (
    <Layout>
      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center px-4 py-20 text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-8 bg-gradient-to-r from-white to-gray-400 [background-image:linear-gradient(45deg,#fff,#9ca3af)] bg-clip-text text-transparent">
          Support
        </h1>
      </div>

      {/* Content Section */}
      <div className="max-w-7xl mx-auto px-8 md:px-12 py-16">
        {/* Community Support */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-white mb-8">
            Community Support
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Join our Telegram community for immediate support and discussions with other users.
          </p>
          <a
            href="https://t.me/macadamiawallet"
            className="px-8 py-3 bg-gray-800 text-white text-lg font-medium rounded-lg hover:bg-gray-700 transition inline-flex items-center gap-2"
            target="_blank"
            rel="noopener noreferrer"
          >
            Join Telegram Channel
          </a>
        </div>

        {/* GitHub Issues */}
        <div className="mb-16">
          <h2 className="text-4xl font-bold text-white mb-8">
            Report Issues
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Found a bug? Please report it on our GitHub repository to help improve macadamia.
          </p>
          <a
            href="https://github.com/zeugmaster/macadamia/issues"
            className="px-8 py-3 bg-gray-800 text-white text-lg font-medium rounded-lg hover:bg-gray-700 transition inline-flex items-center gap-2"
            target="_blank"
            rel="noopener noreferrer"
          >
            Open GitHub Issue
          </a>
        </div>

        {/* Email Support */}
        <div>
          <h2 className="text-4xl font-bold text-white mb-8">
            Email Support
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            For private inquiries, please reach out to our support team via email.
          </p>
          <a
            href="mailto:support@example.com"
            className="px-8 py-3 bg-gray-800 text-white text-lg font-medium rounded-lg hover:bg-gray-700 transition inline-flex items-center gap-2"
          >
            Contact Support
          </a>
        </div>
      </div>
    </Layout>
  );
} 