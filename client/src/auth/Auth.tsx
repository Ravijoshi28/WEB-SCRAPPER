import { useState } from "react";
import bg from "../assets/bg.png";
import Login from "./Login";
import Signup from "./Signup";

function Auth() {
  const [view, setView] = useState<"login" | "signup">("login");

  return (
    <div
      className="min-h-screen w-full bg-cover bg-center"
      style={{ backgroundImage: `url(${bg})` }}
    >
      {/* overlay */}
      <div className="min-h-screen w-full bg-black/40 flex items-center justify-center px-4">
        {/* card */}
        <div className="w-full max-w-xl bg-white/90 backdrop-blur-md shadow-2xl rounded-2xl p-6 sm:p-8">
          {/* header tabs */}
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
              {view === "login" ? "Welcome back" : "Create your account"}
            </h1>

            <div className="inline-flex rounded-lg border border-gray-200 overflow-hidden">
              <button
                onClick={() => setView("login")}
                className={`px-4 py-2 text-sm font-semibold transition ${
                  view === "login"
                    ? "bg-purple-600 text-white"
                    : "bg-white hover:bg-gray-50 text-gray-700"
                }`}
                aria-pressed={view === "login"}
              >
                Login
              </button>
              <button
                onClick={() => setView("signup")}
                className={`px-4 py-2 text-sm font-semibold transition ${
                  view === "signup"
                    ? "bg-purple-600 text-white"
                    : "bg-white hover:bg-gray-50 text-gray-700"
                }`}
                aria-pressed={view === "signup"}
              >
                Sign up
              </button>
            </div>
          </div>

          {/* body */}
          <div className="animate-[fadeIn_200ms_ease]">
            {view === "login" ? <Login /> : <Signup />}
          </div>

          {/* footer switch */}
          <p className="mt-6 text-center text-sm text-gray-600">
            {view === "login" ? (
              <>
                Don’t have an account?{" "}
                <button
                  onClick={() => setView("signup")}
                  className="text-purple-600 font-semibold hover:underline"
                >
                  Sign up
                </button>
              </>
            ) : (
              <>
                Already have an account?{" "}
                <button
                  onClick={() => setView("login")}
                  className="text-purple-600 font-semibold hover:underline"
                >
                  Log in
                </button>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Auth;
