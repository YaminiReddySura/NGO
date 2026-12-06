import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiTrash2, FiUsers } from "react-icons/fi";

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/admin/users`
      );

      const data = await response.json();

      if (data.success) {
        setUsers(data.users);
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const deleteUser = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/admin/users/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (data.success) {
        alert("User deleted successfully.");
        fetchUsers();
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Unable to delete user.");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-slate-700 text-2xl font-bold">
        Loading Users...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center gap-3 mb-8"
      >
        <div className="p-3 bg-emerald-50 rounded-2xl text-emerald-600 border border-emerald-100 shadow-sm">
          <FiUsers className="text-3xl" />
        </div>

        <div>
          <h1 className="text-4xl font-extrabold text-blue-950">
            Manage Users
          </h1>

          <p className="text-slate-500 mt-1.5 text-sm">
            View, audit, and manage all registered users.
          </p>
        </div>
      </motion.div>

      <div className="glass-card rounded-3xl p-8 border border-slate-200/60 shadow-xl bg-white overflow-hidden">
        <h2 className="text-xl font-bold text-blue-950 mb-6">
          Registered Users
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-slate-700">
            <thead>
              <tr className="border-b border-slate-200 text-slate-900 font-bold">
                <th className="py-3 pr-4">ID</th>
                <th className="pr-4">Name</th>
                <th className="pr-4">Email</th>
                <th className="pr-4">Registered On</th>
                <th className="text-center">Action</th>
              </tr>
            </thead>

            <tbody>
              {users.length > 0 ? (
                users.map((user) => (
                  <tr
                    key={user.id}
                    className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors"
                  >
                    <td className="py-4 pr-4 font-semibold text-slate-500">
                      {user.id}
                    </td>

                    <td className="pr-4 font-bold text-slate-950">
                      {user.full_name}
                    </td>

                    <td className="pr-4 text-slate-600 font-medium">
                      {user.email}
                    </td>

                    <td className="pr-4 text-slate-500">
                      {new Date(user.created_at).toLocaleDateString()}
                    </td>

                    <td className="text-center py-3">
                      <button
                        onClick={() => deleteUser(user.id)}
                        className="bg-rose-50 text-rose-600 hover:bg-rose-100 transition px-3.5 py-2 rounded-xl flex items-center gap-1.5 font-semibold text-xs border border-rose-200/60 shadow-sm mx-auto"
                      >
                        <FiTrash2 className="w-3.5 h-3.5" />
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
                    className="py-6 text-center text-slate-500"
                  >
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManageUsers;