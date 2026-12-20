import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";

import useAuth from "../../hooks/useAuth";

const Register = () => {
  const { createUser, updateUserProfile } = useAuth();
  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = (e) => {
    e.preventDefault();

    const form = e.target;

    const name = form.name.value;
    const photo = form.photo.value;
    const email = form.email.value;
    const password = form.password.value;

    if (password.length < 6) {
      return toast.error("Password must be at least 6 characters.");
    }

    if (!/[A-Z]/.test(password)) {
      return toast.error("Password must contain one uppercase letter.");
    }

    if (!/[!@#$%^&*]/.test(password)) {
      return toast.error("Password must contain one special character.");
    }

    createUser(email, password)
      .then(() => updateUserProfile(name, photo))
      .then(() => {
        toast.success("Registration Successful!");
        navigate("/");
      })
      .catch((error) => {
        toast.error(error.message);
      });
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 p-5">
      <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-md">

        <h2 className="text-3xl font-bold text-center mb-6">
          Register
        </h2>

        <form onSubmit={handleRegister} className="space-y-4">

          <input
            name="name"
            type="text"
            placeholder="Full Name"
            className="input input-bordered w-full"
            required
          />

          <input
            name="photo"
            type="text"
            placeholder="Photo URL"
            className="input input-bordered w-full"
          />

          <input
            name="email"
            type="email"
            placeholder="Email"
            className="input input-bordered w-full"
            required
          />

          <div>
            <input
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              className="input input-bordered w-full"
              required
            />

            <button
              type="button"
              className="text-blue-600 mt-2"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? "Hide Password" : "Show Password"}
            </button>
          </div>

          <button className="btn btn-primary w-full">
            Register
          </button>

        </form>

        <p className="text-center mt-5">
          Already have an account?
          <Link
            to="/login"
            className="text-blue-600 ml-2"
          >
            Login
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Register;