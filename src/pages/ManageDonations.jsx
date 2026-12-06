import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiHeart, FiTrash2 } from "react-icons/fi";

const ManageDonations = () => {
  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDonations();
  }, []);

  const fetchDonations = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/admin/donations"
      );

      const data = await response.json();

      if (data.success) {
        setDonations(data.donations);
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const deleteDonation = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this donation?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `http://localhost:5000/api/admin/donations/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (data.success) {
        alert("Donation deleted successfully.");
        fetchDonations();
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Unable to delete donation.");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-slate-700 text-2xl font-bold">
        Loading Donations...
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
          <FiHeart className="text-3xl fill-current" />
        </div>

        <div>
          <h1 className="text-4xl font-extrabold text-blue-950">
            Manage Donations
          </h1>

          <p className="text-slate-500 mt-1.5 text-sm">
            View and audit all donations made to NGO campaigns.
          </p>
        </div>
      </motion.div>

      <div className="glass-card rounded-3xl p-8 border border-slate-200/60 shadow-xl bg-white overflow-hidden">
        <h2 className="text-xl font-bold text-blue-950 mb-6">
          Donation Records
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-slate-700">

            <thead>

              <tr className="border-b border-slate-200 text-slate-900 font-bold">
                <th className="py-3 pr-4">ID</th>
                <th className="pr-4">Donor</th>
                <th className="pr-4">Campaign</th>
                <th className="pr-4">Amount</th>
                <th className="pr-4">Date</th>
                <th className="text-center">Action</th>
              </tr>

            </thead>

            <tbody>
              {donations.length > 0 ? (
                donations.map((donation) => (
                  <tr
                    key={donation.id}
                    className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors"
                  >
                    <td className="py-4 pr-4 font-semibold text-slate-500">
                      {donation.id}
                    </td>

                    <td className="pr-4 font-bold text-slate-950">
                      {donation.full_name}
                    </td>

                    <td className="pr-4 text-slate-600 font-semibold">
                      {donation.title}
                    </td>

                    <td className="pr-4 font-bold text-emerald-600">
                      ₹{Number(donation.amount).toLocaleString()}
                    </td>

                    <td className="pr-4 text-slate-500">
                      {new Date(
                        donation.donated_at
                      ).toLocaleDateString()}
                    </td>

                    <td className="text-center py-3">
                      <button
                        onClick={() =>
                          deleteDonation(donation.id)
                        }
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
                    colSpan="6"
                    className="py-6 text-center text-slate-500"
                  >
                    No donations found.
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

export default ManageDonations;