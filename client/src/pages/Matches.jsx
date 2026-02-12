import React, { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import useInterestStore from "../store/interestStore.js";
import Loader from "../components/Loader.jsx";
import ChatLayout from "../components/ChatLayout.jsx";

const Matches = () => {
  const { matches, loadMatches, loading } = useInterestStore();

  useEffect(() => {
    loadMatches();
  }, [loadMatches]);

  return (
    <>
      <Helmet>
        <title>Matches - ShreeMatch</title>
      </Helmet>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2 card p-4 text-sm">
          <h1 className="text-lg font-semibold text-slate-900 mb-3">Your Matches</h1>
          {loading ? (
            <Loader />
          ) : matches.length === 0 ? (
            <p className="text-xs text-slate-500">
              No matches yet. Once interests are accepted, they will appear here.
            </p>
          ) : (
            <ul className="space-y-3">
              {matches.map((m) => (
                <li
                  key={m._id}
                  className="border border-slate-200 rounded-md p-3 flex justify-between items-center"
                >
                  <div className="text-xs">
                    <div className="font-semibold text-slate-800">
                      {m.fromUser?.name} &amp; {m.toUser?.name}
                    </div>
                    <div className="text-slate-500">
                      Status: <span className="capitalize">{m.status}</span>
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-400">
                    Updated: {new Date(m.updatedAt).toLocaleDateString()}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <ChatLayout />
      </div>
    </>
  );
};

export default Matches;

