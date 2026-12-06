import { useEffect, useState } from "react";
import {
  FiUser,
  FiHeart,
  FiDollarSign,
  FiEdit,
} from "react-icons/fi";

const UserDashboard = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  const [donations, setDonations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDonationHistory();
  }, []);

  const fetchDonationHistory = async () => {
    try {
      const response = await fetch(
        `http://localhost:5000/api/dashboard/${user.id}`
      );

      const data = await response.json();

      if (data.success) {
        setDonations(data.donations);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const totalDonation = donations.reduce(
    (total, item) => total + Number(item.amount),
    0
  );

  const totalCampaigns = new Set(
    donations.map((item) => item.title)
  ).size;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">

      <h1 className="text-4xl font-extrabold text-blue-950 mb-8">
        User Dashboard
      </h1>

      <div className="glass-card p-8 rounded-3xl mb-8 border border-slate-200/60 shadow-xl bg-white">

        <h2 className="text-2xl font-bold text-blue-950 mb-4">
          My Profile
        </h2>

        <div className="space-y-2 text-slate-700">
          <p>
            <strong className="text-slate-900">Name:</strong> {user.full_name}
          </p>

          <p>
            <strong className="text-slate-900">Email:</strong> {user.email}
          </p>
        </div>

        <button className="mt-5 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2.5 rounded-xl flex items-center gap-2 font-semibold shadow-sm transition-colors">
          <FiEdit />
          Edit Profile
        </button>

      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">

        <div className="glass-card p-6 rounded-2xl border border-slate-200/60 shadow-xl bg-white">

          <FiDollarSign className="text-emerald-600 text-3xl mb-3" />

          <h3 className="text-slate-500 text-sm font-semibold uppercase tracking-wider">
            Total Donations
          </h3>

          <p className="text-3xl font-extrabold text-blue-950 mt-2">
            ₹{totalDonation.toLocaleString()}
          </p>

        </div>

        <div className="glass-card p-6 rounded-2xl border border-slate-200/60 shadow-xl bg-white">

          <FiHeart className="text-rose-500 text-3xl mb-3" />

          <h3 className="text-slate-500 text-sm font-semibold uppercase tracking-wider">
            Campaigns Supported
          </h3>

          <p className="text-3xl font-extrabold text-blue-950 mt-2">
            {totalCampaigns}
          </p>

        </div>

        <div className="glass-card p-6 rounded-2xl border border-slate-200/60 shadow-xl bg-white">

          <FiUser className="text-blue-500 text-3xl mb-3" />

          <h3 className="text-slate-500 text-sm font-semibold uppercase tracking-wider">
            Volunteer Status
          </h3>

          <p className="text-3xl font-extrabold text-blue-950 mt-2">
            Active
          </p>

        </div>

      </div>

      <div className="glass-card p-8 rounded-3xl border border-slate-200/60 shadow-xl bg-white">

        <h2 className="text-2xl text-blue-950 font-bold mb-5">
          Donation History
        </h2>

        {loading ? (

          <p className="text-slate-500">
            Loading donation history...
          </p>

        ) : donations.length === 0 ? (

          <p className="text-slate-500">
            You haven't made any donations yet.
          </p>

        ) : (

          <div className="overflow-x-auto">
            <table className="w-full text-left text-slate-700">

              <thead>

                <tr className="border-b border-slate-200 text-slate-900 font-bold">
                  <th className="py-3 pr-4">Campaign</th>
                  <th className="pr-4">Date</th>
                  <th>Amount</th>
                </tr>

              </thead>

              <tbody>

                {donations.map((donation, index) => (

                  <tr
                    key={index}
                    className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors"
                  >

                    <td className="py-3.5 pr-4 font-semibold text-slate-900">
                      {donation.title}
                    </td>

                    <td className="pr-4 text-slate-500">
                      {new Date(
                        donation.donated_at
                      ).toLocaleDateString()}
                    </td>

                    <td className="font-bold text-emerald-600">
                      ₹{Number(donation.amount).toLocaleString()}
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>
          </div>

        )}

      </div>

    </div>
  );
};

export default UserDashboard;