import React, { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useParams } from "react-router-dom";
import { fetchProfileById } from "../services/profileService.js";
import Loader from "../components/Loader.jsx";

const ProfileDetails = () => {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchProfileById(id);
        setProfile(data);
      } catch {
        setProfile(null);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) return <Loader />;
  if (!profile) return <p className="text-xs text-slate-500">Profile not found.</p>;

  const photo = profile.photos?.[0];

  return (
    <>
      <Helmet>
        <title>{profile.user?.name || "Profile"} - ShreeMatch</title>
      </Helmet>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="card p-4 flex flex-col items-center">
          <div className="h-40 w-40 rounded-full bg-slate-100 flex items-center justify-center overflow-hidden mb-3">
            {photo ? (
              <img src={photo} alt={profile.user?.name} className="h-full w-full object-cover" />
            ) : (
              <span className="text-4xl font-semibold text-slate-500">
                {(profile.user?.name || "?").charAt(0)}
              </span>
            )}
          </div>
          <h1 className="text-lg font-semibold text-slate-900">{profile.user?.name}</h1>
          <p className="text-xs text-slate-500 capitalize">{profile.gender}</p>
          <p className="text-xs text-slate-500 mt-1">
            {profile.age} yrs • {profile.height} cm
          </p>
          <p className="text-xs text-slate-500">
            {profile.city}, {profile.state}, {profile.country}
          </p>
        </div>
        <div className="md:col-span-2 space-y-4">
          <div className="card p-4 text-sm space-y-2">
            <h2 className="font-semibold text-slate-800 mb-1">About</h2>
            <p className="text-slate-600">{profile.about || "No description provided."}</p>
          </div>
          <div className="card p-4 text-sm grid grid-cols-2 gap-3">
            <div>
              <h3 className="font-semibold text-slate-800 mb-1 text-xs uppercase tracking-wide">
                Background
              </h3>
              <p className="text-slate-600 text-xs">
                Religion: {profile.religion || "N/A"}
                <br />
                Mother Tongue: {profile.motherTongue || "N/A"}
                <br />
                Caste: {profile.caste || "N/A"}
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-800 mb-1 text-xs uppercase tracking-wide">
                Profession
              </h3>
              <p className="text-slate-600 text-xs">
                Education: {profile.education || "N/A"}
                <br />
                Occupation: {profile.occupation || "N/A"}
                <br />
                Income: {profile.income || "N/A"}
              </p>
            </div>
          </div>
          {profile.interests?.length > 0 && (
            <div className="card p-4 text-sm">
              <h3 className="font-semibold text-slate-800 mb-2 text-xs uppercase tracking-wide">
                Interests
              </h3>
              <div className="flex flex-wrap gap-2 text-xs">
                {profile.interests.map((i) => (
                  <span
                    key={i}
                    className="rounded-full bg-primary-50 px-2 py-1 text-primary-700 border border-primary-100"
                  >
                    {i}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default ProfileDetails;

