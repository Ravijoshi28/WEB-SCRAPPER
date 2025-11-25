import { LucideLogIn } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuthStore } from "../useStore/authStore";
interface Profile {
  userName: string;
  password: string;
  email: string;
}

function Login() {
  const [profile, setProfile] = useState<Profile>({
    userName: "",
    password: "",
    email: "",
  });

  const { setIsAuthenticated } = useAuthStore();

  const Submit = (e: any) => {
    e.preventDefault();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-transparent p-4"
    >
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Login
        </h1>

        <form onSubmit={Submit} className="space-y-4 bg-transparent">
          <input
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-400 focus:outline-none"
            placeholder="Username"
            type="text"
            value={profile.userName} onChange={(e)=>setProfile({...profile,userName:e.target.value})}
          />

          <input
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-400 focus:outline-none"
            placeholder="Email"
            type="email"
            value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })}
          />

          <input
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-purple-400 focus:outline-none"
            placeholder="Password"
            type="password"
          />

          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 rounded-lg transition duration-200"
          >
            Login
          </button>
        </form>

        <div className="bg-red-50 p-0.5 w-full">
      <button className="flex p-3 bg-blue-300 rounded-2xl m-3 min-w-90 hover:scale-102 hover:bg-blue-400 "
       onClick={()=>{
        window.location.href="http://localhost:3000/auth/google";
       }} > <LucideLogIn></LucideLogIn> Login with google</button>
      </div>
       
      </div>
      
    </div>
  );
}

export default Login;
