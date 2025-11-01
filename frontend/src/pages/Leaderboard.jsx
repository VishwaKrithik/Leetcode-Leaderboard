import { useEffect, useState } from "react";
import { getLeaderboard, updateAllUsers } from "../utils/api";
import UserCard from "../components/UserCard";
import Loader from "../components/Loader";

const Leaderboard = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    const res = await getLeaderboard();
    setUsers(res.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleUpdate = async () => {
    setLoading(true);
    await updateAllUsers();
    await fetchData();
  };

  return (
    <div className="py-10">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-yellow-400">Leaderboard</h1>
        <button
          onClick={handleUpdate}
          className="bg-yellow-400 text-gray-900 font-semibold px-4 py-2 rounded hover:bg-yellow-500"
        >
          Update All
        </button>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <div className="space-y-3">
          {users?.map((user, idx) => (
            <UserCard key={idx} user={user} rank={idx + 1} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Leaderboard;
