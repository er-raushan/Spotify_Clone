import axios from "axios";
import React, { useState } from "react";
import { Link,useNavigate } from "react-router-dom";



const Login = () => {
  
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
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
        "http://localhost:3000/api/auth/login",
        formData,
        { withCredentials: true }   // add this
      );

      console.log(response.data.user.role);
      alert(response.data.message);
      if(response.data.user.role=="user"){navigate("/music");}
      else if(response.data.user.role=="artist"){navigate("/uploadmusic");}

    } catch (error) {
      alert(error.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#080f1e] px-4">

      <div className="w-full max-w-md bg-[#101c32] p-8 rounded-2xl shadow-2xl border border-[#263b5b]">

        {/* Heading */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white">
            Welcome Back
          </h2>

          <p className="text-blue-200/60 mt-2">
            Login to your account
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit}>

          {/* Email */}
          <div className="mb-5">
            <label className="block text-sm font-semibold text-blue-100 mb-2">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-[#17263f] text-white placeholder-blue-200/40 border border-[#263b5b] rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
          </div>

          {/* Password */}
          <div className="mb-6">
            <label className="block text-sm font-semibold text-blue-100 mb-2">
              Password
            </label>

            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full px-4 py-3 bg-[#17263f] text-white placeholder-blue-200/40 border border-[#263b5b] rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 active:scale-[0.98] transition duration-200 shadow-lg shadow-blue-900/30"
          >
            Login
          </button>

        </form>

        {/* Signup */}
        <p className="text-center text-sm text-blue-200/60 mt-6">
          Don't have an account?

          <Link
            to="/signup"
            className="text-blue-400 font-semibold ml-1 hover:text-blue-300 hover:underline"
          >
            Sign Up
          </Link>
        </p>

      </div>
    </div>
  );
};

export default Login;
