import { Link } from "react-router-dom";
import image from "../assets/logo.png";

function Home() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-blue-100 via-white to-purple-200 flex items-center justify-center py-16 px-6">
      <div className="max-w-6xl w-full flex flex-col md:flex-row items-center gap-12">

        {/* LEFT TEXT SIDE */}
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-5xl font-extrabold text-gray-800 leading-tight">
            Powerful <span className="text-purple-600">Web Scraper</span>
          </h1>

          <p className="mt-4 text-lg text-gray-600 max-w-md">
            Extract data from any website with ease. Automate, collect, and analyze web data effortlessly.
          </p>

          <button className="mt-6 px-6 py-3 bg-purple-600 text-white text-lg rounded-lg shadow-md hover:bg-purple-700 transition">
            <Link to="/home">
            Get Started</Link>
          </button>
        </div>

        {/* RIGHT IMAGE SIDE */}
        <div className="flex-1 flex justify-center">
          <img
            src={image}
            alt="Home illustration"
            className="w-[350px] md:w-[450px] drop-shadow-xl"
          />
        </div>

      </div>
    </div>
  );
}

export default Home;
