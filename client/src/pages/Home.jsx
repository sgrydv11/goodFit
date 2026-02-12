import React, { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import useProfileStore from "../store/profileStore.js";
import ProfileCard from "../components/ProfileCard.jsx";
import Loader from "../components/Loader.jsx";
import useInterestStore from "../store/interestStore.js";
import toast from "react-hot-toast";

const Home = () => {
  const { profiles, listLoading, loadProfiles } = useProfileStore();
  const { sendInterest } = useInterestStore();

  useEffect(() => {
    loadProfiles(1);
  }, [loadProfiles]);

  const handleSendInterest = async (toUserId) => {
    try {
      await sendInterest(toUserId);
      toast.success("Interest sent");
    } catch (e) {
      toast.error(e?.response?.data?.message || "Failed to send interest");
    }
  };

  const featured = profiles.slice(0, 6);

  return (
    <>
      <Helmet>
        <title>ShreeMatch - Find Your Perfect Match</title>
      </Helmet>
      <section className="grid md:grid-cols-2 gap-8 items-center mb-10">
        <div className="space-y-5">
          <p className="inline-flex rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-700">
            Inspired by premium Indian matrimonial platforms
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 leading-tight">
            Serious matchmaking for{" "}
            <span className="text-primary-600">modern Indian families</span>.
          </h1>
          <p className="text-slate-600 text-sm md:text-base">
            ShreeMatch focuses on verified profiles, family values, and long-term compatibility.
            Browse curated matches across communities, professions, and cities.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link to="/register" className="btn-primary">
              Get Started
            </Link>
            <Link
              to="/browse"
              className="inline-flex items-center rounded-md border border-slate-300 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
            >
              Browse Profiles
            </Link>
          </div>
          <div className="flex gap-6 text-xs text-slate-500 mt-2">
            <div>
              <div className="font-semibold text-slate-800">100% privacy control</div>
              <div>Only registered users can contact.</div>
            </div>
            <div>
              <div className="font-semibold text-slate-800">Admin-approved profiles</div>
              <div>Every profile goes through screening.</div>
            </div>
          </div>
        </div>
        <div className="card p-4">
          <h2 className="text-sm font-semibold text-slate-800 mb-3">
            Featured members (sample data)
          </h2>
          {listLoading ? (
            <Loader />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {featured.map((p) => (
                <ProfileCard key={p._id} profile={p} onSendInterest={handleSendInterest} />
              ))}
              {featured.length === 0 && (
                <p className="text-xs text-slate-500">No profiles available yet.</p>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Home;

