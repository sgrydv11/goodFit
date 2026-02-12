import React from "react";
import { Link } from "react-router-dom";

const ProfileCard = ({ profile, onSendInterest }) => {
  const photo = profile.photos?.[0];

  return (
    <div className="card overflow-hidden flex flex-col">
      <div className="h-40 w-full bg-slate-100 flex items-center justify-center">
        {photo ? (
          <img src={photo} alt={profile.user?.name} className="h-full w-full object-cover" />
        ) : (
          <div className="flex flex-col items-center text-xs text-slate-400">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-slate-200 text-slate-500 text-xl font-semibold">
              {(profile.user?.name || "?").charAt(0)}
            </span>
            <span className="mt-1">Photo not available</span>
          </div>
        )}
      </div>
      <div className="p-3 flex-1 flex flex-col gap-1 text-sm">
        <div className="flex justify-between items-center">
          <h3 className="font-semibold text-slate-900 truncate">
            {profile.user?.name || "Member"}
          </h3>
          <span className="text-xs rounded-full bg-green-50 px-2 py-0.5 text-green-700">
            {profile.age} yrs
          </span>
        </div>
        <p className="text-slate-600 text-xs">
          {profile.city}, {profile.state}
        </p>
        <p className="text-slate-600 text-xs">
          {profile.education} • {profile.occupation}
        </p>
        <p className="text-slate-500 text-xs line-clamp-2 mt-1">{profile.about}</p>
      </div>
      <div className="p-3 flex gap-2">
        <Link
          to={`/profiles/${profile._id}`}
          className="flex-1 text-center text-xs border border-primary-600 text-primary-600 rounded-md py-1.5 hover:bg-primary-50 transition"
        >
          View Profile
        </Link>
        {onSendInterest && (
          <button
            type="button"
            onClick={() => onSendInterest(profile.user?._id)}
            className="flex-1 text-center text-xs btn-primary py-1.5"
          >
            Send Interest
          </button>
        )}
      </div>
    </div>
  );
};

export default ProfileCard;

