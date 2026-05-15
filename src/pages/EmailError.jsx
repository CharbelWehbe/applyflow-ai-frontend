import { Link } from "react-router-dom";

export default function EmailError() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-8 max-w-md w-full text-center">
        <div className="text-5xl mb-4">❌</div>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Verification Failed
        </h1>
        <p className="text-gray-500 mb-6">
          The verification link is invalid or has expired.
        </p>
        <Link
          to="/verify-email"
          className="inline-flex items-center justify-center w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-medium transition"
        >
          Resend Verification Email
        </Link>
      </div>
    </div>
  );
}
