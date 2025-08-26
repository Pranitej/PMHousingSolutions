import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../context/useTheme";

export default function Header() {
  const { theme, setTheme } = useTheme();
  const location = useLocation();

  return (
    <header className="sticky top-0 z-50 bg-white/90 dark:bg-gray-900/90 border-b border-gray-200/70 dark:border-gray-700/60 backdrop-blur-lg transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex gap-5 justify-between items-center h-16 md:h-20">
          {/* Logo/Brand */}
          <div className="flex-shrink-0 cursor-pointer flex items-center">
            <div className="flex-shrink-0 flex items-center">
              {/* Option 1: Glowing Text Effect */}
              <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-clip-text text-transparent filter drop-shadow-[0_0_6px_rgba(99,102,241,0.7)] dark:drop-shadow-[0_0_6px_rgba(129,140,248,0.7)] hover:drop-shadow-[0_0_8px_rgba(99,102,241,0.9)] dark:hover:drop-shadow-[0_0_8px_rgba(129,140,248,0.9)] transition-all duration-300">
                PM
              </h1>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center justify-center space-x-1 flex-1">
            <div className="flex bg-gray-100 dark:bg-gray-800 p-1 rounded-xl shadow-inner">
              <Link
                to="/"
                className={`relative px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  location.pathname === "/"
                    ? "text-white bg-gradient-to-r from-blue-500 to-blue-600 shadow-md"
                    : "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                }`}
              >
                Invoice Builder
                {location.pathname === "/" && (
                  <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-blue-500 rounded-full"></span>
                )}
              </Link>
              <Link
                to="/history"
                className={`relative px-5 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                  location.pathname === "/history"
                    ? "text-white bg-gradient-to-r from-blue-500 to-blue-600 shadow-md"
                    : "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
                }`}
              >
                History
                {location.pathname === "/history" && (
                  <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-blue-500 rounded-full"></span>
                )}
              </Link>
            </div>
          </nav>

          {/* Mobile Navigation */}
          <nav className="md:hidden flex items-center justify-around w-full max-w-xs mx-auto bg-gray-100 dark:bg-gray-800 p-1 rounded-xl shadow-inner">
            <Link
              to="/"
              className={`relative flex-1 text-center px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 ${
                location.pathname === "/"
                  ? "text-white bg-gradient-to-r from-blue-500 to-blue-600 shadow-md"
                  : "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
              }`}
            >
              Invoice
              {location.pathname === "/" && (
                <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-blue-500 rounded-full"></span>
              )}
            </Link>
            <Link
              to="/history"
              className={`relative flex-1 text-center px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 ${
                location.pathname === "/history"
                  ? "text-white bg-gradient-to-r from-blue-500 to-blue-600 shadow-md"
                  : "text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white"
              }`}
            >
              History
              {location.pathname === "/history" && (
                <span className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-blue-500 rounded-full"></span>
              )}
            </Link>
          </nav>

          {/* Theme Toggle */}
          <div className="flex-shrink-0 ml-4">
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="relative cursor-pointer inline-flex items-center justify-center p-2 rounded-xl bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 shadow-md hover:shadow-lg transition-all duration-300 group"
              aria-label="Toggle theme"
            >
              <div className="w-6 h-6 flex items-center justify-center">
                <span
                  className={`absolute transform transition-all duration-300 ease-in-out ${
                    theme === "dark"
                      ? "rotate-0 opacity-100"
                      : "rotate-90 opacity-0"
                  }`}
                >
                  🌞
                </span>
                <span
                  className={`absolute transform transition-all duration-300 ease-in-out ${
                    theme === "dark"
                      ? "-rotate-90 opacity-0"
                      : "rotate-0 opacity-100"
                  }`}
                >
                  🌙
                </span>
              </div>
              <span className="ml-2 text-xs font-bold px-1 text-gray-700 dark:text-gray-200 hidden sm:inline-block">
                {theme === "dark" ? "Light" : "Dark"}
              </span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
