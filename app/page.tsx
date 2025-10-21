import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center p-8">
      <div className="max-w-2xl w-full space-y-8 text-center">
        <div className="space-y-4">
          <h1 className="text-5xl font-bold text-gray-900">
            Welcome to <span className="text-blue-600">Sootio</span>
          </h1>
          <p className="text-xl text-gray-600">
            AI-powered voice transcription made simple
          </p>
        </div>

        <div className="space-y-4">
          <p className="text-gray-700">
            Record your voice and get instant, accurate transcriptions powered by advanced AI technology.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
            <Link
              href="/recording"
              className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
            >
              Start Recording
            </Link>
            <Link
              href="/recording"
              className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-lg border-2 border-blue-600 hover:bg-blue-50 transition-colors"
            >
              View Demo
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
          <div className="p-6 bg-white rounded-lg shadow-md">
            <div className="text-3xl mb-3">🎙️</div>
            <h3 className="font-semibold text-lg mb-2">Easy Recording</h3>
            <p className="text-gray-600 text-sm">
              One-click recording with high-quality audio capture
            </p>
          </div>

          <div className="p-6 bg-white rounded-lg shadow-md">
            <div className="text-3xl mb-3">🤖</div>
            <h3 className="font-semibold text-lg mb-2">AI Transcription</h3>
            <p className="text-gray-600 text-sm">
              Powered by AssemblyAI for accurate results
            </p>
          </div>

          <div className="p-6 bg-white rounded-lg shadow-md">
            <div className="text-3xl mb-3">⚡</div>
            <h3 className="font-semibold text-lg mb-2">Fast Results</h3>
            <p className="text-gray-600 text-sm">
              Get your transcription in seconds, not minutes
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
