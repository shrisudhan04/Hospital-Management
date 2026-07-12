import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "/src/App.css";

function Login() {
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();
  return (
    <div className="flex">
      {/* Left Side */}
      <div className="relative bg-[url('src/assets/Image/Login1.png')] h-screen bg-cover bg-center w-[60%]">
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative p-10 flex flex-col justify-end bottom-[-50%]">
          <h1 className="font-swiggy-semi text-white text-6xl">
            Welcome Back
          </h1>

          <p className="font-swiggy-med text-white text-lg mt-10">
            Sign in to experience a smarter way to manage your courses,
            assignments, attendance, academic records, schedules, and
            university activities through one unified platform.
          </p>
        </div>
      </div>

      {/* Right Side */}
      <div className="w-[40%] flex flex-col justify-center items-center gap-10">
        <div className="flex flex-col items-center">
          <h1 className="font-swiggy-bold text-3xl">Login</h1>

          <p className="font-swiggy-med text-gray-500 mt-2">
            Welcome back! Please enter your details.
          </p>
        </div>

        <form
          className="w-[65%] flex flex-col gap-5"
        >
          {/* Username */}
          <div className="flex flex-col">
            <label className="font-swiggy-med flex">
              Username
              <span className="text-red-800 ml-0.5">*</span>
            </label>

            <input
              type="text"
              placeholder="Enter your username here"
              className="font-swiggy-med border border-gray-200 px-3 py-1 rounded-lg h-10 mt-1
              hover:shadow-[0_8px_20px_rgba(170,124,80,0.35)]
              focus:outline-none
              focus:ring-2
              focus:ring-[#aa7c50]/20"
            />
          </div>

          {/* Password */}
          <div className="flex flex-col relative">
            <label className="font-swiggy-med flex">
              Password
              <span className="text-red-800 ml-0.5">*</span>
            </label>

            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password here"
              className="font-swiggy-med border border-gray-200 px-3 py-1 pr-10 rounded-lg h-10 mt-1
              hover:shadow-[0_8px_20px_rgba(170,124,80,0.35)]
              focus:outline-none
              focus:ring-2
              focus:ring-[#aa7c50]/20"
            />

            <i
              className={`absolute right-3 top-[38px] cursor-pointer text-gray-500 ${
                showPassword ? "bi bi-eye-slash" : "bi bi-eye"
              }`}
              onClick={() => setShowPassword(!showPassword)}
            ></i>

            <Link
              to="/forgot-password"
              className="font-swiggy-med text-red-800 text-sm mt-2 hover:underline"
            >
              Forgot Password?
            </Link>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="h-10 rounded-lg text-white font-swiggy-med bg-[#aa7c50]
            w-full cursor-pointer transition-all duration-300
            hover:scale-105 hover:bg-[#956a43]"
          >
            Login
          </button>

          {/* Signup */}
          <div className="font-swiggy-med text-sm flex gap-2 justify-center">
            Don't have an account?

            <Link
              to="/signup"
              className="text-[#aa7c50] hover:underline"
            >
              Sign up
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default Login;