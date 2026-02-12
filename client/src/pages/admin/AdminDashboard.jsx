import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { fetchStats } from "../../services/adminService.js";
import Loader from "../../components/Loader.jsx";

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchStats();
        setStats(data);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <>
      <Helmet>
        <title>Admin Dashboard - ShreeMatch</title>
      </Helmet>
      <div className="space-y-4">
        <h1 className="text-xl font-semibold text-slate-900">Admin Dashboard</h1>
        {loading || !stats ? (
          <Loader />
        ) : (
          <div className="grid md:grid-cols-3 gap-4 text-sm">
            <div className="card p-4">
              <div className="text-xs text-slate-500 mb-1 uppercase tracking-wide">Users</div>
              <div className="text-2xl font-semibold text-slate-900">{stats.userCount}</div>
            </div>
            <div className="card p-4">
              <div className="text-xs text-slate-500 mb-1 uppercase tracking-wide">
                Profiles Status
              </div>
              <ul className="text-xs text-slate-600 space-y-1">
                <li>Approved: {stats.profileStats.approved || 0}</li>
                <li>Pending: {stats.profileStats.pending || 0}</li>
                <li>Rejected: {stats.profileStats.rejected || 0}</li>
              </ul>
            </div>
            <div className="card p-4">
              <div className="text-xs text-slate-500 mb-1 uppercase tracking-wide">
                Interests Status
              </div>
              <ul className="text-xs text-slate-600 space-y-1">
                <li>Sent: {stats.interestStats.sent || 0}</li>
                <li>Accepted: {stats.interestStats.accepted || 0}</li>
                <li>Rejected: {stats.interestStats.rejected || 0}</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default AdminDashboard;

