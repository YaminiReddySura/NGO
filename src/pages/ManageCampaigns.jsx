import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  FiFolder,
  FiTrash2,
  FiPlus,
  FiEdit,
  FiX,
} from "react-icons/fi";

const ManageCampaigns = () => {
  const [campaigns, setCampaigns] = useState([]);

  const [loading, setLoading] = useState(true);

  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    title: "",
    category: "",
    goal_amount: "",
    description: "",
  });

  useEffect(() => {
    fetchCampaigns();
  }, []);

  const fetchCampaigns = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/admin/campaigns"
      );

      const data = await response.json();

      if (data.success) {
        setCampaigns(data.campaigns);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setEditingId(null);

    setFormData({
      title: "",
      category: "",
      goal_amount: "",
      description: "",
    });
  };

  const saveCampaign = async (e) => {
    e.preventDefault();

    try {
      let url =
        "http://localhost:5000/api/admin/campaigns";

      let method = "POST";

      if (editingId) {
        url = `http://localhost:5000/api/admin/campaign/${editingId}`;
        method = "PUT";
      }

      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (data.success) {
        alert(
          editingId
            ? "Campaign updated successfully."
            : "Campaign added successfully."
        );

        resetForm();

        fetchCampaigns();
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);

      alert("Something went wrong.");
    }
  };

  const editCampaign = (campaign) => {
    setEditingId(campaign.id);

    setFormData({
      title: campaign.title,
      category: campaign.category,
      goal_amount: campaign.goal_amount,
      description: campaign.description,
    });
  };

  const deleteCampaign = async (id) => {
    if (!window.confirm("Delete this campaign?"))
      return;

    try {
      const response = await fetch(
        `http://localhost:5000/api/admin/campaigns/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (data.success) {
        alert("Campaign deleted.");

        fetchCampaigns();
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen text-slate-700 text-2xl font-bold">
        Loading Campaigns...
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
          <FiFolder className="text-3xl" />
        </div>

        <div>
          <h1 className="text-4xl font-extrabold text-blue-950">
            Manage Campaigns
          </h1>

          <p className="text-slate-500 mt-1.5 text-sm">
            Add, update, and manage all NGO fundraising campaigns.
          </p>
        </div>

      </motion.div>

      <form
        onSubmit={saveCampaign}
        className="glass-card rounded-3xl p-8 mb-8 border border-slate-200/60 shadow-xl bg-white"
      >
        <h2 className="text-xl font-bold text-blue-950 mb-6">
          {editingId ? "Edit Campaign Details" : "Create New Campaign"}
        </h2>

        <div className="grid md:grid-cols-2 gap-4">
          <input
            type="text"
            name="title"
            placeholder="Campaign Title"
            value={formData.title}
            onChange={handleChange}
            required
            className="w-full p-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white focus:ring-1 focus:ring-emerald-500 text-blue-950 focus:outline-none transition-all shadow-sm"
          />

          <input
            type="text"
            name="category"
            placeholder="Category"
            value={formData.category}
            onChange={handleChange}
            required
            className="w-full p-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white focus:ring-1 focus:ring-emerald-500 text-blue-950 focus:outline-none transition-all shadow-sm"
          />

          <input
            type="number"
            name="goal_amount"
            placeholder="Goal Amount (INR)"
            value={formData.goal_amount}
            onChange={handleChange}
            required
            className="w-full p-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white focus:ring-1 focus:ring-emerald-500 text-blue-950 focus:outline-none transition-all shadow-sm"
          />

          <textarea
            name="description"
            placeholder="Campaign Description..."
            value={formData.description}
            onChange={handleChange}
            rows="3"
            required
            className="md:col-span-2 w-full p-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-emerald-500 focus:bg-white focus:ring-1 focus:ring-emerald-500 text-blue-950 focus:outline-none transition-all shadow-sm"
          />

        </div>

        <div className="flex gap-4 mt-6">

          <button
            type="submit"
            className="bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 transition px-6 py-3 rounded-xl flex items-center gap-2 text-white font-bold shadow-md hover:shadow-lg transform hover:-translate-y-[1px]"
          >
            <FiPlus className="w-5 h-5" />

            {editingId
              ? "Update Campaign"
              : "Add Campaign"}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={resetForm}
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 transition px-6 py-3 rounded-xl flex items-center gap-2 font-bold"
            >
              <FiX className="w-5 h-5" />
              Cancel
            </button>
          )}

        </div>

      </form>

      <div className="glass-card rounded-3xl p-8 border border-slate-200/60 shadow-xl bg-white overflow-hidden">
        <h2 className="text-xl font-bold text-blue-950 mb-6">
          Campaign List
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-slate-700">

            <thead>

              <tr className="border-b border-slate-200 text-slate-900 font-bold">
                <th className="py-3 pr-4">ID</th>
                <th className="pr-4">Title</th>
                <th className="pr-4">Category</th>
                <th className="pr-4">Goal</th>
                <th className="pr-4">Raised</th>
                <th className="text-center">Actions</th>
              </tr>

            </thead>

            <tbody>

              {campaigns.length > 0 ? (

                campaigns.map((campaign) => (
                  <tr
                    key={campaign.id}
                    className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors"
                  >
                    <td className="py-4 pr-4 font-semibold text-slate-500">
                      {campaign.id}
                    </td>

                    <td className="pr-4 font-semibold text-slate-950">
                      {campaign.title}
                    </td>

                    <td className="pr-4 text-slate-600">
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold">
                        {campaign.category}
                      </span>
                    </td>

                    <td className="pr-4 font-medium text-slate-900">
                      ₹{Number(
                        campaign.goal_amount
                      ).toLocaleString()}
                    </td>

                    <td className="pr-4 font-bold text-emerald-600">
                      ₹{Number(
                        campaign.raised_amount
                      ).toLocaleString()}
                    </td>

                    <td className="text-center py-3">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => editCampaign(campaign)}
                          className="bg-blue-50 text-blue-600 hover:bg-blue-100 transition px-3.5 py-2 rounded-xl flex items-center gap-1.5 font-semibold text-xs border border-blue-200/60 shadow-sm"
                        >
                          <FiEdit className="w-3.5 h-3.5" />
                          Edit
                        </button>

                        <button
                          onClick={() => deleteCampaign(campaign.id)}
                          className="bg-rose-50 text-rose-600 hover:bg-rose-100 transition px-3.5 py-2 rounded-xl flex items-center gap-1.5 font-semibold text-xs border border-rose-200/60 shadow-sm"
                        >
                          <FiTrash2 className="w-3.5 h-3.5" />
                          Delete
                        </button>
                      </div>
                    </td>

                  </tr>
                ))

              ) : (

                <tr>
                  <td
                    colSpan="6"
                    className="text-center py-6 text-slate-500"
                  >
                    No campaigns found.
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

export default ManageCampaigns;