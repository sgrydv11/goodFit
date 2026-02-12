import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import useAuthStore from "../store/authStore.js";
import { fetchMyProfile } from "../services/profileService.js";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const { user } = useAuthStore();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchMyProfile();
        setProfile(data);
      } catch {
        setProfile(null);
      }
    };
    load();
  }, []);

  return (
    <>
      <Helmet>
        <title>Dashboard - ShreeMatch</title>
      </Helmet>
      <div className="space-y-4">
        <div className="card p-4 flex items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold text-slate-900">Welcome, {user?.name}</h1>
            <p className="text-xs text-slate-500">
              Role: <span className="font-mono">{user?.role}</span>
            </p>
          </div>
          <div className="flex gap-2 text-xs">
            <Link to="/profile" className="btn-primary px-3 py-1.5">
              {profile ? "Edit Profile" : "Create Profile"}
            </Link>
            <Link
              to="/browse"
              className="rounded-md border border-slate-300 px-3 py-1.5 text-slate-700 text-xs"
            >
              Browse Profiles
            </Link>
          </div>
        </div>
        {profile && (
          <div className="card p-4 text-sm space-y-2">
            <h2 className="font-semibold text-slate-800">Your Profile Snapshot</h2>
            <p className="text-slate-600">
              {profile.age} yrs • {profile.gender} • {profile.religion || "Religion not set"}
            </p>
            <p className="text-slate-600">
              {profile.city}, {profile.state}, {profile.country}
            </p>
            <p className="text-xs text-slate-500">
              Status:{" "}
              <span className="font-medium capitalize">{profile.profileStatus || "pending"}</span>
            </p>
          </div>
        )}
      </div>
    </>
  );
};

export default Dashboard;

