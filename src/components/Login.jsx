import React, { useState } from "react";
import { Link } from "react-router-dom";
import {login} from '../api/auth.api'
import { useAuth } from "../auth/authContext"
import { useNavigate } from "react-router-dom";
function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error , setError] = useState('')
  const {setTokenState} = useAuth()
  const navigate = useNavigate()
  const handelsubmit = async(e)=>{
    e.preventDefault() ;
    try {
      console.log('login hit')
      const data = await login({email , password})
      console.log(data +' got data')
       setTokenState(data.token)
       navigate('/dashboard')
       console.log('login finish')
    } catch (error) {
      setError(error.response?.data?.message || 'Login failed')
    }
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 to-indigo-200 px-4">
      <form className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md space-y-6" onSubmit={handelsubmit}>
        <h2 className="text-2xl font-bold text-gray-800 text-center">
          Login to Your Account
        </h2>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="block text-gray-700 font-medium mb-2"
          >
            Email
          </label>
          <input
            type="email"
            id="email"
            placeholder="Enter your email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          />
        </div>

        {/* Password */}
        <div>
          <label
            htmlFor="password"
            className="block text-gray-700 font-medium mb-2"
          >
            Password
          </label>
          <input
            type="password"
            id="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          />
        </div>

        {/* Login Button */}
        <button
          type="submit"
          className="w-full py-3 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition duration-200"
        >
          Login
        </button>
        <div className="text-left text-gray-500 text-lg">
          
          <Link to="/forgetpassword" className="text-indigo-600 hover:underline ">
                  Forget Password
           </Link>
        </div>
        {/* Optional footer links */}
        <div className="text-center text-gray-500 text-sm">
          Don't have an account?{" "}
          <Link to="/signup" className="text-indigo-600 hover:underline">
            Sign up
          </Link>
        </div>
      </form>
    </div>
  );
}

export default Login;
