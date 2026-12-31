import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

const Signup = () => {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    role: "user",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post(
        "http://localhost:3000/api/auth/register",
        formData
      );
      alert(response.data.message);

    } catch (error) {
      alert(error.response?.data?.message || "Signup failed");
    }
  };

  const inputStyle =
    "w-full px-4 py-3 bg-[#17263f] border border-[#263b5b] text-white placeholder-blue-200/40 rounded-lg outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 transition";

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#080f1e] px-4 py-10">

      <div className="w-full max-w-md bg-[#101c32] p-8 rounded-2xl border border-[#203452] shadow-2xl shadow-black/30">

        {/* Heading */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white">
            Create Account
          </h2>

          <p className="text-blue-200/60 mt-2">
            Join the music community
          </p>
        </div>

        <form onSubmit={handleSubmit}>

          {/* Username */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-blue-100 mb-2">
              Username
            </label>

            <input
              type="text"
              name="username"
              placeholder="Enter your username"
              value={formData.username}
              onChange={handleChange}
              required
              className={inputStyle}
            />
          </div>

          {/* Email */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-blue-100 mb-2">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
              className={inputStyle}
            />
          </div>

          {/* Password */}
          <div className="mb-5">
            <label className="block text-sm font-medium text-blue-100 mb-2">
              Password
            </label>

            <input
              type="password"
              name="password"
              placeholder="Create a password"
              value={formData.password}
              onChange={handleChange}
              required
              className={inputStyle}
            />
          </div>

          {/* Account Type */}
          <div className="mb-6">
            <label className="block text-sm font-medium text-blue-100 mb-3">
              Choose Account Type
            </label>

            <div className="grid grid-cols-2 gap-3">

              {/* Artist */}
              <label
                className={`flex items-center justify-center gap-2 p-4 rounded-lg border cursor-pointer transition ${
                  formData.role === "artist"
                    ? "border-blue-400 bg-blue-500/15 text-blue-300"
                    : "border-[#263b5b] bg-[#17263f] text-blue-100/60 hover:border-blue-400/50"
                }`}
              >
                <input
                  type="radio"
                  name="role"
                  value="artist"
                  checked={formData.role === "artist"}
                  onChange={handleChange}
                  className="accent-blue-500"
                />
                <span className="font-medium">Artist</span>
              </label>

              {/* Listener */}
              <label
                className={`flex items-center justify-center gap-2 p-4 rounded-lg border cursor-pointer transition ${
                  formData.role === "listener"
                    ? "border-blue-400 bg-blue-500/15 text-blue-300"
                    : "border-[#263b5b] bg-[#17263f] text-blue-100/60 hover:border-blue-400/50"
                }`}
              >
                <input
                  type="radio"
                  name="role"
                  value="user"
                  checked={formData.role === "user"}
                  onChange={handleChange}
                  className="accent-blue-500"
                />
                <span className="font-medium">Listener</span>
              </label>

            </div>
          </div>

          {/* Signup Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-500 active:scale-[0.98] transition duration-200 shadow-lg shadow-blue-900/30"
          >
            Create Account
          </button>

        </form>

        {/* Login Link */}
        <p className="text-center text-sm text-blue-200/60 mt-6">
          Already have an account?

          <Link
            to="/login"
            className="text-blue-400 font-semibold ml-1 hover:text-blue-300 hover:underline"
          >
            Login
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Signup;
