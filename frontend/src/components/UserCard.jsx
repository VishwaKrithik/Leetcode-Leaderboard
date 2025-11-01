import { Link } from "react-router-dom";

const UserCard = ({ user, rank }) => {
  return (
    <Link
      to={`/user/${user.username}`}
      className="block bg-gray-800 hover:bg-gray-700 p-4 rounded-md transition"
    >
      <div className="flex justify-between items-center">
        <div>
          <p className="text-lg font-semibold">
            #{rank} {user.username}
          </p>
          <p className="text-sm text-gray-400">
            Easy: {user.easySolved} | Medium: {user.mediumSolved} | Hard:{" "}
            {user.hardSolved}
          </p>
        </div>
        <p className="text-yellow-400 font-bold text-xl">
          {user.totalSolved}
        </p>
      </div>
    </Link>
  );
};

export default UserCard;
