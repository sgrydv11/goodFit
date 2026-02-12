import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { deleteUser, fetchAdminUsers } from "../../services/adminService.js";
import Loader from "../../components/Loader.jsx";
import toast from "react-hot-toast";

const AdminUsers = () => {
  const [data, setData] = useState({ data: [], pagination: { page: 1, totalPages: 1 } });
  const [loading, setLoading] = useState(true);

  const load = async (page = 1) => {
    setLoading(true);
    try {
      const res = await fetchAdminUsers({ page });
      setData(res);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load(1);
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this user and associated data?")) return;
    try {
      await deleteUser(id);
      toast.success("User deleted");
      await load();
    } catch (e) {
      toast.error(e?.response?.data?.message || "Failed to delete user");
    }
  };

  return (
    <>
      <Helmet>
        <title>Manage Users - ShreeMatch</title>
      </Helmet>
      <div className="card p-4 text-sm space-y-3">
        <h1 className="text-lg font-semibold text-slate-900">Manage Users</h1>
        {loading ? (
          <Loader />
        ) : (
          <table className="w-full text-xs border border-slate-200 rounded-md overflow-hidden">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-3 py-2 text-left">Name</th>
                <th className="px-3 py-2 text-left">Email</th>
                <th className="px-3 py-2 text-left">Role</th>
                <th className="px-3 py-2 text-left">Created</th>
                <th className="px-3 py-2" />
              </tr>
            </thead>
            <tbody>
              {data.data.map((u) => (
                <tr key={u.id} className="border-t border-slate-100">
                  <td className="px-3 py-2">{u.name}</td>
                  <td className="px-3 py-2 font-mono text-[11px]">{u.email}</td>
                  <td className="px-3 py-2 capitalize">{u.role}</td>
                  <td className="px-3 py-2 text-slate-500">
                    {new Date(u.createdAt).toLocaleDateString()}
                  </td>
                  <td className="px-3 py-2 text-right">
                    {u.role !== "admin" && (
                      <button
                        type="button"
                        className="text-red-600 hover:underline"
                        onClick={() => handleDelete(u.id)}
                      >
                        Delete
                      </button>
                    )}
                  </td>
                </tr>
              ))}
              {data.data.length === 0 && (
                <tr>
                  <td className="px-3 py-2 text-center text-slate-500" colSpan={5}>
                    No users.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </>
  );
};

export default AdminUsers;

