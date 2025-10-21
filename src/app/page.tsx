export default function Home() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800">
      <main className="text-center px-4">
        <h1 className="text-5xl font-bold text-white mb-4">
          Welcome to Sootio
        </h1>
        <p className="text-xl text-gray-300 mb-8">
          AI-powered transcription and analysis platform
        </p>
        <div className="space-y-4">
          <p className="text-gray-400">
            Get started by editing{" "}
            <code className="bg-gray-700 px-2 py-1 rounded text-sm">
              src/app/page.tsx
            </code>
          </p>
        </div>
      </main>
    </div>
  );
}
