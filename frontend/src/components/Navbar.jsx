import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="bg-gray-800 shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-yellow-400">
          LeetLeaderboard
        </Link>

        <div className="space-x-6">
          <Link
            to="/"
            className={`${
              location.pathname === "/" ? "text-yellow-400" : "text-gray-300"
            } hover:text-yellow-400`}
          >
            Home
          </Link>
          <Link
            to="/leaderboard"
            className={`${
              location.pathname === "/leaderboard"
                ? "text-yellow-400"
                : "text-gray-300"
            } hover:text-yellow-400`}
          >
            Leaderboard
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
