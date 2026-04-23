import { useRouteError, Link } from "react-router";

// Note: You need a dynamic illustration/image for this to look modern.
// I recommend using an SVG or a modern illustration library.

const Error = () => {
  const error = useRouteError();
  console.error(error); // Keep this for debugging, remove for production if preferred

  return (
    <div className="h-screen w-screen bg-gray-50 flex items-center">
      <div className="container flex flex-col md:flex-row items-center justify-between px-5 text-gray-700">
        <div className="w-full lg:w-1/2 mx-8">
          <div className="text-7xl text-green-500 font-dark font-extrabold mb-8">
            {error.status || "404"}
          </div>
          <p className="text-2xl md:text-3xl font-light leading-normal mb-8">
            {error.statusText || "Oops! Something went wrong."}
          </p>
          <p className="mb-8">
            {error.data ||
              "The page you are looking for might have been removed, had its name changed, or is temporarily unavailable."}
          </p>

          <Link
            to="/"
            className="px-5 inline py-3 text-sm font-medium leading-5 shadow-2xl text-white transition-all duration-400 border border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-600 bg-green-600 hover:bg-green-700"
          >
            Back to homepage
          </Link>
        </div>
        <div className="w-full lg:flex lg:justify-end lg:w-1/2 mx-5 my-12 relative">
          <img
   
            alt="Page not found illustration"
            className="rounded-xl shadow-lg border border-gray-200"
          />
          {/* Optional: Add a subtle animation to the image or background */}
          <div className="absolute -top-10 -left-10 w-20 h-20 bg-green-100 rounded-full opacity-60 filter blur-xl animate-pulse"></div>
          <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-green-200 rounded-full opacity-60 filter blur-xl animate-pulse animation-delay-2000"></div>
        </div>
      </div>
    </div>
  );
};

export default Error;
