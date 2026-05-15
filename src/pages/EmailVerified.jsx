import { Link } from "react-router-dom";

export default function EmailVerified() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-8 max-w-md w-full text-center">
        <div className="text-5xl mb-4">✅</div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Email Verified!
        </h1>
        <p className="text-gray-500 mb-6">
          Your account has been successfully verified. You can now log in.
        </p>
        <Link
          to="/login"
          className="inline-flex items-center justify-center w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-medium transition"
        >
          Continue to Login
        </Link>
      </div>
    </div>
  );
}
