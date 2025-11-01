import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getUserData } from "../utils/api";
import Loader from "../components/Loader";

const UserProfile = () => {
  const { username } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      const res = await getUserData(username);
      if (res.success) setUser(res.data);
      setLoading(false);
    };
    fetchData();
  }, [username]);

  if (loading) return <Loader />;

  if (!user)
    return <p className="text-center text-red-400 mt-10">User not found</p>;

  return (
    <div className="max-w-lg mx-auto bg-gray-800 p-6 rounded-md mt-10 shadow-md">
      <h2 className="text-2xl font-bold text-yellow-400 mb-4">
        {user.username}
      </h2>
      <div className="space-y-2">
        <p>Total Solved: {user.totalSolved}</p>
        <p>Easy: {user.easySolved}</p>
        <p>Medium: {user.mediumSolved}</p>
        <p>Hard: {user.hardSolved}</p>
      </div>
    </div>
  );
};

export default UserProfile;
