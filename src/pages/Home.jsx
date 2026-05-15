import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <nav className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
            <span className="text-white text-sm font-bold">P</span>
          </div>
          <span className="font-semibold text-gray-900 text-lg">
            ProposalAI
          </span>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/login"
            className="text-sm text-gray-600 hover:text-gray-900 font-medium"
          >
            Sign in
          </Link>
          <Link
            to="/register"
            className="text-sm bg-indigo-600 text-white px-4 py-2 rounded-xl hover:bg-indigo-700 transition font-medium"
          >
            Get started
          </Link>
        </div>
      </nav>

      <main className="flex-1 flex items-center justify-center px-4">
        <div className="text-center max-w-2xl">
          <span className="text-xs font-medium bg-indigo-50 text-indigo-600 border border-indigo-100 px-3 py-1 rounded-full">
            Powered by Groq AI
          </span>
          <h1 className="text-5xl font-bold text-gray-900 mt-6 mb-4 leading-tight">
            Win more jobs
            <br />
            with AI proposals & cover letters
          </h1>
          <p className="text-gray-500 text-lg mb-8">
            Generate high-converting proposals and professional cover letters
            for any job in seconds.
          </p>
          <div className="flex items-center justify-center gap-3">
            <Link
              to="/register"
              className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-indigo-700 transition"
            >
              Start for free
            </Link>
            <Link
              to="/login"
              className="bg-white text-gray-700 border border-gray-200 px-6 py-3 rounded-xl font-medium hover:bg-gray-50 transition"
            >
              Sign in
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
