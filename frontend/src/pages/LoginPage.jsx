import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuthStore } from "../store/authUser"


const LoginPage = () => {
const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuthStore();

  const handleLogIn = (e) => {
    e.preventDefault();
    login({email, password});
  }

  return (
    <div className="h-screen w-full hero-bg">
        <header className="max-w-6xl mx-auto flex items-center justify-between p-4 text-white">
          <Link to={"/"}>
          <img src="/netflix-logo.png" alt="logo" className="w-52" />
          </Link>
        </header>

        <div className="flex justify-center items-center mt-20">
          <div className="w-full max-w-md p-8 bg-black/60 rounded-lg shadow-m">
              <h1 className="text-white text-center text-2xl font-bold mb-4">
                Sign in
              </h1>

              <form className="space-y-2 py-2" onSubmit={handleLogIn}>
                <div className="py-2">
                  <label htmlFor="email" className="text-sm font-medium text-gray-300 block">Email</label>
                  <input  className="w-full px-3 py-2 mt-2 border border-gray-700 rounded-md  bg-transparent text-white focus:outline-none focus:ring" type="email" placeholder="you@example.com" id="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>

                <div className="py-2">
                  <label htmlFor="password" className="text-sm font-medium text-gray-300 block">Password</label>
                  <input type="password" className="w-full px-3 py-2 mt-2 border border-gray-700 rounded-md  bg-transparent text-white focus:outline-none focus-ring" placeholder="******" id="password" value={password} onChange={(e)=> setPassword(e.target.value)} />
                 
                </div>

                <button className="w-full py-2 bg-red-500 text-white font-semibold rounded-md hover:bg-red-700">
Login                </button>
              </form>
              <div className="text-center text-gray-400">
                Don't have an account? <Link className="text-red-700 hover:underline" to={"/signup"}>Sign Up</Link>
              </div>
          </div>
        </div>
    </div>
  )
}

export default LoginPage;