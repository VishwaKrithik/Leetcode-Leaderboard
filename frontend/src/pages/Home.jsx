import { useState } from "react";
import { registerUser } from "../utils/api";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const res = await registerUser(username);
    setLoading(false);

    if (res.success) {
      setMessage("User added successfully!");
      navigate(`/user/${username}`);
    } else {
      setMessage(res.message);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center py-20">
      <h1 className="text-3xl font-bold mb-6 text-yellow-400">
        Add Your LeetCode Profile
      </h1>
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 p-6 rounded-md shadow-md w-full max-w-md"
      >
        <input
          type="text"
          placeholder="Enter LeetCode username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full p-2 rounded bg-gray-700 text-white border border-gray-600 focus:outline-none"
        />
        <button
          type="submit"
          disabled={loading || !username}
          className="mt-4 w-full bg-yellow-400 text-gray-900 font-semibold py-2 rounded hover:bg-yellow-500 disabled:opacity-50"
        >
          {loading ? "Adding..." : "Add User"}
        </button>
      </form>

      {message && (
        <p className="mt-4 text-center text-sm text-yellow-300">{message}</p>
      )}
    </div>
  );
};

export default Home;
