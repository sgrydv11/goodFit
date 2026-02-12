import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import useInterestStore from "../store/interestStore.js";
import Loader from "../components/Loader.jsx";
import api from "../services/api.js";
import toast from "react-hot-toast";

const Interests = () => {
  const { received, sent, loadReceived, loadSent, loading } = useInterestStore();
  const [tab, setTab] = useState("received");

  useEffect(() => {
    loadReceived();
    loadSent();
  }, [loadReceived, loadSent]);

  const handleUpdateStatus = async (interestId, action) => {
    try {
      await api.put(`/interest/${interestId}/${action}`);
      toast.success(`Interest ${action}ed`);
      await loadReceived();
      await loadSent();
    } catch (e) {
      toast.error(e?.response?.data?.message || "Failed to update interest");
    }
  };

  const list = tab === "received" ? received : sent;

  return (
    <>
      <Helmet>
        <title>Interests - ShreeMatch</title>
      </Helmet>
      <div className="card p-4 text-sm space-y-4">
        <div className="flex justify-between items-center">
          <h1 className="text-lg font-semibold text-slate-900">Interests</h1>
          <div className="inline-flex rounded-full bg-slate-100 p-1 text-xs">
            <button
              type="button"
              onClick={() => setTab("received")}
              className={`px-3 py-1 rounded-full ${
                tab === "received" ? "bg-white shadow text-slate-900" : "text-slate-500"
              }`}
            >
              Received
            </button>
            <button
              type="button"
              onClick={() => setTab("sent")}
              className={`px-3 py-1 rounded-full ${
                tab === "sent" ? "bg-white shadow text-slate-900" : "text-slate-500"
              }`}
            >
              Sent
            </button>
          </div>
        </div>
        {loading ? (
          <Loader />
        ) : list.length === 0 ? (
          <p className="text-xs text-slate-500">No interests in this tab yet.</p>
        ) : (
          <ul className="space-y-3">
            {list.map((i) => (
              <li
                key={i._id}
                className="border border-slate-200 rounded-md p-3 flex justify-between items-center"
              >
                <div className="text-xs">
                  <div className="font-semibold text-slate-800">
                    {tab === "received" ? i.fromUser?.name : i.toUser?.name}
                  </div>
                  <div className="text-slate-500">
                    Status: <span className="capitalize">{i.status}</span>
                  </div>
                </div>
                {tab === "received" && i.status === "sent" && (
                  <div className="flex gap-2 text-[11px]">
                    <button
                      type="button"
                      className="btn-primary px-3 py-1"
                      onClick={() => handleUpdateStatus(i._id, "accept")}
                    >
                      Accept
                    </button>
                    <button
                      type="button"
                      className="px-3 py-1 rounded-md border border-slate-300 text-slate-600"
                      onClick={() => handleUpdateStatus(i._id, "reject")}
                    >
                      Reject
                    </button>
                  </div>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
};

export default Interests;

