import { useState } from "react";
import { Link } from "react-router-dom";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // No backend is connected yet — this just simulates the reset flow.
    setSent(true);
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 px-5">
      <div className="w-full max-w-md bg-white shadow-xl rounded-xl p-8">
        <h1 className="text-3xl font-bold text-center mb-2">Reset Password</h1>
        <p className="text-center text-gray-500 mb-6">
          We'll send you a link to reset it
        </p>

        {sent ? (
          <p className="text-center text-gray-700">
            If an account exists with that email, you'll receive a password
            reset link shortly.
          </p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border rounded-lg px-4 py-3"
            />

            <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">
              Send Reset Link
            </button>
          </form>
        )}

        <div className="text-center mt-5">
          <Link to="/login" className="text-blue-600 text-sm">
            ← Back to Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
