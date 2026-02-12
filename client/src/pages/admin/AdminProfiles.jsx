import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { approveProfile, rejectProfile, fetchAdminProfiles } from "../../services/adminService.js";
import Loader from "../../components/Loader.jsx";
import toast from "react-hot-toast";

const AdminProfiles = () => {
  const [profiles, setProfiles] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    try {
      const res = await fetchAdminProfiles({ page: 1, limit: 50 });
      setProfiles(res.data || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleAction = async (id, action) => {
    try {
      if (action === "approve") await approveProfile(id);
      if (action === "reject") await rejectProfile(id);
      toast.success(`Profile ${action}d`);
      await load();
    } catch (e) {
      toast.error(e?.response?.data?.message || "Failed to update profile");
    }
  };

  return (
    <>
      <Helmet>
        <title>Approve Profiles - ShreeMatch</title>
      </Helmet>
      <div className="card p-4 text-sm space-y-3">
        <h1 className="text-lg font-semibold text-slate-900">Approve / Reject Profiles</h1>
        {loading ? (
          <Loader />
        ) : profiles.length === 0 ? (
          <p className="text-xs text-slate-500">No profiles found.</p>
        ) : (
          <ul className="space-y-3">
            {profiles.map((p) => (
              <li
                key={p._id}
                className="border border-slate-200 rounded-md p-3 flex justify-between items-center"
              >
                <div className="text-xs">
                  <div className="font-semibold text-slate-800">
                    {p.user?.name} ({p.age} yrs)
                  </div>
                  <div className="text-slate-500">
                    {p.city}, {p.state} • {p.education} • {p.occupation}
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">
                    Status:{" "}
                    <span className="capitalize font-medium">{p.profileStatus || "pending"}</span>
                  </div>
                </div>
                <div className="flex gap-2 text-[11px]">
                  <button
                    type="button"
                    className="btn-primary px-3 py-1"
                    onClick={() => handleAction(p._id, "approve")}
                  >
                    Approve
                  </button>
                  <button
                    type="button"
                    className="px-3 py-1 rounded-md border border-slate-300 text-slate-600"
                    onClick={() => handleAction(p._id, "reject")}
                  >
                    Reject
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
};

export default AdminProfiles;

