import { Link } from "react-router-dom";
import { useState } from "react";
import { useAuthStore } from "../store/authUser";


const SignUpPage = () => {
  const {searchParams} = new URL(document.location)
  const emailValue = searchParams.get("email")
  const [email, setEmail] = useState(emailValue ||"");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const { signup } = useAuthStore();

  
  const handleSignUp = (e) => {
    e.preventDefault();
    signup({username,email, password})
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
                Sign Up
              </h1>

              <form className="space-y-2 py-2" onSubmit={handleSignUp}>
                <div className="py-2">
                  <label htmlFor="email" className="text-sm font-medium text-gray-300 block">Email</label>
                  <input  className="w-full px-3 py-2 mt-2 border border-gray-700 rounded-md  bg-transparent text-white focus:outline-none focus:ring" type="email" placeholder="you@example.com" id="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>

                <div className="py-2">
                  <label htmlFor="username" className="text-sm font-medium text-gray-300 block">Username</label>
                  <input type="username" className="w-full px-3 py-2 mt-2 border border-gray-700 rounded-md  bg-transparent text-white focus:outline-none focus-ring" placeholder="John" id="username" value={username} onChange={(e)=> setUsername(e.target.value)}/>
                 
                </div>

                <div className="py-2">
                  <label htmlFor="password" className="text-sm font-medium text-gray-300 block">Password</label>
                  <input type="password" className="w-full px-3 py-2 mt-2 border border-gray-700 rounded-md  bg-transparent text-white focus:outline-none focus-ring" placeholder="******" id="password" value={password} onChange={(e)=> setPassword(e.target.value)} />
                 
                </div>

                <button className="w-full py-2 bg-red-500 text-white font-semibold rounded-md hover:bg-red-700">
                  SignUp
                </button>
              </form>
              <div className="text-center text-gray-400">
                Already a member? <Link className="text-red-700 hover:underline" to={"/login"}>Sign in</Link>
              </div>
          </div>
        </div>
    </div>
  )
}

export default SignUpPage
