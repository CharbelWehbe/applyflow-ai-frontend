import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "../api/axios";

export default function VerifyEmail() {
  const [message, setMessage] = useState("");

  const resendEmail = async () => {
    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "/email/verification-notification",
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      setMessage("Verification email sent again.");

      // eslint-disable-next-line no-unused-vars
    } catch (err) {
      setMessage("Failed to resend email.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="bg-white border border-gray-200 rounded-2xl shadow-sm p-8 max-w-md w-full text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">
          Verify Your Email
        </h1>

        <p className="text-gray-500 mb-6">
          We sent a verification link to your email address. Please verify your
          account before logging in.
        </p>

        <button
          onClick={resendEmail}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl"
        >
          Resend Verification Email
        </button>

        <p className="text-gray-400 text-sm mt-4">
          Already verified?{" "}
          <Link to="/login" className="text-indigo-600 hover:underline">
            Click here to login
          </Link>
        </p>

        {message && <p className="mt-4 text-sm text-gray-600">{message}</p>}
      </div>
    </div>
  );
}
